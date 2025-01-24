(function () {
    'use strict';


    angular.module('customizerApp')
        .factory('RelationshipService', RelationshipService);

    function RelationshipService(LANGUAGE, UtilsService) {

        RelationshipService = function () {
        };

        RelationshipService.prototype = {

            initNtoABlockDependOnClassification: function(adjective, noun) {
                var list = Immutable.Set();

                var classifications = _.filter(noun.classifications, function (c) {
                    return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
                });

                function blockOneSorter(term1, term2) {
                    return [term1, term2];
                }

                var classification, group;
                for (var i = 0; i < classifications.length; i++) {
                    classification = classifications[i];
                    group = UtilsService.findNounToAdjectiveGroupForClass(classification);

                    if (group !== 2) {
                        group = LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[(group - 1 - 1 * (group > 1))];

                        if (group) {
                            group.type = LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION;
                            var args = _.union([group, blockOneSorter, adjective.terms[0], noun.terms[0]]);
                            var variations = this._variate.apply(this, args);
                            list = list.union(Immutable.Set(variations));
                        }
                    }
                }
                return list;
            },

            initNtoVBlockDependOnClassification: function(verb, noun) {
                var list = Immutable.Set();

                if (!verb.verbComplement) {
                    return list;
                }

                var classifications = _.filter(noun.classifications, function (c) {
                    return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
                });

                var GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1;

                if (angular.equals(verb.verbComplement.name, LANGUAGE.EN.VERB_PHRASES[1].name)) {
                    GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2;
                }
                if (angular.equals(verb.verbComplement.name, LANGUAGE.EN.VERB_PHRASES[2].name)) {
                    GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3;
                }
                if (angular.equals(verb.verbComplement.name, LANGUAGE.EN.VERB_PHRASES[3].name)) {
                    GROUP = LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4;
                }

                function blockOneSorter(term1, term2) {
                    return [term1, term2];
                }

                var classification, group;
                for (var i = 0; i < classifications.length; i++) {
                    classification = classifications[i];
                    group = UtilsService.findNounToVerbGroupForClass(classification);

                    group = GROUP[(group - 1)];

                    if (group) {

                        var relationship = group.connections;
                        relationship.type = LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION;

                        var args = _.union([relationship, blockOneSorter, verb.terms[0], noun.terms[0]]);

                        var variations = this._variate.apply(this, args);
                        list = list.union(Immutable.Set(variations));
                    }
                }
                return list;
            },


            initNtoVBlockDependOnSyntax: function(verb, noun) {
                var list = Immutable.Set();
                if (verb.prepositions.length === 0) {
                    return list;
                }

                if (!verb.verbComplement) {
                    return list;
                }

                var GROUP;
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
                    var relationship = GROUP[verb.phrase.name];
                    relationship.type = LANGUAGE.RELATIONSHIP_TYPE.SYNTAX;
                    var args = _.union([relationship, verb.terms[0], noun.terms[0]], verb.prepositions);
                    list = list.union(Immutable.Set(this._variateOnGroup.apply(this, args)));
                }
                return list;
            },

            /**
             *
             * @param primaryObject
             * @param secondaryObject
             * @param swap
             * @returns {*}
             */
            initNtoNBlockDependOnClassification: function (primaryObject, secondaryObject, swap) {
                var list = Immutable.Set();
                if (!secondaryObject.classifications || secondaryObject.classifications.length === 0) {
                    return list;
                }
                var classifications = _.filter(secondaryObject.classifications, function (c) {
                    return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
                });

                var classification, group;
                for (var i = 0; i < classifications.length; i++) {
                    classification = classifications[i];
                    group = UtilsService.findNounToNounGroupForClass(classification);
                    group = LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[(group - 1)];
                    if (group) {
                        group.type = LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION;
                        group.swap = swap;
                        var args = _.union([group, this._defaultSorter, primaryObject.terms[0], secondaryObject.terms[0]], primaryObject.prepositions);
                        var variations = this._variate.apply(this, args);
                        list = list.union(Immutable.Set(variations));
                    }
                }

                return list;
            },

            /**
             *
             * @param primaryObject
             * @param secondaryObject
             * @param swap
             * @returns {*}
             */
            initNtoNBlockDependOnSyntax: function (primaryObject, secondaryObject, swap) {
                var list = Immutable.Set();
                if (primaryObject.prepositions.length === 0) {
                    return list;
                }

                var relationship = UtilsService.findNounToNounConnectionsForSyntax(primaryObject.phrase);
                if (relationship) {
                    relationship.type = LANGUAGE.RELATIONSHIP_TYPE.SYNTAX;
                    relationship.swap = swap;
                    var args = _.union([relationship, primaryObject.terms[0], secondaryObject.terms[0]], primaryObject.prepositions);
                    list = list.union(Immutable.Set(this._variateOnGroup.apply(this, args)));
                }
                return list;
            },

            /**
             *
             * @param object
             * @param subject
             * @returns {*}
             */
            initRelationshipsDependOnClassification: function (object, subject) {
                var group = [];
                var list = Immutable.Set();
                group.push({
                    a05: LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].a05,
                    text: LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text,
                    sorter: function (term1, term2) {
                        return [term1, term2];
                    }
                });
                group.push({
                    a05: LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].a05,
                    text: LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text,
                    sorter: function (term1, term2) {
                        return [term2, term1];
                    },
                    swap: true
                });

                if (object.classifications) {
                    var objectClassifications = _.filter(object.classifications, function (c) {
                        return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
                    });
                }
                if (subject.classifications) {
                    var subjectClassifications = _.filter(subject.classifications, function (c) {
                        return c.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
                    });
                }

                var objectSpecialClassName = this._isSpecialClass(objectClassifications);
                var subjectSpecialClassName = this._isSpecialClass(subjectClassifications);

                if (objectSpecialClassName) {
                    this._groupingDependOnClassification(group, objectSpecialClassName, LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1]);
                }
                if (subjectSpecialClassName) {
                    this._groupingDependOnClassification(group, subjectSpecialClassName, LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1], true);
                }
                if (group.length > 0) {
                    group.type = LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION_ONLY;
                    var args = _.union([group, null], [{name: object.name}, {name: subject.name}]);
                    list = list.union(Immutable.Set(this._variate.apply(this, args)));
                }
                return list;
            },

            initBlocks: function(object, subject) {
                var list = Immutable.Set();

                if (object.isNoun() && subject.isNoun()) {
                    var nncList = this.initNtoNBlockDependOnClassification(object, subject, false);
                    var nncListR = this.initNtoNBlockDependOnClassification(subject, object, true);
                    var nnsList = this.initNtoNBlockDependOnSyntax(object, subject, false);
                    var nnsListR = this.initNtoNBlockDependOnSyntax(subject, object, true);
                    list = list.union(nncList);
                    list = list.union(nncListR);
                    list = list.union(nnsList);
                    list = list.union(nnsListR);
                }

                var noun = null;
                if ((object.isNoun() && subject.isAdjective()) || (object.isAdjective() && subject.isNoun())) {
                    var adjective = object.isAdjective() ? object : subject;
                    noun = subject.isNoun() ? subject : object;

                    var nasList = this.initNtoNBlockDependOnSyntax(adjective, noun, true);
                    var nacList = this.initNtoABlockDependOnClassification(adjective, noun);

                    list = list.union(nasList);
                    list = list.union(nacList);
                }

                if ((object.isNoun() && subject.isVerb()) || (object.isVerb() && subject.isNoun())) {
                    var verb = object.isVerb() ? object : subject;
                    noun = subject.isNoun() ? subject : object;

                    var nvcList = this.initNtoVBlockDependOnClassification(verb, noun);
                    var nvsList = this.initNtoVBlockDependOnSyntax(verb, noun);

                    list = list.union(nvcList);
                    list = list.union(nvsList);
                }

                if (object.isNoun() && subject.isNoun() || object.terms.length == 0 || subject.terms.length == 0) {
                    var nndcList = this.initRelationshipsDependOnClassification(object, subject);

                    list = list.union(nndcList);
                }

                return list;
            },

            _isSpecialClass: function (classifications) {
                if (!classifications) {
                    return null;
                }
                var clazz = _.find(classifications, function (classification) {
                    var rootParent = UtilsService.findParentInClassificationTree(classification),
                        rootParentName = rootParent ? rootParent.name : '';
                    return rootParentName === 'identifier' || rootParentName === 'name';
                });

                return clazz ? clazz.parent.name : null;
            },

            _groupingDependOnClassification: function (group, classification, referVariant, reversed) {
                referVariant.sorter = referVariant.getSorter(reversed);
                var proposal = LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3][classification];
                group.push({
                    text: proposal.text,
                    a05: proposal.a05,
                    sorter: proposal.getSorter(reversed),
                    swap: reversed ? !proposal.swap : proposal.swap
                });
                group.push({
                    text: referVariant.text,
                    sorter: referVariant.sorter,
                    a05: referVariant.a05,
                    swap: reversed
                })
            },

            _variateOnGroup: function (group) {
                var argzz = _.union([group, undefined], Array.prototype.slice.call(arguments, 1));
                return this._variate.apply(this, argzz);

            },


            _variate: function (group, defaultSorter) {
                var content = [];
                var _this = this;
                var argzz = Array.prototype.slice.call(arguments, 2);
                angular.forEach(group, function (element) {

                    var text = element.text;
                    var textArgs = _this._preprocessArgzz(argzz, element);
                    var a05 = element.a05;
                    var sorter = element.sorter;
                    var prepositions = element.prepositions;
                    var swap = element.swap || group.swap;
                    var names = _.pluck(textArgs, 'name');

                    if (!UtilsService.isFunction(sorter)) {
                        sorter = defaultSorter;
                    }

                    if (!UtilsService.isFunction(sorter)) {
                        throw 'No sorter presented, I do not know how to present classifications!';
                    }

                    if (UtilsService.isFunction(prepositions)) {
                        prepositions = prepositions.apply(this, names);
                    }

                    var text = vsprintf(text, sorter.apply(this, names));
                    content.push({text: text, a05: a05, type: group.type, swap: swap, prepositions: prepositions});

                });


                return content;
            },

            _preprocessArgzz: function (argzz, element) {
                var arr = [];
                for (var index = 0; index < argzz.length; index++) {
                    var arg = argzz[index];
                    if (arg.isVerb && arg.isVerb()) {
                        arg = {
                            name: arg.verbGrammar[element.verbForm]
                        }
                    }
                    arr.push(arg)
                }
                return arr;
            },

            _defaultSorter: function (term1, term2) {
                return [term1, term2];
            }

        };
        return new RelationshipService();
    }

})();

