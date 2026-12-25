// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Customizer } from '../../src/app/customizer';
import { CONSTANTS } from '../../src/core/data/constants';
import { LANGUAGE } from '../../src/core/data/language';
import { emit } from '../../src/core/events';
import { Entity } from '../../src/core/model/entity';
import { connectPorts } from '../../src/core/ports';
import { modelManager } from '../../src/core/services/model-manager';
import { utilsService } from '../../src/core/services/utils';
import { getDialogs } from '../../src/dialogs/dialogs';

// Ported by hand from the old customizer.controller.test.js, but with real diagrams instead of a fake d3.

const EVENT = CONSTANTS.APP.EVENT;
const { NOUN, VERB, ADJECTIVE } = LANGUAGE.WORD_TYPE;

/** The least that can be opened. */
const EMPTY_FILE = 'job_step(1).\n';

const notifyError = vi.fn();
let customizer: Customizer;
let detach: () => void;

/** jsdom does not measure SVG text or watch sizes. */
const addMissingBrowserFeatures = () => {
    (window.SVGElement.prototype as any).getBBox = () => ({ x: 0, y: 0, width: 50, height: 20 });
    window.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
    };
};

beforeEach(() => {
    addMissingBrowserFeatures();
    notifyError.mockClear();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    connectPorts({ notifyError, notifyWarning() {}, notifySuccess() {}, saveTextFile() {}, confirm: async () => true });
    modelManager.setLanguageModel([]);
    modelManager.setFileName(undefined);
    customizer = new Customizer();
    const [menu, model, db] = ['nav', 'div', 'div'].map((tag) => document.body.appendChild(document.createElement(tag)));
    detach = customizer.attach(menu, model, db);
});

afterEach(() => {
    getDialogs().forEach((dialog) => dialog.close());
    detach();
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

const addEntity = (entity: Entity) => {
    modelManager.setSelectedEntity(entity);
    emit(EVENT.ENTITY_ADDED);
};

describe('modes', () => {
    it('starts in database mode', () => {
        expect(customizer.isDBMode()).toBe(true);
        expect(customizer.isModelMode()).toBe(false);
    });

    it('switches to language mode and back', () => {
        customizer.switchToModelMode();
        expect(customizer.isDBMode()).toBe(false);
        expect(customizer.isModelMode()).toBe(true);

        customizer.switchToDBMode();
        expect(customizer.isDBMode()).toBe(true);
        expect(customizer.isModelMode()).toBe(false);
    });
});

describe('saving', () => {
    it('asks for a name when the project has none', () => {
        const saveToFile = vi.spyOn(utilsService, 'saveToFile').mockImplementation(() => true);
        customizer.save();
        expect(getDialogs().map((dialog) => dialog.kind)).toEqual(['saveAs']);
        expect(saveToFile).not.toHaveBeenCalled();
    });

    it('saves directly when the project has a name', () => {
        const saveToFile = vi.spyOn(utilsService, 'saveToFile').mockImplementation(() => true);
        modelManager.setFileName('somefile');
        customizer.save();
        expect(getDialogs()).toEqual([]);
        expect(saveToFile).toHaveBeenCalledWith('somefile');
    });
});

describe('search', () => {
    it.each([
        ['database', CONSTANTS.APP.DB_MODE, true],
        ['language', CONSTANTS.APP.MODEL_MODE, false],
    ])('shows everything again for an empty query in %s mode', (_name, mode, isDb) => {
        const db = vi.spyOn(modelManager, 'activateAllDbEntities').mockImplementation(() => {});
        const model = vi.spyOn(modelManager, 'activateAllModelEntities').mockImplementation(() => {});
        const byName = vi.spyOn(modelManager, 'activateEntityByNameOrTermName').mockImplementation(() => []);
        customizer.mode = mode;
        customizer.query = '';
        customizer.search();
        expect(db).toHaveBeenCalledTimes(isDb ? 1 : 0);
        expect(model).toHaveBeenCalledTimes(isDb ? 0 : 1);
        expect(byName).not.toHaveBeenCalled();
    });
});

describe('files', () => {
    it('puts the file name in the page title', () => {
        emit(EVENT.FILE_READ, 'somefile.a05', EMPTY_FILE);
        expect(document.title).toBe('Web Customizer : somefile.a05');
    });

    it.each([
        ['file.a05', 'file'],
        ['file.file.jpg', 'file.file'],
        ['file file      more file.ext', 'file file      more file'],
        ['file', 'file'],
    ])('names the project after %j without its extension', (filename, expected) => {
        emit(EVENT.FILE_READ, filename, EMPTY_FILE);
        expect(modelManager.getFileName()).toBe(expected);
    });

    describe('that cannot be read', () => {
        const person = (id: string, name: string) =>
            [
                `description($${id}$,$${name}$).`,
                `category($t${id}$,$noun$).`,
                `term($t${id}$,$${name}$).`,
                `syntax($t${id}$,[$${name}$,$${name}s$,$h$]).`,
                `image($${id}$,$t${id}$).`,
                `subtype($${id}$,$person$).\n`,
            ].join('\n');
        const TABLE = 'table($C$,$T$).\ncolumn($C$,$T$,$N$,colinfo($INTEGER$,$4$),$n$,$n$).\n';
        const PROJECT = TABLE + person('e1', 'singer') + person('e2', 'band') + 'possesses($e1$,$e2$).\n';

        const open = async (name: string, content: string) => {
            emit(EVENT.FILE_READ, name, content);
            await new Promise((resolve) => setTimeout(resolve)); // the entities are drawn a moment later
        };
        const save = () => {
            const saveTextFile = vi.fn();
            connectPorts({ saveTextFile });
            utilsService.saveToFile('check');
            return saveTextFile.mock.calls[0][1].replace(/create\(.*/, '');
        };
        /** Everything on the canvases. Positions are left out, as the layout moves for a moment after opening. */
        const drawn = () => [...document.querySelectorAll('svg *')];
        const personClasses = () => {
            const names: string[] = LANGUAGE.EN.NAME_TO_CLASS_LOOKUP.person.children.map((c: any) => c.getName?.() ?? c.name);
            return names;
        };

        it.each([
            ['is empty', ''],
            ['is something else', 'not a model'],
            ['is cut off in a text', person('e1', 'singer').slice(0, 14)],
            // the first person is added to the classes before the mistake is found
            ['has a mistake in its entities', person('e1', 'singer') + 'subtype($e9$,$person$).\n'],
            ['has a mistake in its relationships', PROJECT + 'has_parts($e1$,[$e9$]).\n'],
        ])('keeps the project when the file %s', async (_reason, content) => {
            await open('mine.a05', PROJECT);
            const [saved, classes, drawing] = [save(), personClasses(), drawn()];
            expect(drawing.length).toBeGreaterThan(3);
            expect(saved).toContain('possesses(');
            expect(classes).toEqual(expect.arrayContaining(['singer', 'band']));

            await open('broken.a05', content);
            expect(notifyError).toHaveBeenCalledOnce();
            expect(notifyError.mock.calls[0][0]).toContain('Your project is unchanged.');
            expect(document.title).toBe('Web Customizer : mine.a05');
            expect(modelManager.getFileName()).toBe('mine');
            const stillDrawn = drawn();
            expect(stillDrawn).toHaveLength(drawing.length);
            expect(stillDrawn.every((element, i) => element === drawing[i])).toBe(true);
            expect(personClasses()).toEqual(classes);
            expect(save()).toBe(saved);

            // and the next good file opens as usual, replacing the project
            await open('next.a05', TABLE + person('e1', 'singer'));
            expect(notifyError).toHaveBeenCalledOnce();
            expect(personClasses().filter((name) => ['singer', 'band'].includes(name))).toEqual(['singer']);
            expect(modelManager.getRelationships()).toEqual([]);
            expect(modelManager.getLanguageModel()).toHaveLength(1);
        });

        it('opens the next file completely after one that ends in a skipped part', async () => {
            await open('short.a05', 'version($1.0$');
            await open('mine.a05', PROJECT);
            expect(notifyError).not.toHaveBeenCalled();
            expect(modelManager.getDBModel()).toHaveLength(1);
            expect(modelManager.getLanguageModel()).toHaveLength(2);
        });

        it('opens the same file twice with the same result', async () => {
            await open('mine.a05', PROJECT);
            const [saved, classes] = [save(), personClasses()];
            await open('mine.a05', PROJECT);
            expect(save()).toBe(saved);
            expect(personClasses()).toEqual(classes);
        });
    });

    it('clears the language model and the title for a new project', () => {
        ['e0', 'e1', 'e2'].forEach((name) => addEntity(new Entity(name)));
        document.title = 'Web Customizer : filename.a05';
        expect(modelManager.getLanguageModel()).toHaveLength(3);

        emit(EVENT.DB_MODEL_INITIALIZED, []);
        expect(modelManager.getLanguageModel()).toEqual([]);
        expect(document.title).toBe('Web Customizer');
    });
});

describe('connections', () => {
    it('adds a new entity to the language model', () => {
        const entity = new Entity('hello');
        addEntity(entity);
        expect(modelManager.getLanguageModel()[0].entity).toBe(entity);
    });

    it('removes a connection between two tables', () => {
        const object = { entity: { name: 'name1' }, removeConnection: vi.fn() };
        const subject = { entity: { name: 'name2' }, removeConnection: vi.fn() };
        modelManager.setDBModel([object, subject]);
        emit(EVENT.CONNECTION_REMOVED, {
            object: object.entity,
            subject: subject.entity,
            from: { name: 'from' },
            to: { name: 'to' },
        });
        expect(object.removeConnection).toHaveBeenCalledWith(subject, 'from', 'to');
    });

    const entity = (name: string, { type, isClassified = true }: { type?: string; isClassified?: boolean } = {}) => {
        const created: any = new Entity(name);
        if (isClassified) {
            created.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS,
            });
        }
        if (type) {
            created.terms.push({ name, type });
        }
        return created;
    };
    const product = entity('product', { type: NOUN });
    const closure = entity('closure', { type: NOUN });
    const verb = entity('verb', { type: VERB });
    const adjective = entity('adjective', { type: ADJECTIVE });
    const unclassified = entity('unclassified', { type: NOUN, isClassified: false });
    const withoutTerm = entity('withoutTerm');
    const properName = entity('properName', { type: LANGUAGE.WORD_TYPE.PROPER_NAME });

    it.each([
        [product, closure, true],
        [product, unclassified, false],
        [product, withoutTerm, true],
        [withoutTerm, withoutTerm, true],
        [adjective, withoutTerm, false],
        [verb, withoutTerm, false],
        [product, properName, false],
        [adjective, verb, false],
        [adjective, adjective, false],
        [product, verb, true],
        [product, adjective, true],
    ])('decides whether $name and the next entity can be connected (case %#)', (a, b, isConnectable) => {
        expect(customizer.findConnectionProblem(a, b) === undefined).toBe(isConnectable);
        expect(customizer.findConnectionProblem(b, a) === undefined).toBe(isConnectable);
    });

    it('opens the dependency dialog when a table is dropped on another', () => {
        const table = (name: string) => ({ entity: { name, columns: [] } });
        emit(EVENT.ENTITY_DRAGGED_AND_DROPPED, { object: table('a'), subject: table('b') });
        expect(getDialogs().map((dialog) => dialog.kind)).toEqual(['defineDependency']);
    });

    it('explains why two entities cannot be connected', () => {
        customizer.switchToModelMode();
        emit(EVENT.ENTITY_DRAGGED_AND_DROPPED, { object: { entity: product }, subject: { entity: unclassified } });
        expect(getDialogs()).toEqual([]);
        expect(notifyError).toHaveBeenCalledOnce();
    });
});
