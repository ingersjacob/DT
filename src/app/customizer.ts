import * as d3 from '../canvas/d3';
import { addEditButton } from '../canvas/edit-button';
import { DBTableModelDrawableEntity } from '../canvas/db-table';
import { ConceptualModelDrawableEntity } from '../canvas/language-entity';
import {
    boundsOf,
    findFreePlace,
    fitScale,
    layoutTables,
    separateTables,
    type Box,
    type Position,
    type Size,
} from '../canvas/table-layout';
import { CONSTANTS } from '../core/data/constants';
import { LANGUAGE } from '../core/data/language';
import { on } from '../core/events';
import { t } from '../core/i18n';
import * as _ from '../core/lib/collections';
import type { Classification } from '../core/model/classification';
import type { Entity } from '../core/model/entity';
import type { Table } from '../core/model/table';
import { readFile } from '../core/parsing/read-file';
import { ports } from '../core/ports';
import { run } from '../core/runtime';
import { modelManager } from '../core/services/model-manager';
import { utilsService } from '../core/services/utils';
import { DefineDependencyDialog, DefineEntityDependencyDialog, type TableDependency } from '../dialogs/dependency-dialogs';
import { openDialog } from '../dialogs/dialogs';
import { EntityDialog } from '../dialogs/entity-dialog';
import { NewProjectDialog, OpenFileDialog, SaveAsDialog } from '../dialogs/project-dialogs';
import { AddColumnsDialog, AddTablesDialog, DefineColumnInformationDialog } from '../dialogs/table-dialogs';

const MAX_PROBLEMS_SHOWN = 8;
const EVENT = CONSTANTS.APP.EVENT;
const FIT_MS = 500;
/** Space kept free around the diagram, in pixels. The zoom buttons and hints are at the bottom. */
const FIT_MARGIN = 40;
const FIT_MARGIN_BOTTOM = 76;
const ZOOM_STEP = 1.3;
const ZOOM_MS = 200;
/** New entities are placed a little further down and right each time. */
const FIRST_POSITION = 100;
const POSITION_STEP = 10;

/** The two canvases, what the menus do, and how the diagrams follow changes made in the dialogs. */
export class Customizer {
    query = '';
    mode: string = CONSTANTS.APP.DB_MODE;
    /** False until a project is started or opened. The start screen is shown until then. */
    hasProject = false;

    private width = 0;
    private height = 0;
    private modelCanvas: any;
    private dbCanvas: any;
    private entitiesGroup: any;
    private linksGroup: any;
    private tablesGroup: any;
    private modelZoom: any;
    private dbZoom: any;
    /** Whether the app chose which part of each diagram is shown, and the user did not change it since. */
    private isFitted = { tables: false, entities: false };
    private editButtons: ReturnType<typeof addEditButton>[] = [];
    private nextEntityPosition = FIRST_POSITION;
    /** Where the app put each table. A table that is somewhere else was dragged there. */
    private placedAt = new WeakMap<object, Position>();

    /** Creates the canvases inside the given elements and starts listening. Returns a function that undoes it. */
    attach(menu: HTMLElement, modelElement: HTMLElement, dbElement: HTMLElement): () => void {
        this.modelCanvas = d3.select(modelElement).append('svg');
        this.dbCanvas = d3.select(dbElement).append('svg');

        const resize = () => {
            this.width = menu.clientWidth;
            this.height = window.innerHeight - menu.offsetHeight;
            this.modelCanvas.attr('width', '100%').attr('height', this.height);
            this.dbCanvas.attr('width', '100%').attr('height', this.height);
            if (this.isFitted.tables) {
                this.fitTables();
            }
            if (this.isFitted.entities) {
                this.fitEntities();
            }
        };
        resize();
        const menuSize = new ResizeObserver(resize);
        menuSize.observe(menu);
        window.addEventListener('resize', resize);

        this.editButtons = [modelElement, dbElement].map((element) => addEditButton(element, t('UI_EDIT_BUTTON')));
        const stopListening = this.listen();
        this.initModelCanvas();
        this.initAndDrawDB();
        this.setTitle();

        return () => {
            stopListening();
            this.editButtons.forEach((button) => button.remove());
            menuSize.disconnect();
            window.removeEventListener('resize', resize);
            this.modelCanvas.remove();
            this.dbCanvas.remove();
        };
    }

    private listen(): () => void {
        const stops = [
            on(EVENT.DB_MODEL_INITIALIZED, (tables: Table[]) => this.startNewProject(tables)),
            on(EVENT.FILE_READ, (filename: string, content: string) => this.openFile(filename, content)),

            on(EVENT.DB_TABLE_ADDED, (tables?: Table[]) => this.onTablesChanged(tables)),
            on(EVENT.DB_TABLE_UPDATED, (tables?: Table[]) => this.onTablesUpdated(tables)),
            on(EVENT.DB_TABLE_INTERACTED, () => this.openTables()),
            on(EVENT.COLUMN_INERACTED, ({ column }: any) => {
                openDialog('defineColumnInformation', (close) => new DefineColumnInformationDialog(column.entity, close), {
                    small: true,
                });
            }),
            on(EVENT.DB_COLUMN_UPDATED, () => {
                modelManager.getSelectedColumn().refresh();
                modelManager.getSelectedTable().refresh();
            }),

            on(EVENT.ENTITY_SELECTED, ({ object }: any) => modelManager.setSelectedEntity(object.entity)),
            on(EVENT.ENTITY_INTERACTED, (entity: Entity) => this.openEntity(entity)),
            on(EVENT.ENTITY_ADDED, () => this.onEntityAdded()),
            on(EVENT.ENTITY_UPDATED, () => this.onEntityUpdated()),
            on(EVENT.ENTITY_REMOVED, () => this.onEntityRemoved()),

            on(EVENT.ENTITY_DRAGGED_AND_DROPPED, (dropped: any) => this.onDropped(dropped)),
            on(EVENT.CONNECTION_SELECTED, ({ object, subject }: any) => {
                if (this.isModelMode()) {
                    this.openEntityDependency(object.entity, subject.entity);
                }
            }),
            on(EVENT.COLUMNS_CONNECTED, (dependency: TableDependency) => this.onColumnsConnected(dependency)),
            // Only sent for language entities.
            on(EVENT.CONNECTION_UPDATED, (data: any) => this.updateEntityConnection(data)),
            on(EVENT.CONNECTION_REMOVED, (data: any) => {
                if (this.isDBMode()) {
                    const { object, subject } = this.tableDrawables(data);
                    object.removeConnection(subject, data.from.name, data.to.name);
                } else {
                    this.removeEntityConnection(data);
                }
            }),
        ];
        return () => stops.forEach((stop) => stop());
    }

    // ---- Modes, search and zoom ----

    isDBMode(): boolean {
        return this.mode === CONSTANTS.APP.DB_MODE;
    }

    isModelMode(): boolean {
        return this.mode === CONSTANTS.APP.MODEL_MODE;
    }

    switchToModelMode() {
        this.mode = CONSTANTS.APP.MODEL_MODE;
    }

    switchToDBMode() {
        this.mode = CONSTANTS.APP.DB_MODE;
    }

    /** Highlights what matches the query in the current mode. An empty query shows everything again. */
    search() {
        if (this.query === '') {
            if (this.isDBMode()) {
                modelManager.activateAllDbEntities();
            } else {
                modelManager.activateAllModelEntities();
                this.setLinksActive(true);
            }
            return;
        }

        modelManager.activateEntityByNameOrTermName(this.query, this.isDBMode());
        if (this.isModelMode()) {
            this.setLinksActive(false);
        }
    }

    private setLinksActive(active: boolean) {
        this.linksGroup.classed('active', active);
    }

    /** Moves the current diagram to the middle, and makes it smaller if that is needed to show all of it. */
    zoomFit() {
        if (this.isDBMode()) {
            this.fitTables(FIT_MS);
        } else {
            this.fitEntities(FIT_MS);
        }
    }

    private fitEntities(duration = 0) {
        // Calculated, as shapes cannot be measured while the canvas is hidden.
        const boxes = modelManager.getLanguageModel().map((drawable: any) => drawable.getBox());
        const canvas = duration > 0 ? this.modelCanvas.transition().duration(duration) : this.modelCanvas;
        canvas.call(this.modelZoom.transform, this.fitTransform(boundsOf(boxes)));
        this.isFitted.entities = true;
    }

    private fitTables(duration = 0) {
        const transform = this.fitTransform(boundsOf(this.tableBoxes()));
        const canvas = duration > 0 ? this.dbCanvas.transition().duration(duration) : this.dbCanvas;
        canvas.call(this.dbZoom.transform, transform);
        this.isFitted.tables = true;
    }

    zoomIn() {
        this.zoomBy(ZOOM_STEP);
    }

    zoomOut() {
        this.zoomBy(1 / ZOOM_STEP);
    }

    private zoomBy(factor: number) {
        const [canvas, zoom] = this.isDBMode() ? [this.dbCanvas, this.dbZoom] : [this.modelCanvas, this.modelZoom];
        canvas.transition().duration(ZOOM_MS).call(zoom.scaleBy, factor);
        this.isFitted[this.isDBMode() ? 'tables' : 'entities'] = false;
    }

    isDiagramEmpty(): boolean {
        return (this.isDBMode() ? modelManager.getDBModel() : modelManager.getLanguageModel()).length === 0;
    }

    /** The part of the canvas that a diagram has to fit in. */
    private getView(): Size {
        return {
            width: Math.max(this.width - 2 * FIT_MARGIN, 1),
            height: Math.max(this.height - FIT_MARGIN - FIT_MARGIN_BOTTOM, 1),
        };
    }

    private fitTransform(content?: Box) {
        if (!content || content.width === 0 || content.height === 0) {
            return d3.zoomIdentity;
        }
        const { x, y, width, height } = content;
        const scale = fitScale(content, this.getView());
        return d3.zoomIdentity
            .translate(this.width / 2, (this.height + FIT_MARGIN - FIT_MARGIN_BOTTOM) / 2)
            .scale(Math.max(scale, 0.01))
            .translate(-(x + width / 2), -(y + height / 2));
    }

    private createZoom(diagram: 'tables' | 'entities', ...groups: any[]) {
        return d3
            .zoom<SVGSVGElement, unknown>()
            .extent(() => [
                [0, 0],
                [this.width, this.height],
            ])
            .scaleExtent([0, 100])
            .on('start', ({ sourceEvent }) => {
                if (sourceEvent) {
                    this.isFitted[diagram] = false;
                }
            })
            .on('zoom', ({ transform }) => {
                groups.forEach((group) => group.attr('transform', transform));
                this.editButtons.forEach((button) => button.hide());
            });
    }

    // ---- Menu actions ----

    openNewProject() {
        openDialog('newProject', (close) => new NewProjectDialog(close));
    }

    openOpenFile() {
        openDialog('openFile', (close) => new OpenFileDialog(close));
    }

    save() {
        const filename = modelManager.getFileName();
        if (filename === undefined) {
            this.openSaveAs();
        } else {
            utilsService.saveToFile(filename);
        }
    }

    openSaveAs() {
        openDialog('saveAs', (close) => new SaveAsDialog(close));
    }

    openAddTables() {
        if (this.isDBMode()) {
            this.openTables();
        }
    }

    openAddColumns() {
        if (this.isDBMode()) {
            openDialog('addColumns', (close) => new AddColumnsDialog(this.currentTables(), close));
        }
    }

    openAddEntity() {
        if (this.isModelMode()) {
            this.openEntity();
        }
    }

    private openTables() {
        openDialog('addTables', (close, watches) => new AddTablesDialog(this.currentTables(), close, watches));
    }

    private openEntity(entity?: Entity) {
        openDialog('entity', (close, watches) => new EntityDialog(entity, close, watches), { closeOnBackdrop: false });
    }

    private openEntityDependency(object: Entity, subject: Entity) {
        openDialog('defineEntityDependency', (close) => new DefineEntityDependencyDialog(object, subject, close), {
            small: true,
        });
    }

    private currentTables(): Table[] {
        return _.map(modelManager.getDBModel(), (drawable: any) => drawable.entity);
    }

    // ---- Opening files and starting projects ----

    private setTitle(filename?: string) {
        document.title = t('CUSTOMIZER_TITLE') + (filename === undefined ? '' : ' : ' + filename);
    }

    private startNewProject(tables?: Table[]) {
        this.hasProject = true;
        this.initAndDrawDB(tables);
        this.arrangeTables();
        this.cleanLanguageModel();
        modelManager.setFileName(undefined);
        this.setTitle();
    }

    /** Replaces the project by the one in the file. If the file cannot be read, the project stays as it is. */
    private openFile(filename: string, content: string) {
        try {
            const file = readFile(content);

            this.startNewProject();
            file.use();
            this.setTitle(filename);
            modelManager.setFileName(filename.replace(/(.)\.[^.]+$/, '$1'));

            const { tables, entities, joins, inclusions } = file;
            this.showLeftOut(modelManager.createDBConnections(this.initAndDrawDB(tables), joins, inclusions));
            this.arrangeTables();

            // The language model is drawn separately, so a problem there does not stop the tables from loading.
            setTimeout(() =>
                run(() => {
                    modelManager.setLanguageModel(
                        _.map(
                            entities,
                            (entity: Entity) =>
                                new ConceptualModelDrawableEntity(this.entitiesGroup, this.linksGroup, entity, {}),
                        ),
                    );
                    _.forEach(entities, (entity: Entity) => {
                        this.processConnections(entity);
                    });
                    this.layoutEntities();
                }),
            );
        } catch (error) {
            console.error(error);
            const reason = error instanceof Error ? error.message : String(error);
            ports.notifyError(reason + '\n' + t('OPEN_FAILED'), t('CUSTOMIZER_OPEN_ERROR_TITLE'));
        }
    }

    private showLeftOut(problems: string[]) {
        if (problems.length === 0) {
            return;
        }
        const shown = problems.slice(0, MAX_PROBLEMS_SHOWN).map((problem) => '• ' + problem);
        if (problems.length > shown.length) {
            shown.push(t('OPEN_MORE', { count: problems.length - shown.length }));
        }
        ports.notifyWarning([t('OPEN_INCOMPLETE'), ...shown].join('\n'), t('OPEN_INCOMPLETE_TITLE'), true);
    }

    private initModelCanvas() {
        this.modelCanvas.selectAll('*').remove();
        this.linksGroup = this.modelCanvas.append('g').attr('id', 'modelLinks').classed('active', true);
        this.entitiesGroup = this.modelCanvas.append('g');
        this.modelZoom = this.createZoom('entities', this.entitiesGroup, this.linksGroup);
        this.modelCanvas.call(this.modelZoom);
    }

    private initAndDrawDB(tables?: Table[]): any[] {
        this.dbCanvas.selectAll('*').remove();
        this.tablesGroup = this.dbCanvas.append('g').attr('id', 'dbContext');
        this.dbZoom = this.createZoom('tables', this.tablesGroup);
        this.dbCanvas.call(this.dbZoom);

        const drawables = this.drawTables(tables);
        modelManager.setDBModel(drawables);
        return drawables;
    }

    private cleanLanguageModel() {
        _.forEach(
            _.map(modelManager.getLanguageModel(), (drawable: any) => drawable.entity),
            (entity: Entity) => {
                modelManager.findLanguageEntityByName(entity.name).removeAllConnections();
                modelManager.removeRelationshipsForEntity(entity);
                this.removeEntityFromModel(entity);
            },
        );
        this.initModelCanvas();
    }

    // ---- Tables ----

    private drawTables(tables?: Table[]): any[] {
        return _.map(tables, (table: Table) => new DBTableModelDrawableEntity(this.tablesGroup, table, {}));
    }

    private tableBoxes(): Box[] {
        return modelManager.getDBModel().map((drawable: any) => drawable.getBox());
    }

    private placeTable(drawable: any, position: Position) {
        drawable.moveTo(position);
        this.placedAt.set(drawable, position);
    }

    private wasDragged(drawable: any): boolean {
        const placed = this.placedAt.get(drawable);
        return placed !== undefined && (placed.x !== drawable.x || placed.y !== drawable.y);
    }

    /** Places all tables so that they do not overlap and connected ones are close to each other, and shows them all. */
    private arrangeTables() {
        const model: any[] = modelManager.getDBModel();
        const links = model.flatMap((drawable) =>
            drawable.connections.map((connection: any): [number, number] => [
                model.indexOf(connection.object),
                model.indexOf(connection.subject),
            ]),
        );
        layoutTables(this.tableBoxes(), links, this.getView()).forEach((position, index) => {
            this.placeTable(model[index], position);
        });
        this.fitTables();
    }

    /** Adds tables to the diagram in free places. The others stay where they are, and so does the view if it shows the new ones. */
    private addTables(tables: Table[]) {
        const model: any[] = modelManager.getDBModel();
        const added = this.drawTables(tables);
        for (const drawable of added) {
            this.placeTable(drawable, findFreePlace(drawable.getBox(), this.tableBoxes(), this.getView()));
            model.push(drawable);
        }
        if (!added.every((drawable) => this.isInView(drawable.getBox()))) {
            this.fitTables();
        }
    }

    private isInView({ x, y, width, height }: Box): boolean {
        const transform = d3.zoomTransform(this.dbCanvas.node());
        const [left, top] = transform.apply([x, y]);
        const [right, bottom] = transform.apply([x + width, y + height]);
        return left >= 0 && top >= 0 && right <= this.width && bottom <= this.height;
    }

    /** Makes room when tables became larger. Tables that were dragged stay where they are. */
    private separateTables() {
        const model: any[] = modelManager.getDBModel();
        separateTables(this.tableBoxes(), (index) => this.wasDragged(model[index])).forEach((position, index) => {
            this.placeTable(model[index], position);
        });
    }

    private tableDrawables(dependency: TableDependency): { object: any; subject: any } {
        return {
            object: modelManager.findDBTableEntityByTable(dependency.object),
            subject: modelManager.findDBTableEntityByTable(dependency.subject),
        };
    }

    private onTablesChanged(tables?: Table[]) {
        if (!tables) {
            return;
        }
        const model = modelManager.getDBModel();
        const existing = this.currentTables();
        _.forEach(model, (drawable: any) => {
            drawable.refresh();
        });

        const removedNames = _.difference(existing, tables).map((table) => table.name);
        const isRemoved = (drawable: any) => removedNames.includes(drawable.entity.name);
        _.filter(model, isRemoved).forEach((drawable: any) => drawable.remove());
        _.remove(model, isRemoved);

        this.separateTables();
        this.addTables(_.difference(tables, existing));
    }

    private onTablesUpdated(tables?: Table[]) {
        _.forEach(tables, (table: Table) => {
            const drawable = modelManager.findDBTableEntityByTable(table);
            if (drawable) {
                drawable.refresh();
            } else {
                this.addTables([table]);
            }
        });
        this.separateTables();
    }

    private onColumnsConnected(dependency: TableDependency) {
        const { object, subject } = this.tableDrawables(dependency);
        const from = dependency.from!.name;
        const to = dependency.to!.name;
        try {
            object.removeConnection(subject, from, to);
        } catch {
            // There was no connection yet.
        }
        object.addConnection(subject, from, to, dependency.isJoin, dependency.isInclusion, dependency.type);
        object.refresh();
    }

    /** Something was dropped on something else, or a link between two tables was double-clicked. */
    private onDropped({ object, subject, from, to, isJoin, isInclusion, type }: any) {
        if (this.isDBMode()) {
            const dependency: TableDependency = {
                object: object.entity,
                subject: subject.entity,
                from: from?.entity,
                to: to?.entity,
                isJoin,
                isInclusion,
                type: type || LANGUAGE.DEPENDENCY.SUPERSET,
            };
            openDialog('defineDependency', (close) => new DefineDependencyDialog(dependency, close), { small: true });
            return;
        }

        const problem = this.findConnectionProblem(object.entity, subject.entity);
        if (problem) {
            ports.notifyError(problem, 'Error');
            return;
        }
        this.openEntityDependency(object.entity, subject.entity);
    }

    // ---- Language entities ----

    /** Says why two entities cannot be connected, or returns `undefined` when they can. */
    findConnectionProblem(object: Entity, subject: Entity): string | undefined {
        const hasNoTerms = (entity: Entity) => entity.terms.length === 0;
        const isAdjectiveOrVerb = (entity: Entity) => entity.terms.length > 0 && (entity.isAdjective() || entity.isVerb());
        const isSubclass = (entity: Entity) =>
            entity.classifications.some((c: Classification) => c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

        if ((hasNoTerms(object) && isAdjectiveOrVerb(subject)) || (hasNoTerms(subject) && isAdjectiveOrVerb(object))) {
            return t('CUSTOMIZER_ENTITY_RELATIONSHIPS_ERROR_MESSAGE');
        }
        if (!isSubclass(object) || !isSubclass(subject)) {
            return t('CUSTOMIZER_ENTITY_RELATIONSHIPS_CLASSIFIED_ERROR_MESSAGE');
        }
        if (object.isProperName() || subject.isProperName()) {
            return t('CUSTOMIZER_ENTITY_RELATIONSHIPS_PROPER_NAME_ERROR_MESSAGE');
        }
        if (object.isAdjective() && subject.isAdjective()) {
            return t('CUSTOMIZER_ENTITY_RELATIONSHIPS_ADJECTIVES_PAIR_ERROR_MESSAGE');
        }
        if (object.isVerb() && subject.isVerb()) {
            return t('CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_PAIR_ERROR_MESSAGE');
        }
        if ((object.isAdjective() && subject.isVerb()) || (object.isVerb() && subject.isAdjective())) {
            return t('CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_ADJ_PAIR_ERROR_MESSAGE');
        }
        return undefined;
    }

    private onEntityAdded() {
        const entity = modelManager.getSelectedEntity();
        this.warnAboutVerb(entity);
        const position = { x: this.nextEntityPosition, y: this.nextEntityPosition };
        const drawable = new ConceptualModelDrawableEntity(this.entitiesGroup, this.linksGroup, entity, position);
        this.nextEntityPosition += POSITION_STEP;
        modelManager.addToLanguageModel(drawable);
        this.processConnections(entity);
    }

    private onEntityUpdated() {
        const entity = modelManager.getSelectedEntity();
        const drawable = _.find(modelManager.languageModel, (other: any) => other.entity.name === entity.name);
        this.warnAboutVerb(entity);
        this.processConnections(entity);
        drawable.refresh();
    }

    private onEntityRemoved() {
        const entity = modelManager.getSelectedEntity();
        const drawable = modelManager.findLanguageEntityByName(entity.name);
        if (!drawable) {
            return; // It was discarded before it was added.
        }
        modelManager.removeRelationshipsForEntity(entity);
        drawable.removeAllConnections();
        this.removeEntityFromModel(entity);
    }

    private removeEntityFromModel(entity: Entity) {
        const drawable = modelManager.findLanguageEntityByName(entity.name);
        modelManager.removeFromLanguageModel(drawable);
        drawable.remove();
    }

    private warnAboutVerb(entity: Entity) {
        if (entity.terms[0]?.type !== LANGUAGE.WORD_TYPE.VERB) {
            return;
        }
        if (!entity.verbComplement) {
            ports.notifyWarning(t('CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_SYNTAX_ERROR_MESSAGE'), 'Warning');
        }
        if (
            !_.find(entity.classifications, (c: Classification) => utilsService.findParentInClassificationTreeByName(c, 'event'))
        ) {
            ports.notifyWarning(t('CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_CLASS_EVENT_ERROR_MESSAGE'), 'Warning');
        }
    }

    /** Draws the lines of one entity again: to its classes, its parts and the entities it has relationships with. */
    private processConnections(entity: Entity) {
        const find = (name: string) => modelManager.findLanguageEntityByName(name);
        const drawable = find(entity.name);
        drawable.removeAllConnections();

        _.forEach(entity.getParentClassifications().all, (parent: any) => {
            if (!utilsService.isPredefinedClassification(parent)) {
                drawable.addConnection(find(parent.getEntity().name));
            }
        });
        _.forEach(entity.classifications, (classification: Classification) => {
            _.forEach(classification.children, (child: any) => {
                drawable.addConnection(find(child.getEntity().name));
            });
        });
        _.forEach(entity.constituents, (name: string) => {
            drawable.addConnection(find(name));
        });
        _.forEach(entity.constituentIn, (name: string) => {
            drawable.addConnection(find(name));
        });
        _.forEach(modelManager.findRelationshipsForEntity(entity), (relationship: any) => {
            find(relationship.objectEntity.name).addConnection(find(relationship.subjectEntity.name));
        });
    }

    private updateEntityConnection({ object, subject, selections }: any) {
        const drawable = modelManager.findLanguageEntityByName(object.name);
        const other = modelManager.findLanguageEntityByName(subject.name);
        if (modelManager.updateRelationship(object, subject, selections)) {
            drawable.addConnection(other);
        } else {
            drawable.removeConnection(other);
        }
    }

    private removeEntityConnection({ object, subject }: any) {
        const drawable = modelManager.findLanguageEntityByName(object.name);
        const other = modelManager.findLanguageEntityByName(subject.name);
        modelManager.removeRelationshipsForConnection(object, subject);
        drawable.removeConnection(other);
    }

    /** Spreads the entities out so that they do not overlap and connected ones are close to each other. */
    private layoutEntities() {
        const model: any[] = modelManager.getLanguageModel();
        const links = model.flatMap((drawable) =>
            drawable.connections.map((connection: any) => ({
                source: connection.object.entity.name,
                target: connection.subject.entity.name,
            })),
        );
        const nodes = this.entitiesGroup.selectAll('.entity');

        const simulation = d3
            .forceSimulation(model)
            .force(
                'link',
                d3.forceLink<any, any>(links).id((drawable) => drawable.entity.name),
            )
            .force('charge', d3.forceManyBody().strength(-5))
            .force('collision', d3.forceCollide().radius(80))
            // Keeps groups that are not connected from ending up far apart.
            .force('x', d3.forceX(this.width / 2).strength(0.06))
            .force('y', d3.forceY(this.height / 2).strength(0.12))
            .force('center', d3.forceCenter(this.width / 2, this.height / 2))
            .on('tick', () => {
                nodes.attr('transform', (drawable: any) => {
                    drawable.updateConnections();
                    return `translate(${drawable.x},${drawable.y})`;
                });
            });
        simulation.tick(Math.ceil(Math.log(simulation.alphaMin()) / Math.log(1 - simulation.alphaDecay())));

        nodes.data(model);
        this.fitEntities();
    }
}
