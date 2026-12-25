import { t } from '../i18n';
import Fuse from '../vendor/fuse';
import { LANGUAGE } from '../data/language';
import * as _ from '../lib/collections';
import { equals, isDefined, isUndefined, copy } from '../lib/objects';

//FIXME
const getClassificationName = (classification: any) => {
    return classification.getName ? classification.getName() : classification.name;
};

/**
 * Util class to manage models both for DB and language models.
 * Contains methods to manage the models, collision detection of
 * two objects, name of the file to save models to and so on.
 *
 *  @selectedTable - holds table that was selected. It is not entity table but a wrapper.
 *  @relationships - A relation ship is one to one connection between entities with some syntax.
 */

export class ModelManager {
    selectedTable: any;
    selectedEntity: any;
    indicatedEntity: any;
    selectedDbLink: any;
    dbModel: any;
    languageModel: any;
    relationships: any;
    selectedColumn: any;
    filename: any;
    reservedClassifications: any;

    constructor() {
        this.selectedTable = undefined;
        this.selectedEntity = undefined;
        this.selectedDbLink = undefined;
        this.dbModel = undefined;
        this.languageModel = [];
        this.relationships = [];
        this.selectedColumn = undefined;
        this.filename = undefined;
        this.reservedClassifications = [];
    }

    addEntityToTree(tree: any, classification: any) {
        function addToTree(item: any) {
            const treeNodeName = getClassificationName(item),
                addEntityParentName = getClassificationName(classification.parent);
            if (treeNodeName === addEntityParentName) {
                if (!item.children) {
                    item.children = [];
                }
                const duplicate = _.find(item.children, (ch: any) => {
                    return ch.name === classification.getName() && ch.type === classification.type;
                });

                if (!duplicate) {
                    classification.deadend = true;
                    item.children.push(classification);
                }
            } else {
                _.forEach(item.children, (element: any) => {
                    addToTree(element);
                });
            }
        }

        addToTree(tree);
    }

    addEntitySubclassesToGlobalTree(entity: any) {
        this.addEntitySubclassesToTree(LANGUAGE.EN.CLASSES[0], entity);
    }

    addEntitySubclassesToTree(tree: any, entity: any) {
        for (let i = 0; i < entity.classifications.length; i++) {
            this.addEntityToTree(tree, entity.classifications[i]);
        }
    }

    removeEntityFromTree(tree: any, entity: any) {
        function removeFromTree(item: any) {
            if (item.children) {
                _.remove(item.children, (child: any) => {
                    return getClassificationName(child) === getClassificationName(entity) && child.deadend;
                });
                _.forEach(item.children, (element: any) => {
                    removeFromTree(element);
                });
            }
        }

        removeFromTree(tree);
    }

    removeEntityFromReservedClassificationsTree(entity: any) {
        this.removeEntityFromTree(this.getReservedClassifications()[0], entity);
    }

    removeEntityFromGlobalTree(entity: any) {
        this.removeEntityFromTree(LANGUAGE.EN.CLASSES[0], entity);
    }

    setSelectedTable(table: any) {
        this.selectedTable = table;
    }

    getSelectedTable() {
        return this.selectedTable;
    }

    setSelectedEntity(entity: any) {
        this.selectedEntity = entity;
    }

    setReservedClassifications(classifications: any) {
        this.reservedClassifications = classifications;
    }

    getReservedClassifications() {
        return this.reservedClassifications;
    }

    getSelectedEntity() {
        return this.selectedEntity;
    }

    addToLanguageModel(entity: any) {
        this.languageModel.push(entity);
    }

    removeFromLanguageModel(entity: any) {
        _.remove(this.languageModel, (element: any) => {
            if (element.entity.name === entity.entity.name) {
                this.removeDefineClasses(entity);
                return true;
            }
        });
    }

    removeDefineClasses(entity: any) {
        _.forEach(entity.entity.classifications, (classification: any) => {
            const parentClass = classification.getParent();
            if (parentClass) {
                _.remove(parentClass.children, (classItem: any) => {
                    return classItem.entity === entity.entity;
                });
            }

            _.forEach(classification.children, (item: any) => {
                _.remove(item.entity.classifications, (cls: any) => {
                    return cls.parent.entity === entity.entity;
                });
            });
        });
    }

    /**
     *   Will fetch wrapper object for current table.
     *   @table - table in question. Instance of Table class.
     */
    findDBTableEntityByTable(table: any) {
        return _.find(this.dbModel, (tableModel: any) => {
            return equals(tableModel.entity.name, table.name);
        });
    }

    /**
     *   Will find a language model by it's name. or return null.
     *   @name - model in question. A String.
     */
    findLanguageEntityByName(name: any) {
        return _.find(this.languageModel, (lm: any) => {
            const entityNameRegex = new RegExp('^' + name + '$', 'i');
            return entityNameRegex.test(lm.entity.name);
        });
    }

    findLanguageEntityByNameInExistingEntityAndBasicClasses(name: any) {
        const result = this.findLanguageEntityByName(name);
        if (isDefined(result)) {
            return result;
        }
        const forbiddenNameList: any[] = ['unit_of_measure_age'];
        function findNodeName(item: any) {
            forbiddenNameList.push(item.name);
            _.forEach(item.children, (element: any) => {
                findNodeName(element);
            });
        }
        findNodeName(LANGUAGE.EN.CLASSES[0]);
        return _.find(forbiddenNameList, (item: any) => {
            const entityNameRegex = new RegExp('^' + name + '$', 'i');
            return entityNameRegex.test(item);
        });
    }

    /*
     *   Will "unpack" each model element (which is a d3 object), fetch entity object from
     *   it.
     *   @return a list of model entities from each language model element.
     */
    extractLanguageModelEntities() {
        return _.map(this.languageModel, (m: any) => {
            return m.entity;
        });
    }

    setSelectedColumn(column: any) {
        this.selectedColumn = column;
    }

    getSelectedColumn() {
        return this.selectedColumn;
    }

    setDBModel(dbModel: any) {
        this.dbModel = dbModel;
    }

    getDBModel() {
        return this.dbModel;
    }

    getRelationships() {
        return this.relationships;
    }

    getFileName() {
        return this.filename;
    }

    setFileName(filename: any) {
        this.filename = filename;
    }

    setLanguageModel(model: any) {
        this.languageModel = model;
    }

    getLanguageModel() {
        return this.languageModel;
    }

    ifEntityCollide(ent: any) {
        const ret = _.find(this.languageModel, (eInModel: any) => {
            if (ent.entity.name === eInModel.entity.name) {
                return false;
            }

            const x = ent.self.datum().x;
            const y = ent.self.datum().y;
            const width = ent.width;
            const height = ent.height;
            return eInModel.isInside({ x: x, y: y, width: width, height: height });
        });
        return ret;
    }

    ifTableCollide(table: any) {
        const ret = _.find(this.dbModel, (tableInModel: any) => {
            if (table.entity.name === tableInModel.entity.name) {
                return false;
            }

            const x = table.self.datum().x;
            const y = table.self.datum().y;
            return tableInModel.isInside(x, y);
        });
        return ret;
    }

    /**
     *       Will go through the db entities list and return a list of matching result.
     *       NOTE : a fuzzy search will be added
     *       @name - srting name to search for
     *       @deactivate - a flag that shows if we need to deactivate entities that has no match
     */
    activateEntityByName(name: any, isDB: any) {
        const ret: any[] = [];
        const target = isDB ? this.dbModel : this.languageModel;

        _.forEach(target, (table: any) => {
            ret.push(table.entity.name);
        });

        const f = new Fuse(ret);
        const result = f.search(name);

        _.forEach(target, (entity: any, i: any) => {
            const found = _.find(result, (ind: any) => {
                return ind === i;
            });

            if (isUndefined(found)) {
                entity.deactivate();
            }
        });

        return result;
    }

    /**
     *       Will go through the db or languageModel entities list and return a list of matching result.
     *       NOTE : a fuzzy search will be added
     *       @name - string name to search for
     *       @deactivate - a flag that shows if we need to deactivate entities that has no match
     */
    activateEntityByNameOrTermName(name: any, isDB: any) {
        const searchOptions: any = {
            keys: [],
            threshold: 0,
        };
        const target = isDB ? this.dbModel : this.languageModel;
        searchOptions.keys = isDB ? ['entity.name'] : ['entity.name', 'entity.terms.name'];

        const f = new Fuse(target, searchOptions);
        const result = f.search(name);

        _.forEach(target, (entity: any) => {
            const found = _.find(result, (item: any) => {
                return item === entity;
            });

            entity.deactivate();
            if (found) {
                entity.activate();
                entity.searched();
            }
        });

        return result;
    }

    /**
     *       Will go through the db entities list and return a list of matching result.
     */
    activateAllDbEntities() {
        _.forEach(this.dbModel, (table: any) => {
            table.activate();
        });
    }

    /**
     *       Will go through the model entities list and return a list of matching result.
     */
    activateAllModelEntities() {
        _.forEach(this.languageModel, (entity: any) => {
            entity.activate();
        });
    }

    /**
     *   Adds new relationship. A relation ship is one to one connection between entities.
     *   When user drags one entity on another and select some syntax connections between them
     *   she creates a relationship.
     */
    addRelationship(objectEntity: any, subjectEntity: any, selections: any) {
        const relationship: any = {
            objectEntity: objectEntity,
            subjectEntity: subjectEntity,
            selections: selections,
        };
        this.relationships.push(relationship);
    }

    initRelationships(objectEntity: any, subjectEntity: any, selections: any) {
        let relationship = _.find(this.relationships, (e: any) => {
            return (
                (e.objectEntity === objectEntity && e.subjectEntity === subjectEntity) ||
                (e.objectEntity === subjectEntity && e.subjectEntity === objectEntity)
            );
        });

        if (relationship) {
            const existing = relationship.selections;
            relationship.selections = _.uniq(_.union(selections, existing), 'text');
            // several statements of a file can belong to the same phrase
            _.forEach(relationship.selections, (selection: any) => {
                const same = _.find(existing, (other: any) => other !== selection && other?.text === selection?.text);
                if (same?.loaded) {
                    selection.loaded = _.union(same.loaded, selection.loaded);
                }
            });
        } else {
            relationship = {
                objectEntity: objectEntity,
                subjectEntity: subjectEntity,
                selections: selections,
            };
            this.relationships.push(relationship);
        }
        return true;
    }

    /**
     *   Update relationship selections
     */
    updateRelationship(objectEntity: any, subjectEntity: any, selections: any) {
        if (!selections || selections.length === 0) {
            this.removeRelationshipsForConnection(objectEntity, subjectEntity);
            return false;
        }
        let relationship = _.find(this.relationships, (e: any) => {
            return (
                (e.objectEntity === objectEntity && e.subjectEntity === subjectEntity) ||
                (e.objectEntity === subjectEntity && e.subjectEntity === objectEntity)
            );
        });

        if (relationship) {
            relationship.selections = selections;
        } else {
            relationship = {
                objectEntity: objectEntity,
                subjectEntity: subjectEntity,
                selections: selections,
            };
            this.relationships.push(relationship);
        }
        return true;
    }

    findRelationshipsForEntity(entity: any) {
        const name = entity.name;
        return _.filter(this.relationships, (e: any) => {
            return e.objectEntity.name === name || e.subjectEntity.name === name;
        });
    }

    removeRelationshipsForEntity(entity: any) {
        const name = entity.name;
        return _.remove(this.relationships, (e: any) => {
            return e.objectEntity.name === name || e.subjectEntity.name === name;
        });
    }

    findRelationshipsForConnection(object: any, subject: any) {
        return _.filter(this.relationships, (e: any) => {
            return e.objectEntity.name === object.name && e.subjectEntity.name === subject.name;
        });
    }

    removeRelationshipsForConnection(object: any, subject: any) {
        return _.remove(this.relationships, (e: any) => {
            return e.objectEntity.name === object.name && e.subjectEntity.name === subject.name;
        });
    }

    /**
     * Connects the tables of an opened file. A connection to a table or column that does not exist is left out,
     * so that one mistake does not stop the rest. Returns why connections were left out.
     */
    createDBConnections(model: any, joins: any, inclusions: any): string[] {
        const problems: any[] = [];
        _.forEach(joins, (link: any) => {
            problems.push(this.processDBLink(model, link, true, false));
        });

        _.forEach(inclusions, (link: any) => {
            problems.push(this.processDBLink(model, link, false, true));
        });
        // the same connection is often in the file twice, as a join and as an inclusion
        return _.uniq(problems.filter(isDefined));
    }

    /** Returns what is wrong when the tables cannot be connected. */
    processDBLink(model: any, link: any, isJoin: any, isInclusion: any): string | undefined {
        const findTable = (name: any) => _.find(model, (table: any) => equals(table.entity.name, name));
        const fromTable = findTable(link.fromTable);
        const toTable = findTable(link.toTable);

        const findProblem = (table: any, name: any, column: any) => {
            if (isUndefined(table)) {
                return t('OPEN_NO_TABLE', { table: name });
            }
            const found = _.find(table.entity.columns, (other: any) => equals(other.name, column));
            return isUndefined(found) ? t('OPEN_NO_COLUMN', { table: name, column }) : undefined;
        };
        const problem =
            findProblem(fromTable, link.fromTable, link.fromColumn) ?? findProblem(toTable, link.toTable, link.toColumn);
        if (problem) {
            return t('OPEN_LEFT_OUT', { ...link, problem });
        }

        fromTable.addConnection(toTable, link.fromColumn, link.toColumn, isJoin, isInclusion, LANGUAGE.DEPENDENCY.SUPERSET);
        return undefined;
    }

    mapUOMtoProperty(unitOfMeasureEntities: any) {
        const map: any = {};
        //0 - currency
        //1 - age (empty)
        //2 - area
        //3 - duration
        //4 - length
        //5 - volume
        //6 - weight
        map['age'] = copy(unitOfMeasureEntities[3].children);
        map['area'] = copy(unitOfMeasureEntities[2].children);
        map['depth'] = copy(unitOfMeasureEntities[4].children);
        map['duration'] = copy(unitOfMeasureEntities[3].children);
        map['height'] = copy(unitOfMeasureEntities[4].children);
        map['length'] = copy(unitOfMeasureEntities[4].children);
        map['price'] = copy(unitOfMeasureEntities[0].children);
        map['size'] = [].concat(
            unitOfMeasureEntities[0].children,
            unitOfMeasureEntities[2].children,
            unitOfMeasureEntities[3].children,
            unitOfMeasureEntities[4].children,
            unitOfMeasureEntities[4].children,
            unitOfMeasureEntities[6].children,
        );
        map['value'] = copy(unitOfMeasureEntities[0].children);
        map['volume'] = copy(unitOfMeasureEntities[5].children);
        map['weight'] = copy(unitOfMeasureEntities[6].children);
        map['width'] = copy(unitOfMeasureEntities[4].children);
        return map;
    }

    getClassificationName(classification: any) {
        return classification.getName ? classification.getName() : classification.name;
    }

    setIndicatedEntity(cmd: any) {
        this.indicatedEntity = cmd;
    }

    getIndicatedEntity() {
        return this.indicatedEntity;
    }
}

export const modelManager = new ModelManager();
