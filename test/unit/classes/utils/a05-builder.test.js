(function() {
    'use strict';

    describe('A05 Lexer test', function() {

        var sut, sutLanguageModel,
            LANGUAGE,
            Classification, Entity, Term,
            a05Sequence, a05DbModel,
            BASIC_LANGUAGE_MODEL, BASIC_DB_MODEL,
            COMPOUND_TERM_AN, COMPOUND_TERM_ANN, COMPOUND_TERM_NOUN_NOUN, COMPOUND_TERM_NAME_NOUN, COMPOUND_TERM_NOUN_NAME,
            RELATIONSHIP_DEPEND_ON_CLASSIFICATION, REUSE_TERM;

        function extendA05CreateLine(a05) {
            var dateString = moment().format('YYYY-MM-DD');
            var timeString = moment().format('HH.mm');

            var index = a05.indexOf('job_step(1).') + 12;
            var createA05Def = 'create($$,$' + dateString + '$,$' + timeString + '$).\n';
            return a05.slice(0, index + 1) + createA05Def + a05.slice(index + 1);
        }

        function createBasicLanguageModel() {

            var noun = new Entity('nounEntity');
            var verb = new Entity('verbEntity');
            var adj = new Entity('adjEntity');

            var materialThing = new Entity('material_thing');

            var nounTerm = new Term('noun.term1', LANGUAGE.WORD_TYPE.NOUN);
            var verbTerm = new Term('verb.term1', LANGUAGE.WORD_TYPE.VERB);
            var adjTerm = new Term('adj.term1', LANGUAGE.WORD_TYPE.ADJECTIVE);

            var subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            noun.terms.push(nounTerm);
            verb.terms.push(verbTerm);
            adj.terms.push(adjTerm);

            noun.constituents.push(verb.name);
            noun.constituents.push(adj.name);

            var nounClassification = new Classification(noun, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var nounClassificationInstance = new Classification(noun, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);

            var verbClassification = new Classification(verb, nounClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var adjClassification = new Classification(adj, nounClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            verb.addDisjoint(adj);

            noun.sql = 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1';

            noun.unitOfMeasure = {name: 'cubic_centimeter', scaleFactor: '123'};

            nounTerm.setNounGrammar('singular', 'plural', 'he', 'she', 'it');
            verbTerm.setVerbGrammar('todo', 'nowdoes', 'yesterdaydid', 'hasdone', 'isdoing');
            adjTerm.setAdjectiveGrammar('big', 'bigger', 'biggest');

            var nounWrapper = {
                entity: noun
            };
            var verbWrapper = {
                entity: verb
            };
            var adjWrapper = {
                entity: adj
            };

            return [nounWrapper, verbWrapper, adjWrapper];
        };

        function createDBModel(contactsDBEntity, personsDBEntity) {
            var connectionJoin = {
                object: contactsDBEntity,
                subject: personsDBEntity,
                from: {
                    entity: {
                        name: 'CONTACTSID'
                    }
                },
                to: {
                    entity: {
                        name: 'CONTACTSID'
                    }
                },
                link: {},
                isInclusion: true,
                isJoin: true
            }, connectionJoinReverce = {
                object: personsDBEntity,
                subject: contactsDBEntity,
                from: {
                    entity: {
                        name: 'CONTACTSID'
                    }
                },

                to: {
                    entity: {
                        name: 'CONTACTSID'
                    }
                },
                link: {},
                isInclusion: true,
                isJoin: true,
                isReverce: true

            }, connectionInclusion = {
                object: contactsDBEntity,
                subject: personsDBEntity,
                from: {
                    entity: {
                        name: 'IMAGEID'
                    }
                },
                to: {
                    entity: {
                        name: 'PERSONDETAILSID'
                    }
                },
                link: {},
                isInclusion: false,
                isJoin: true
            }, connectionInclusionReverce = {
                object: personsDBEntity,
                subject: contactsDBEntity,
                from: {
                    entity: {
                        name: 'PERSONDETAILSID'
                    }
                },
                to: {
                    entity: {
                        name: 'IMAGEID'
                    }
                },
                link: {},
                isInclusion: false,
                isJoin: true,
                isReverce: true
            };

            contactsDBEntity.connections.push(connectionJoin);
            contactsDBEntity.connections.push(connectionInclusion);

            personsDBEntity.connections.push(connectionJoinReverce);
            personsDBEntity.connections.push(connectionInclusionReverce);

            return [contactsDBEntity, personsDBEntity];
        };


        var EntitiesModel, A05Builder;

        beforeAll(function () {
          fixture.setBase('test/fixtures');
          a05Sequence = fixture.load('a05-sequence.json');
          a05DbModel = fixture.load('a05-db-model.json');
        });

        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_A05Builder_, _$log_, _CONSTANTS_, _LANGUAGE_, _Entity_, _Term_, _Classification_, _EntitiesModel_) {
                A05Builder = _A05Builder_;
                Term = _Term_;
                Classification = _Classification_;
                Entity = _Entity_;
                LANGUAGE = _LANGUAGE_;
                EntitiesModel = _EntitiesModel_;

                var dbModel = createDBModel(a05DbModel.contactsDBEntity, a05DbModel.personsDBEntity);
                var languageModel = createBasicLanguageModel();

                BASIC_LANGUAGE_MODEL = a05Sequence.BASIC_LANGUAGE_MODEL;
                BASIC_DB_MODEL = a05Sequence.BASIC_DB_MODEL;
                COMPOUND_TERM_AN = a05Sequence.COMPOUND_TERM_AN;
                COMPOUND_TERM_ANN = a05Sequence.COMPOUND_TERM_ANN;
                COMPOUND_TERM_NOUN_NOUN = a05Sequence.COMPOUND_TERM_NOUN_NOUN;
                COMPOUND_TERM_NAME_NOUN = a05Sequence.COMPOUND_TERM_NAME_NOUN;
                COMPOUND_TERM_NOUN_NAME = a05Sequence.COMPOUND_TERM_NOUN_NAME;
                RELATIONSHIP_DEPEND_ON_CLASSIFICATION = a05Sequence.RELATIONSHIP_DEPEND_ON_CLASSIFICATION;
                REUSE_TERM = a05Sequence.REUSE_TERM;

                var entitiesModel = new EntitiesModel(languageModel, []);
                sut = new A05Builder(dbModel);
                sutLanguageModel = new A05Builder([], entitiesModel);
            });
        });

        xit('A05Builde must build right model on parse called ', function() {
            sut.process();

            expect(sut.result).toEqual(BASIC_DB_MODEL);

        });
        it('A05Builde must build right language model on parse called ', function() {
            sutLanguageModel.process();
            expect(sutLanguageModel.result).toEqual(extendA05CreateLine(BASIC_LANGUAGE_MODEL));

        });

        it('A05Builder must build right language model for compound term adjective + noun', function () {
            var compound = new Entity('compound');

            var materialThing = new Entity('material_thing');

            var subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(compound, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var compoundTerm = new Term('good friend', LANGUAGE.WORD_TYPE.NOUN);
            var adjTerm = new Term('good', LANGUAGE.WORD_TYPE.ADJECTIVE);
            var nounTerm = new Term('friend', LANGUAGE.WORD_TYPE.NOUN);
            adjTerm.setAdjectiveGrammar('good', 'better', 'best');
            nounTerm.setNounGrammar('friend', 'friends', true, true, true);
            compoundTerm.addCompoundTerm(adjTerm);
            compoundTerm.addCompoundTerm(nounTerm);
            compoundTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN);

            compound.terms.push(compoundTerm);

            var nounWrapper = {
                entity: compound
            };

          var compoundLanguageModel = new A05Builder([], new EntitiesModel([nounWrapper], []));
          compoundLanguageModel.process();
          expect(compoundLanguageModel.result).toBeDefined();
          expect(COMPOUND_TERM_AN).toBeDefined();
          expect(compoundLanguageModel.result).toEqual(extendA05CreateLine(COMPOUND_TERM_AN));
        });

        it('A05Builder must build right language model for compound term noun + noun', function () {
            var compound = new Entity('compound');

            var materialThing = new Entity('material_thing');

            var subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(compound, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var compoundTerm = new Term('department manager', LANGUAGE.WORD_TYPE.NOUN);
            var nounTerm1 = new Term('department', LANGUAGE.WORD_TYPE.NOUN);
            var nounTerm2 = new Term('manager', LANGUAGE.WORD_TYPE.NOUN);
            nounTerm1.setNounGrammar('department', 'departments', false, false, true);
            nounTerm2.setNounGrammar('manager', 'managers', true, true, true);
            compoundTerm.addCompoundTerm(nounTerm1);
            compoundTerm.addCompoundTerm(nounTerm2);
            compoundTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN);

            compound.terms.push(compoundTerm);

            var nounWrapper = {
                entity: compound
            };

          var compoundLanguageModel = new A05Builder([], new EntitiesModel([nounWrapper], []));
          compoundLanguageModel.process();
          expect(compoundLanguageModel.result).toBeDefined();
          expect(COMPOUND_TERM_NOUN_NOUN).toBeDefined();
          expect(compoundLanguageModel.result).toEqual(extendA05CreateLine(COMPOUND_TERM_NOUN_NOUN));
        });

        it('A05Builder must build right language model for compound term name + noun', function () {
            var compound = new Entity('compound');

            var materialThing = new Entity('material_thing');

            var subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(compound, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var compoundTerm = new Term('southwest department', LANGUAGE.WORD_TYPE.NOUN);
            var properName = new Term('southwest', LANGUAGE.WORD_TYPE.PROPER_NAME);
            var nounTerm = new Term('department', LANGUAGE.WORD_TYPE.NOUN);
            nounTerm.setNounGrammar('department', 'departments', false, false, true);
            compoundTerm.addCompoundTerm(properName);
            compoundTerm.addCompoundTerm(nounTerm);
            compoundTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.NAME_NOUN);

            compound.terms.push(compoundTerm);

            var nounWrapper = {
                entity: compound
            };

            var compoundLanguageModel = new A05Builder([], new EntitiesModel([nounWrapper], []));
            compoundLanguageModel.process();
            expect(compoundLanguageModel.result).toBeDefined();
            expect(COMPOUND_TERM_NAME_NOUN).toBeDefined();
            expect(compoundLanguageModel.result).toEqual(extendA05CreateLine(COMPOUND_TERM_NAME_NOUN));
        });

        it('A05Builder must build right language model for compound term noun + name', function () {
            var compound = new Entity('compound');

            var materialThing = new Entity('material_thing');

            var subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(compound, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var compoundTerm = new Term('commander johnson', LANGUAGE.WORD_TYPE.NOUN);
            var nounTerm = new Term('commander', LANGUAGE.WORD_TYPE.NOUN);
            var properName = new Term('johnson', LANGUAGE.WORD_TYPE.PROPER_NAME);
            nounTerm.setNounGrammar('commander', 'commanders', true, true, false);
            compoundTerm.addCompoundTerm(nounTerm);
            compoundTerm.addCompoundTerm(properName);
            compoundTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NAME);

            compound.terms.push(compoundTerm);

            var nounWrapper = {
                entity: compound
            };

            var compoundLanguageModel = new A05Builder([], new EntitiesModel([nounWrapper], []));
            compoundLanguageModel.process();
            expect(compoundLanguageModel.result).toBeDefined();
            expect(COMPOUND_TERM_NOUN_NAME).toBeDefined();
            expect(compoundLanguageModel.result).toEqual(extendA05CreateLine(COMPOUND_TERM_NOUN_NAME));
        });

        it('A05Builder must build right language model for compound term adjective + noun + noun', function () {

          var compound = new Entity('compound');

          var materialThing = new Entity('material_thing');

          var subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
          new Classification(compound, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

          var compoundTerm = new Term('active department manager', LANGUAGE.WORD_TYPE.NOUN);
          var adjTerm = new Term('active', LANGUAGE.WORD_TYPE.ADJECTIVE);
          var nounTerm = new Term('department', LANGUAGE.WORD_TYPE.NOUN);
          var nounTerm2 = new Term('manager', LANGUAGE.WORD_TYPE.NOUN);
          adjTerm.setAdjectiveGrammar('active', 'more active', 'most active');
          nounTerm.setNounGrammar('department', 'departments', false, false, true);
          nounTerm2.setNounGrammar('manager', 'managers', true, true, false);
          compoundTerm.addCompoundTerm(adjTerm);
          compoundTerm.addCompoundTerm(nounTerm);
          compoundTerm.addCompoundTerm(nounTerm2);
          compoundTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN);

          compound.terms.push(compoundTerm);

          var nounWrapper = {
            entity: compound
          };

          var compoundLanguageModel = new A05Builder([], new EntitiesModel([nounWrapper], []));
          compoundLanguageModel.process();
          expect(compoundLanguageModel.result).toBeDefined();
          expect(COMPOUND_TERM_ANN).toBeDefined();
          expect(compoundLanguageModel.result).toEqual(extendA05CreateLine(COMPOUND_TERM_ANN));
        });

        it('A05Builder must build rigth language model for relationships', function () {
            var object = new Entity('object');
            var subject = new Entity('subject');
            var term = new Term('noun1', LANGUAGE.WORD_TYPE.NOUN);
            term.setNounGrammar('noun1', 'noun1s', true, true, true);
            object.terms.push(term);
            term = new Term('noun2', LANGUAGE.WORD_TYPE.NOUN);
            term.setNounGrammar('noun2', 'noun2s', true, true, true);
            subject.terms.push(term);
            new Classification(subject, LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var selections = [{text: 'test', a05:'possesses($%s$,$%s$)', type: LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION, prepositions: []}];

            var relationship = {
                objectEntity: object,
                subjectEntity: subject,
                selections: selections
            };

            var objectWrapper = {
                entity: object
            };
            var subjectWrapper = {
                entity: subject
            };

            var relationshipModel = new A05Builder([], new EntitiesModel([objectWrapper, subjectWrapper], [relationship]));
            relationshipModel.process();
            expect(relationshipModel.result).toBeDefined();
            expect(RELATIONSHIP_DEPEND_ON_CLASSIFICATION).toBeDefined();
            expect(relationshipModel.result).toEqual(extendA05CreateLine(RELATIONSHIP_DEPEND_ON_CLASSIFICATION));
        })

        it('A05Builder must build right sort model on parse called', function () {

            var SEQUENCE_LANGUAGE_MODEL =
                'workunit($Customization Tool Work Unit$).\n' +
                'version($1.0$,$English$).\n' +
                'schema($undefined$).\n' +
                'description($e1$,$Entity 1$).\n' +
                'description($e2$,$Entity 2$).\n' +
                'description($e3$,$Entity 3$).\n' +
                'description($e4$,$Entity 4$).\n' +
                'description($e5$,$Entity 5$).\n' +
                'description($e6$,$Entity 6$).\n' +
                'description($e7$,$Entity 7$).\n' +
                'description($e8$,$Entity 8$).\n' +
                'description($e9$,$Entity 9$).\n' +
                'description($e10$,$Entity 10$).\n' +
                'description($e11$,$Entity 11$).\n' +
                'sql($e1$,$SELECT$).\n' +
                'sql($e2$,$SELECT$).\n' +
                'sql($e3$,$SELECT$).\n' +
                'sql($e4$,$SELECT$).\n' +
                'sql($e5$,$SELECT$).\n' +
                'sql($e6$,$SELECT$).\n' +
                'sql($e7$,$SELECT$).\n' +
                'sql($e8$,$SELECT$).\n' +
                'sql($e9$,$SELECT$).\n' +
                'sql($e10$,$SELECT$).\n' +
                'sql($e11$,$SELECT$).\n' +
                'job_step(1).\n' +
                'abstract($$).\n' +
                'dev_level($11.4$).\n';

            var languageModel = [];
            for(var i = 1; i <= 11; i++) {
                var entity = new Entity('Entity ' + i);
                entity.sql = 'SELECT';
                var wrapperEntity = {
                    entity: entity
                };
                languageModel.push(wrapperEntity);
            }

            var entitiesModel = new EntitiesModel(languageModel, []);
            sutLanguageModel = new A05Builder([], entitiesModel);
            sutLanguageModel.process();
            expect(sutLanguageModel.result).toEqual(extendA05CreateLine(SEQUENCE_LANGUAGE_MODEL));
        });


        it('A05Builder reuse terms must build right sort model on parse called', function () {

            var fastDog = new Entity('fastdog');
            var jucke = new Entity('jucke');
            var hund = new Entity('hund');

            var materialThing = new Entity('material_thing');

            var subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(fastDog, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var fastDogTerm = new Term('fast dog', LANGUAGE.WORD_TYPE.NOUN);

            var fastTerm = new Term('fast', LANGUAGE.WORD_TYPE.ADJECTIVE);
            var dogTerm = new Term('dog', LANGUAGE.WORD_TYPE.NOUN);
            fastTerm.setAdjectiveGrammar('fast', 'faster', 'fastest');
            dogTerm.setNounGrammar('dog', 'dogs', false, false, true);
            fastDogTerm.addCompoundTerm(fastTerm);
            fastDogTerm.addCompoundTerm(dogTerm);
            fastDogTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN);

            var quickPudelTerm = new Term('quick pudel', LANGUAGE.WORD_TYPE.NOUN);

            var quickTerm = new Term('quick', LANGUAGE.WORD_TYPE.ADJECTIVE);
            var pudelTerm = new Term('pudel', LANGUAGE.WORD_TYPE.NOUN);
            quickTerm.setAdjectiveGrammar('quick', 'quicker', 'quickest');
            pudelTerm.setNounGrammar('pudel', 'pudels', false, false, true);
            quickPudelTerm.addCompoundTerm(quickTerm);
            quickPudelTerm.addCompoundTerm(pudelTerm);
            quickPudelTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN);

            var dogHouseTerm = new Term('dog house', LANGUAGE.WORD_TYPE.NOUN);

            var dogTerm2 = new Term('dog', LANGUAGE.WORD_TYPE.NOUN);
            var houseTerm = new Term('house', LANGUAGE.WORD_TYPE.NOUN);
            dogTerm2.setNounGrammar('dog', 'dogs', false, false, true);
            houseTerm.setNounGrammar('house', 'houses', false, false, true);
            dogHouseTerm.addCompoundTerm(dogTerm2);
            dogHouseTerm.addCompoundTerm(houseTerm);
            dogHouseTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN);

            fastDog.terms.push(fastDogTerm);
            fastDog.terms.push(quickPudelTerm);
            fastDog.terms.push(dogHouseTerm);


            subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(jucke, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);


            subtypeClassification = new Classification(materialThing, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(hund, subtypeClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var hundTerm = new Term('hund', LANGUAGE.WORD_TYPE.NOUN);
            hundTerm.setNounGrammar('hund', 'hunds', false, false, true);
            var pudelTerm2 = new Term('pudel', LANGUAGE.WORD_TYPE.NOUN);
            pudelTerm2.setNounGrammar('pudel', 'pudels', false, false, true);
            var dogTerm3 = new Term('dog', LANGUAGE.WORD_TYPE.NOUN);
            dogTerm3.setNounGrammar('dog', 'dogs', false, false, true);

            hund.terms.push(hundTerm);
            hund.terms.push(pudelTerm2);
            hund.terms.push(dogTerm3);


            var nounWrapper = {
                entity: fastDog
            };

            var nounWrapper1 = {
                entity: jucke
            };

            var nounWrapper2 = {
                entity: hund
            };

            var compoundLanguageModel = new A05Builder([], new EntitiesModel([nounWrapper2, nounWrapper, nounWrapper1], []));
            compoundLanguageModel.process();
            expect(compoundLanguageModel.result).toBeDefined();
            expect(COMPOUND_TERM_AN).toBeDefined();
            expect(compoundLanguageModel.result).toEqual(extendA05CreateLine(REUSE_TERM));
        })
    });
})();
