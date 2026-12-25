import * as Immutable from '../vendor/immutable';
import { LANGUAGE } from '../data/language';
import { utilsService } from './utils';
import * as _ from '../lib/collections';
import { equals } from '../lib/objects';
import { vsprintf } from '../lib/format';

export class RelationshipService {
    initNtoABlockDependOnClassification(adjective: any, noun: any) {
        let list: Immutable.Set<any> = Immutable.Set();

        const classifications = _.filter(noun.classifications, (c: any) => {
            return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
        });

        function blockOneSorter(term1: any, term2: any) {
            return [term1, term2];
        }

        let classification: any, group: any;
        for (let i = 0; i < classifications.length; i++) {
            classification = classifications[i];
            group = utilsService.findNounToAdjectiveGroupForClass(classification);

            if (group !== 2) {
                group = LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[group - 1 - (group > 1 ? 1 : 0)];

                if (group) {
                    group.type = LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION;
                    const args = _.union([group, blockOneSorter, adjective.terms[0], noun.terms[0]]);
                    const variations = this._variate(...(args as [any]));
                    list = list.union(Immutable.Set(variations));
                }
            }
        }
        return list;
    }

    initNtoVBlockDependOnClassification(verb: any, noun: any) {
        let list: Immutable.Set<any> = Immutable.Set();

        if (!verb.verbComplement) {
            return list;
        }

        const classifications = _.filter(noun.classifications, (c: any) => {
            return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
        });

        let GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1;

        if (equals(verb.verbComplement.name, LANGUAGE.EN.VERB_PHRASES[1].name)) {
            GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2;
        }
        if (equals(verb.verbComplement.name, LANGUAGE.EN.VERB_PHRASES[2].name)) {
            GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3;
        }
        if (equals(verb.verbComplement.name, LANGUAGE.EN.VERB_PHRASES[3].name)) {
            GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4;
        }

        function blockOneSorter(term1: any, term2: any) {
            return [term1, term2];
        }

        let classification: any, group: any;
        for (let i = 0; i < classifications.length; i++) {
            classification = classifications[i];
            group = utilsService.findNounToVerbGroupForClass(classification);

            group = GROUP[group - 1];

            if (group) {
                const relationship = group.connections;
                relationship.type = LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION;

                const args = _.union([relationship, blockOneSorter, verb.terms[0], noun.terms[0]]);

                const variations = this._variate(...(args as [any]));
                list = list.union(Immutable.Set(variations));
            }
        }
        return list;
    }

    initNtoVBlockDependOnSyntax(verb: any, noun: any) {
        let list: Immutable.Set<any> = Immutable.Set();
        if (verb.prepositions.length === 0) {
            return list;
        }

        if (!verb.verbComplement) {
            return list;
        }

        let GROUP: any;
        if (verb.verbComplement.name == LANGUAGE.EN.VERB_PHRASES[0].name) {
            GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA;
        }
        if (verb.verbComplement.name == LANGUAGE.EN.VERB_PHRASES[1].name) {
            GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VB;
        }
        if (verb.verbComplement.name == LANGUAGE.EN.VERB_PHRASES[2].name) {
            GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VC;
        }
        if (GROUP) {
            const relationship = GROUP[verb.phrase.name];
            relationship.type = LANGUAGE.RELATIONSHIP_TYPE.SYNTAX;
            const args = _.union([relationship, verb.terms[0], noun.terms[0]], verb.prepositions);
            list = list.union(Immutable.Set(this._variateOnGroup(...(args as [any]))));
        }
        return list;
    }

    /**
     *
     * @param primaryObject
     * @param secondaryObject
     * @param swap
     * @returns {*}
     */
    initNtoNBlockDependOnClassification(primaryObject: any, secondaryObject: any, swap: any) {
        let list: Immutable.Set<any> = Immutable.Set();
        if (!secondaryObject.classifications || secondaryObject.classifications.length === 0) {
            return list;
        }
        const classifications = _.filter(secondaryObject.classifications, (c: any) => {
            return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
        });

        let classification: any, group: any;
        for (let i = 0; i < classifications.length; i++) {
            classification = classifications[i];
            group = utilsService.findNounToNounGroupForClass(classification);
            group = LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[group - 1];
            if (group) {
                group.type = LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION;
                group.swap = swap;
                const args = _.union(
                    [group, this._defaultSorter, primaryObject.terms[0], secondaryObject.terms[0]],
                    primaryObject.prepositions,
                );
                const variations = this._variate(...(args as [any]));
                list = list.union(Immutable.Set(variations));
            }
        }

        return list;
    }

    /**
     *
     * @param primaryObject
     * @param secondaryObject
     * @param swap
     * @returns {*}
     */
    initNtoNBlockDependOnSyntax(primaryObject: any, secondaryObject: any, swap: any) {
        let list: Immutable.Set<any> = Immutable.Set();
        if (primaryObject.prepositions.length === 0) {
            return list;
        }

        const relationship = utilsService.findNounToNounConnectionsForSyntax(primaryObject.phrase);
        if (relationship) {
            relationship.type = LANGUAGE.RELATIONSHIP_TYPE.SYNTAX;
            relationship.swap = swap;
            const args = _.union([relationship, primaryObject.terms[0], secondaryObject.terms[0]], primaryObject.prepositions);
            list = list.union(Immutable.Set(this._variateOnGroup(...(args as [any]))));
        }
        return list;
    }

    /**
     *
     * @param object
     * @param subject
     * @returns {*}
     */
    initRelationshipsDependOnClassification(object: any, subject: any) {
        const group: any = [];
        let list: Immutable.Set<any> = Immutable.Set();
        group.push({
            a05: LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].a05,
            text: LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text,
            sorter: (term1: any, term2: any) => {
                return [term1, term2];
            },
        });
        group.push({
            a05: LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].a05,
            text: LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text,
            sorter: (term1: any, term2: any) => {
                return [term2, term1];
            },
            swap: true,
        });

        let objectClassifications: any, subjectClassifications: any;
        if (object.classifications) {
            objectClassifications = _.filter(object.classifications, (c: any) => {
                return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
            });
        }
        if (subject.classifications) {
            subjectClassifications = _.filter(subject.classifications, (c: any) => {
                return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
            });
        }

        const objectSpecialClassName = this._isSpecialClass(objectClassifications);
        const subjectSpecialClassName = this._isSpecialClass(subjectClassifications);

        if (objectSpecialClassName) {
            this._groupingDependOnClassification(
                group,
                objectSpecialClassName,
                LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1],
            );
        }
        if (subjectSpecialClassName) {
            this._groupingDependOnClassification(
                group,
                subjectSpecialClassName,
                LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1],
                true,
            );
        }
        if (group.length > 0) {
            group.type = LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION_ONLY;
            const args = _.union([group, null], [{ name: object.name }, { name: subject.name }]);
            list = list.union(Immutable.Set(this._variate(...(args as [any]))));
        }
        return list;
    }

    initBlocks(object: any, subject: any) {
        let list: Immutable.Set<any> = Immutable.Set();

        if (object.isNoun() && subject.isNoun()) {
            const nncList = this.initNtoNBlockDependOnClassification(object, subject, false);
            const nncListR = this.initNtoNBlockDependOnClassification(subject, object, true);
            const nnsList = this.initNtoNBlockDependOnSyntax(object, subject, false);
            const nnsListR = this.initNtoNBlockDependOnSyntax(subject, object, true);
            list = list.union(nncList);
            list = list.union(nncListR);
            list = list.union(nnsList);
            list = list.union(nnsListR);
        }

        let noun: any = null;
        if ((object.isNoun() && subject.isAdjective()) || (object.isAdjective() && subject.isNoun())) {
            const adjective = object.isAdjective() ? object : subject;
            noun = subject.isNoun() ? subject : object;

            const nasList = this.initNtoNBlockDependOnSyntax(adjective, noun, true);
            const nacList = this.initNtoABlockDependOnClassification(adjective, noun);

            list = list.union(nasList);
            list = list.union(nacList);
        }

        if ((object.isNoun() && subject.isVerb()) || (object.isVerb() && subject.isNoun())) {
            const verb = object.isVerb() ? object : subject;
            noun = subject.isNoun() ? subject : object;

            const nvcList = this.initNtoVBlockDependOnClassification(verb, noun);
            const nvsList = this.initNtoVBlockDependOnSyntax(verb, noun);

            list = list.union(nvcList);
            list = list.union(nvsList);
        }

        if ((object.isNoun() && subject.isNoun()) || object.terms.length == 0 || subject.terms.length == 0) {
            const nndcList = this.initRelationshipsDependOnClassification(object, subject);

            list = list.union(nndcList);
        }

        return list;
    }

    _isSpecialClass(classifications: any) {
        if (!classifications) {
            return null;
        }
        const clazz = _.find(classifications, (classification: any) => {
            const rootParent = utilsService.findParentInClassificationTree(classification),
                rootParentName = rootParent ? rootParent.name : '';
            return rootParentName === 'identifier' || rootParentName === 'name';
        });

        return clazz ? clazz.parent.name : null;
    }

    _groupingDependOnClassification(group: any, classification: any, referVariant: any, reversed?: any) {
        referVariant.sorter = referVariant.getSorter(reversed);
        const proposal = LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3][classification];
        group.push({
            text: proposal.text,
            a05: proposal.a05,
            sorter: proposal.getSorter(reversed),
            swap: reversed ? !proposal.swap : proposal.swap,
        });
        group.push({
            text: referVariant.text,
            sorter: referVariant.sorter,
            a05: referVariant.a05,
            swap: reversed,
        });
    }

    _variateOnGroup(group: any, ...rest: any[]) {
        const args = _.union([group, undefined], rest) as [any, ...any[]];
        return this._variate(...args);
    }

    _variate(group: any, defaultSorter?: any, ...argzz: any[]) {
        const content: any[] = [];
        _.forEach(group, (element: any) => {
            const text = element.text;
            const textArgs = this._preprocessArgzz(argzz, element);
            const a05 = element.a05;
            let sorter = element.sorter;
            let prepositions = element.prepositions;
            const swap = element.swap || group.swap;
            const names = _.pluck(textArgs, 'name');

            if (!utilsService.isFunction(sorter)) {
                sorter = defaultSorter;
            }

            if (!utilsService.isFunction(sorter)) {
                throw 'No sorter presented, I do not know how to present classifications!';
            }

            if (utilsService.isFunction(prepositions)) {
                prepositions = prepositions(...names);
            }

            content.push({
                text: vsprintf(text, sorter(...names)),
                a05: a05,
                type: group.type,
                swap: swap,
                prepositions: prepositions,
            });
        });

        return content;
    }

    _preprocessArgzz(argzz: any, element: any) {
        const arr: any[] = [];
        for (let index = 0; index < argzz.length; index++) {
            let arg = argzz[index];
            if (arg.isVerb && arg.isVerb()) {
                arg = {
                    name: arg.verbGrammar[element.verbForm],
                };
            }
            arr.push(arg);
        }
        return arr;
    }

    _defaultSorter(term1: any, term2: any) {
        return [term1, term2];
    }
}

export const relationshipService = new RelationshipService();
