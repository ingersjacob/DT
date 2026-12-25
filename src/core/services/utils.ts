import { ports } from '../ports';
import { CONSTANTS } from '../data/constants';
import { modelManager } from './model-manager';
import { A05Builder } from '../parsing/a05-builder';
import { t } from '../i18n';
import { LANGUAGE } from '../data/language';
import * as _ from '../lib/collections';
import { isDefined, equals, isUndefined, isArray, isObject } from '../lib/objects';

/**
 * A utility service that make copies of objects and other usefull stuff
 *
 *
 */

export class UtilsService {
    _findGroupForClass(clazz: any, group: any) {
        clazz = this.findParentInClassificationTree(clazz);
        const clazzName = this.getNameFromClassification(clazz);

        const res = _.find(group, (classification: any) => {
            return clazzName === this.getNameFromClassification(classification);
        });

        if (!res) {
            throw 'Class with name: ' + clazzName + ' not found ';
        }

        return res.group;
    }

    /**
     *   Converts model to a A05 string and saves it to a file. Shows a message and returns false if that fails.
     */
    saveToFile(filename: any): boolean {
        try {
            this.writeFile(filename);
            return true;
        } catch (error) {
            console.error(error);
            const reason = error instanceof Error ? error.message : String(error);
            ports.notifyError(t('SAVE_FAILED_MESSAGE') + ' (' + reason + ')', t('SAVE_FAILED_TITLE'));
            return false;
        }
    }

    private writeFile(filename: any) {
        const dbModel = modelManager.getDBModel();
        const languageModel = modelManager.getLanguageModel();
        const entitiesModel = { languageModel, relationships: modelManager.getRelationships() };
        const builder = new A05Builder(dbModel, entitiesModel);
        builder.process();

        ports.saveTextFile(filename + '.a05', builder.result);
    }

    isFunction(objectToCheck: any) {
        return isDefined(objectToCheck) && objectToCheck !== null && {}.toString.call(objectToCheck) === '[object Function]';
    }

    error(message: any) {
        ports.notifyError(message, 'Error');
    }

    entityToString(entity: any) {
        return entity.name;
    }

    getNameFromClassification(classification: any) {
        return classification.getName ? classification.getName() : classification.name;
    }

    isPredefinedClassification(classification: any) {
        return !this.isFunction(classification.getEntity);
    }

    shallowCopyTableObjects(src: any, dist: any) {
        this.sanityCheck(src, dist);
        dist.name = src.name;

        _.forEach(src.columns, (column: any) => {
            const c = _.find(dist.columns, (distColumn: any) => {
                return column.name === distColumn.name;
            });
            if (column.hidden !== undefined) {
                c.hidden = column.hidden;
            } else {
                delete c.hidden;
            }
            if (column.excluded !== undefined) {
                c.excluded = column.excluded;
            } else {
                delete c.excluded;
            }
            if (column.type !== undefined) {
                c.type = column.type;
            } else {
                delete c.type;
            }
        });
    }

    /**
     *   Return true if current class is presented in the classes list.
     */
    isInClasses(clazz: any) {
        const searcher = (element: any, aClazz: any) => {
            let ret = false;
            if (isDefined(element.children)) {
                _.forEach(element.children, (el: any) => {
                    ret = searcher(el, aClazz);
                    return !ret;
                });
            }

            return ret || equals(element.name, aClazz.name);
        };

        return searcher(LANGUAGE.EN.CLASSES[0], clazz);
    }

    filterCompatibleColumnsByType(type: any, columns: any) {
        const intSmallIntDecimalFloatFilter = (column: any) => {
            const type = column.type.toLowerCase();
            const ret =
                type === CONSTANTS.DB.TYPE.INT ||
                type === CONSTANTS.DB.TYPE.INTEGER ||
                type === CONSTANTS.DB.TYPE.SMALLINT ||
                type === CONSTANTS.DB.TYPE.DECIMAL ||
                type === CONSTANTS.DB.TYPE.FLOAT;

            return ret;
        };
        const charVarcharaDateFilter = (column: any) => {
            const type = column.type.toLowerCase();
            const ret =
                type === CONSTANTS.DB.TYPE.CHAR ||
                type === CONSTANTS.DB.TYPE.VARCHAR ||
                type === CONSTANTS.DB.TYPE.TIMESTAMP ||
                type === CONSTANTS.DB.TYPE.TIME ||
                type === CONSTANTS.DB.TYPE.DATE;

            return ret;
        };

        switch (type.toLowerCase()) {
            case CONSTANTS.DB.TYPE.INT:
            case CONSTANTS.DB.TYPE.INTEGER:
            case CONSTANTS.DB.TYPE.SMALLINT:
            case CONSTANTS.DB.TYPE.DECIMAL:
            case CONSTANTS.DB.TYPE.FLOAT:
                return _.filter(columns, intSmallIntDecimalFloatFilter);
            case CONSTANTS.DB.TYPE.CHAR:
            case CONSTANTS.DB.TYPE.VARCHAR:
            case CONSTANTS.DB.TYPE.TIME:
            case CONSTANTS.DB.TYPE.TIMESTAMP:
            case CONSTANTS.DB.TYPE.DATE:
                return _.filter(columns, charVarcharaDateFilter);
        }

        return null;
    }

    shallowCopyColumnObjects(src: any, dist: any) {
        dist.name = src.name;
        if (src.hidden !== undefined) {
            dist.hidden = src.hidden;
        } else {
            delete dist.hidden;
        }
        if (src.excluded !== undefined) {
            dist.excluded = src.excluded;
        } else {
            delete dist.excluded;
        }
        if (src.caseConversion !== undefined) {
            dist.caseConversion = src.caseConversion;
        } else {
            delete dist.caseConversion;
        }
        if (src.isKey !== undefined) {
            dist.isKey = src.isKey;
        } else {
            delete dist.isKey;
        }
    }

    shallowCopyTableColumnsHiddenObjects(src: any, dist: any) {
        this.sanityCheck(src, dist);

        _.forEach(src.columns, (column: any) => {
            const c = _.find(dist.columns, (distColumn: any) => {
                return column.name === distColumn.name;
            });

            if (column.hidden !== undefined) {
                c.hidden = column.hidden;
            } else {
                delete c.hidden;
            }
        });
    }

    shallowCopyTableColumnsExcludedObjects(src: any, dist: any) {
        this.sanityCheck(src, dist);

        _.forEach(src.columns, (column: any) => {
            const c = _.find(dist.columns, (distColumn: any) => {
                return column.name === distColumn.name;
            });

            if (column.excluded !== undefined) {
                c.excluded = column.excluded;
            } else {
                delete c.excluded;
            }
        });
    }

    findNounToNounConnectionsForSyntax(syntax: any) {
        const rel = _.find(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS, (relationship: any) => {
            return equals(syntax.name, relationship.name);
        });

        return rel.connections;
    }

    /**
     * Will find a closest parent in the @tree. Assumes that each node of the @tree and @instance has an id field in followinf format
     *   instance.id = 'toproot:sibling1:sibling2:instancename'

     */
    findParentInClassificationTree(instance: any) {
        let ret: any = undefined;
        const search = (node: any) => {
            if (isUndefined(node.parent)) {
                ret = node;
                return;
            }

            search(node.parent);
        };

        search(instance);

        return ret;
    }

    findParentInClassificationTreeByName(instance: any, name: any) {
        let ret: any = undefined;
        const search = (node: any) => {
            if (node.name === name) {
                ret = node;
                return;
            }
            if (isUndefined(node.parent)) {
                return;
            }
            search(node.parent);
        };

        search(instance);

        return ret;
    }

    findNounToAdjectiveGroupForClass(clazz: any) {
        return this._findGroupForClass(clazz, LANGUAGE.EN.NOUN_TO_ADJECTIVE_GROUP_CLASSIFICATION);
    }

    findNounToVerbGroupForClass(clazz: any) {
        return this._findGroupForClass(clazz, LANGUAGE.EN.NOUN_TO_VERB_GROUP_CLASSIFICATION);
    }

    findNounToNounGroupForClass(clazz: any) {
        return this._findGroupForClass(clazz, LANGUAGE.EN.NOUN_TO_NOUN_GROUP_CLASSIFICATION);
    }

    sanityCheck(src: any, dist: any) {
        if (Boolean(src.columns) !== Boolean(dist.columns)) {
            throw 'Columns ot the source and dist does not match.';
        }

        if (src.columns && dist.columns && src.columns.length != dist.columns.length) {
            throw 'Columns ot the source and dist does not match.';
        }
    }

    /**
     * Filter out only entities that are good enough to be constituents, that have sql, are not composite
     * entities themselfs and not the host entitiy.
     * @host entitiy that contains other entities.
     */
    filterCandidatesForComposits(host: any) {
        return _.filter(modelManager.extractLanguageModelEntities(), (entity: any) => {
            return entity.name !== host.name && entity.sql && entity.constituents.length === 0;
        });
    }

    isEntitiesEqual(e1: any, e2: any) {
        return e1.name === e2.name;
    }

    isEntityPresentedInList(list: any, entity: any) {
        let idx = -1;

        const match = _.find(list, (e: any, i: any) => {
            idx = i;
            return this.isEntitiesEqual(e, entity);
        });

        return !match ? -1 : idx;
    }

    /**
     *   intersect two arrays of entities by name.
     *
     */

    intersectEntitiesByName(list: any, filter: any) {
        const ret: any[] = [];

        _.forEach(list, (listElement: any) => {
            _.forEach(filter, (filterElement: any) => {
                if (listElement === filterElement) {
                    ret.push(listElement);
                    return false;
                }
            });
        });

        return ret;
    }

    confirmDialog(title: string, message: string): Promise<boolean> {
        return ports.confirm(title, message);
    }

    shallowCopy(src: any, dst?: any) {
        if (isArray(src)) {
            dst = dst || [];

            for (let i = 0; i < src.length; i++) {
                dst[i] = src[i];
            }
        } else if (isObject(src)) {
            dst = dst || {};

            for (const key in src) {
                if (Object.hasOwn(src, key) && !(key.charAt(0) === '$' && key.charAt(1) === '$')) {
                    dst[key] = src[key];
                }
            }
        }
        return dst || src;
    }

    isSubclassOfQuantifiedProperty(classificationName: any) {
        //TODO check children too
        return !!_.find(LANGUAGE.EN.CLASSES[0].children[9].children[0].children, (qp: any) => {
            return qp.name === classificationName;
        });
    }

    isNounValid(grammar: any) {
        return (
            (grammar && !grammar.singular && grammar.plural) || (grammar.singular && (grammar.he || grammar.she || grammar.it))
        );
    }

    isAdjValid(grammar: any) {
        return grammar && !!grammar.positive;
    }

    isVerbValid(grammar: any) {
        return grammar && !!grammar.todo && !!grammar.nowdoes && !!grammar.yesterdaydid && !!grammar.hasdone && !!grammar.isdoing;
    }

    isGrammarValid(grammar: any, type: any) {
        switch (type) {
            case LANGUAGE.WORD_TYPE.NOUN: {
                return this.isNounValid(grammar);
            }
            case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                return this.isAdjValid(grammar);
            }
            case LANGUAGE.WORD_TYPE.VERB: {
                return this.isVerbValid(grammar);
            }
            case LANGUAGE.WORD_TYPE.PROPER_NAME: {
                return true;
            }
            default: {
                throw type + ' word type is not support';
            }
        }
    }
}

export const utilsService = new UtilsService();
