(function () {
    'use strict';

    describe('Group one depend on classification test', function () {

        var Entity, Term, Classification, LANGUAGE;
        var DefineEntityDependencyEvent;
        var $rootScope, $scope, $log, $controller, $uibModalInstance;

        var sutGroupOne;

        beforeEach(function () {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function (_$rootScope_, _$controller_, _DefineEntityDependencyEvent_,
                             _Entity_, _Term_, _LANGUAGE_, _Classification_, _$log_) {
                Entity = _Entity_;
                Term = _Term_;
                Classification = _Classification_;
                DefineEntityDependencyEvent = _DefineEntityDependencyEvent_;
                LANGUAGE = _LANGUAGE_;

                $rootScope = _$rootScope_;
                $scope = _$rootScope_.$new();
                $log = _$log_;
                $controller = _$controller_;

                $uibModalInstance = {
                    close: function () {
                    }
                };
            });
        });

        it('DefineEntityDependencyController create group 1 category 1 noun1 + noun2', function () {
            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun1', 'subject.noun2', LANGUAGE.EN.CLASSES[0].children[0]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][4].text, ['object.noun1', 'subject.noun2'])});

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][4].text, ['subject.noun2', 'object.noun1'])});

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        xit('DefineEntityDependencyController create group 1 category 1 noun2 + noun1', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun2', 'subject.noun1', LANGUAGE.EN.CLASSES[0].children[0]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][4].text, ['object.noun2', 'subject.noun1'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 noun1 + noun2', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun1', 'subject.noun2', LANGUAGE.EN.CLASSES[0].children[1]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[1][0].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[1][0].text, ['subject.noun2', 'object.noun1'])});

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        xit('DefineEntityDependencyController create group 1 category 2 noun2 + noun1', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun2', 'subject.noun1', LANGUAGE.EN.CLASSES[0].children[1]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[1][0].text, ['object.noun2', 'subject.noun1'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 noun1 + noun2', function () {

            var variations = [];


            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun1', 'subject.noun2', LANGUAGE.EN.CLASSES[0].children[6]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][0].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][1].text, ['object.noun1', 'subject.noun2'])});

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][0].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][1].text, ['subject.noun2', 'object.noun1'])});

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        xit('DefineEntityDependencyController create group 1 category 3 noun2 + noun1', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun2', 'subject.noun1', LANGUAGE.EN.CLASSES[0].children[6]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][0].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][1].text, ['object.noun2', 'subject.noun1'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 noun1 + noun2', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun1', 'subject.noun2', LANGUAGE.EN.CLASSES[0].children[10]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][0].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][1].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][2].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][3].text, ['object.noun1', 'subject.noun2'])});

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][0].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][1].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][2].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][3].text, ['subject.noun2', 'object.noun1'])});

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        xit('DefineEntityDependencyController create group 1 category 4 noun2 + noun1', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun2', 'subject.noun1', LANGUAGE.EN.CLASSES[0].children[10]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][0].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][1].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][2].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[3][3].text, ['object.noun2', 'subject.noun1'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 5 noun1 + noun2', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun1', 'subject.noun2', LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][0].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][1].text, ['object.noun1', 'subject.noun2'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][2].text, ['object.noun1', 'subject.noun2'])});

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][0].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][1].text, ['subject.noun2', 'object.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][2].text, ['subject.noun2', 'object.noun1'])});

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        xit('DefineEntityDependencyController create group 1 category 5 noun2 + noun1', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoNEntityDependencyEvent('object.noun2', 'subject.noun1', LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][0].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][1].text, ['object.noun2', 'subject.noun1'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[4][2].text, ['object.noun2', 'subject.noun1'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 1 noun + adjective', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoAEntityDependencyEvent('object.noun', 'subject.adjective', LANGUAGE.EN.CLASSES[0].children[0]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, ['subject.adjective', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, ['subject.adjective', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, ['subject.adjective', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, ['subject.adjective', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 1 adjective + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initAtoNEntityDependencyEvent('object.adjective', 'subject.noun', LANGUAGE.EN.CLASSES[0].children[0]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, ['object.adjective', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, ['object.adjective', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, ['object.adjective', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, ['object.adjective', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 noun + adjective', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoAEntityDependencyEvent('object.noun', 'subject.adjective', LANGUAGE.EN.CLASSES[0].children[1]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 adjective + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initAtoNEntityDependencyEvent('object.adjective', 'subject.noun', LANGUAGE.EN.CLASSES[0].children[1]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            containsVariations(sutGroupOne.list.toArray(), variations);
        });


        it('DefineEntityDependencyController create group 1 category 3 noun + adjective', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoAEntityDependencyEvent('object.noun', 'subject.adjective', LANGUAGE.EN.CLASSES[0].children[10]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][0].text, ['subject.adjective', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][1].text, ['subject.adjective', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][2].text, ['subject.adjective', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 adjective + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initAtoNEntityDependencyEvent('object.adjective', 'subject.noun', LANGUAGE.EN.CLASSES[0].children[10]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][0].text, ['object.adjective', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][1].text, ['object.adjective', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][2].text, ['object.adjective', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 noun + adjective', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoAEntityDependencyEvent('object.noun', 'subject.adjective', LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[2][0].text, ['subject.adjective', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 adjective + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initAtoNEntityDependencyEvent('object.adjective', 'subject.noun', LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[2][0].text, ['object.adjective', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        function initNtoNEntityDependencyEvent(objectName, subjectName, classification) {
            var object = new Entity('object');
            var subject = new Entity('subject');

            new Classification(object, classification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(subject, classification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            object.terms.push(new Term(objectName, LANGUAGE.WORD_TYPE.NOUN));
            //object.classifications.push(defaultClassification);
            subject.terms.push(new Term(subjectName, LANGUAGE.WORD_TYPE.NOUN));
            //subject.classifications.push(classification);
            return new DefineEntityDependencyEvent(object, subject);
        }

        function initNtoAEntityDependencyEvent(objectName, subjectName, classification) {
            var object = new Entity('object');
            var subject = new Entity('subject');

            new Classification(object, classification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(subject, classification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            object.terms.push(new Term(objectName, LANGUAGE.WORD_TYPE.NOUN));
            //object.classifications.push(classification);
            subject.terms.push(new Term(subjectName, LANGUAGE.WORD_TYPE.ADJECTIVE));
            return new DefineEntityDependencyEvent(object, subject);
        }

        function initAtoNEntityDependencyEvent(objectName, subjectName, classification) {
            var object = new Entity('object');
            var subject = new Entity('subject');

            new Classification(object, classification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            new Classification(subject, classification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            object.terms.push(new Term(objectName, LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term(subjectName, LANGUAGE.WORD_TYPE.NOUN));
            //subject.classifications.push(classification);
            return new DefineEntityDependencyEvent(object, subject);
        }

        it('DefineEntityDependencyController create group 1 category 1 "who" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.EN.VERB_PHRASES[0]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[1].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[2].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[5].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[6].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 1 "who" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.EN.VERB_PHRASES[0], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[1].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[2].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[5].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[6].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 1 "whowhat" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.EN.VERB_PHRASES[1]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[2].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[5].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[6].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[7].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 1 "whowhat" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.EN.VERB_PHRASES[1], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[2].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[5].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[6].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[7].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });
        it('DefineEntityDependencyController create group 1 category 1 "whowhatwhom" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.EN.VERB_PHRASES[2]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[2].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[5].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[6].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[7].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[8].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 1 "whowhomwhom" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.EN.VERB_PHRASES[2], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[2].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[5].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[6].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[7].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[8].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 1 "whowhomwhom" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.EN.VERB_PHRASES[3]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[2].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[5].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[6].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[7].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[8].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 1 "whowhomwhom" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[0], LANGUAGE.EN.VERB_PHRASES[3], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[2].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[5].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[6].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[7].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[8].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 "who" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[1], LANGUAGE.EN.VERB_PHRASES[0]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[1].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[2].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 "who" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[1], LANGUAGE.EN.VERB_PHRASES[0], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[1].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[2].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 "whowhat" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[1], LANGUAGE.EN.VERB_PHRASES[1]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[2].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[3].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 "whowhat" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[1], LANGUAGE.EN.VERB_PHRASES[1], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[2].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[3].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });
        it('DefineEntityDependencyController create group 1 category 2 "whowhatwhom" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[1], LANGUAGE.EN.VERB_PHRASES[2]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[2].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[4].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 "whowhomwhom" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[1], LANGUAGE.EN.VERB_PHRASES[2], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[2].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[4].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 "whowhomwhom" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[1], LANGUAGE.EN.VERB_PHRASES[3]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[2].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[4].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 2 "whowhomwhom" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[1], LANGUAGE.EN.VERB_PHRASES[3], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[2].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[4].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 "who" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[10], LANGUAGE.EN.VERB_PHRASES[0]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[1].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[2].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[5].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 "who" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[10], LANGUAGE.EN.VERB_PHRASES[0], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[1].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[2].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[5].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 "whowhat" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[10], LANGUAGE.EN.VERB_PHRASES[1]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[2].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[5].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[6].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 "whowhat" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[10], LANGUAGE.EN.VERB_PHRASES[1], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[2].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[5].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[6].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });
        it('DefineEntityDependencyController create group 1 category 3 "whowhatwhom" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[10], LANGUAGE.EN.VERB_PHRASES[2]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[2].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[5].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[6].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[7].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 "whowhomwhom" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[10], LANGUAGE.EN.VERB_PHRASES[2], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[2].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[5].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[6].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[7].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 "whowhomwhom" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[10], LANGUAGE.EN.VERB_PHRASES[3]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[2].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[5].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[6].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[7].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 "whowhomwhom" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[10], LANGUAGE.EN.VERB_PHRASES[3], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[2].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[5].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[6].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[7].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 "who" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3], LANGUAGE.EN.VERB_PHRASES[0]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[1].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[2].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[3].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 3 "who" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3], LANGUAGE.EN.VERB_PHRASES[0], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[1].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[2].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[3].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 "whowhat" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3], LANGUAGE.EN.VERB_PHRASES[1]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[2].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[4].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 "whowhat" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3], LANGUAGE.EN.VERB_PHRASES[1], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[2].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[4].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });
        it('DefineEntityDependencyController create group 1 category 4 "whowhatwhom" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3], LANGUAGE.EN.VERB_PHRASES[2]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[2].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[5].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 "whowhomwhom" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3], LANGUAGE.EN.VERB_PHRASES[2], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[2].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[5].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 "whowhomwhom" noun + verb', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3], LANGUAGE.EN.VERB_PHRASES[3]);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[0].text, ['subject.verbs', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[1].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[2].text, ['subject.verbed', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[3].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[4].text, ['subject.verb', 'object.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[5].text, ['subject.verbed', 'object.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 1 category 4 "whowhomwhom" verb + noun', function () {

            var variations = [];

            var defineEntityDependencyEventGroupOne = initNtoVEntityDependencyEvent(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3], LANGUAGE.EN.VERB_PHRASES[3], true);

            sutGroupOne = createSutGroupOne(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[0].text, ['object.verbs', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[1].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[2].text, ['object.verbed', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[3].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[4].text, ['object.verb', 'subject.noun'])});
            variations.push({text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[5].text, ['object.verbed', 'subject.noun'])});

            containsVariations(sutGroupOne.list.toArray(), variations);
        });

        function createNounEntity(objectName, termName, classification) {
            var entity = new Entity(objectName);
            new Classification(entity, classification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            entity.terms.push(new Term(termName, LANGUAGE.WORD_TYPE.NOUN));
            return entity;
        }

        function createVerbEntity(objectName, termName, classification, complement) {
            var entity = new Entity(objectName);
            new Classification(entity, classification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var term = new Term(termName, LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar(termName, termName + 's', termName + 'ed', termName + 'ed', termName + 'ing');
            entity.terms.push(term);
            entity.verbComplement = complement;
            return entity;
        }

        function initNtoVEntityDependencyEvent(classification, complement, verbFirst) {
            var object;
            var subject;
            if (!verbFirst) {
                object = createNounEntity('object', 'object.noun', classification);
                subject = createVerbEntity('subject', 'subject.verb', classification, complement);
            } else {
                object = createVerbEntity('object', 'object.verb', classification, complement);
                subject = createNounEntity('subject', 'subject.noun', classification);
            }
            return new DefineEntityDependencyEvent(object, subject);
        }

        function createSutGroupOne(defineEntityDependencyEvent) {
            return $controller('DefineEntityDependencyController', {
                $rootScope: $rootScope,
                $scope: $scope,
                $uibModalInstance: $uibModalInstance,
                defineEntityDependencyEvent: defineEntityDependencyEvent
            });
        }

        function containsVariations(variations, elements) {
            console.log('Got variations: ');
            expect(variations.length).toEqual(elements.length);

            _.forEach(variations, function (variation) {
                console.log(variation.text);
            });

            _.forEach(elements, function (element) {
                var found = variationPresented(variations, element);

                if (!found) {
                    console.log('NOTEXPECTED: ' + element.text + ' not found');
                }

                expect(found).toEqual(element.text);
            });
        }

        function variationPresented(variations, element) {
            var res = _.find(variations, function(variation) {
                return variation.text === element.text;
            });

            return res ? res.text : null;
        }

    });


})();