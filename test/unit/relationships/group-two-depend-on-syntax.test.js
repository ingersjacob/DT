(function () {
    'use strict';

    describe('Group two depend on syntax test', function () {

        var Entity, Term, Classification, LANGUAGE;
        var DefineEntityDependencyEvent;
        var $rootScope, $scope, $log, $controller, $uibModalInstance;

        var sutGroup;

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

        function createSut(defineEntityDependencyEvent) {

            return $controller('DefineEntityDependencyController', {
                $rootScope: $rootScope,
                $scope: $scope,
                $uibModalInstance: $uibModalInstance,
                defineEntityDependencyEvent: defineEntityDependencyEvent
            });
        }

        it('DefineEntityDependencyController creates right variations for block 2 noun + noun', function() {

            var variations = [];

            var object = new Entity('object');
            var subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[0].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});
            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});
            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[4].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[4].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});
            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[5].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[5].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});
            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[2].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});
            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[7].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[7].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});
            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[8].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[8].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object', 'subject'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject', 'object'])});
            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController creates right variations for block 2 noun + adjective', function() {

            var variations = [];

            var object = new Entity('object');
            var subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[0].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[4].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[4].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[5].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[5].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[2].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[7].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[7].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[8].connections[0].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[8].connections[1].text, ['object.term1', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController creates right variations for block 2 noun + verb who', function() {

            var variations = [];

            var object = new Entity('object');
            var subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a + b'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a + b'][1].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / b'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / b + c'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / b + c'][1].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / c + b'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / c + b'][1].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['c / b + a'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['c / b + a'][1].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / b + c / d'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / b + c / d'][1].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[2].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / c + b / d'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / c + b / d'][1].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[0];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / d + b / c'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[3].name, 'subject.term']) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA['a / d + b / c'][1].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[1].name, LANGUAGE.EN.PREPOSITIONS[2].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController creates right variations for block 2 noun + verb whowhat', function() {

            var variations = [];

            var object = new Entity('object');
            var subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[1];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VB['a'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[1];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VB['a / b'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController creates right variations for block 2 noun + verb whowhatwhom', function() {

            var variations = [];

            var object = new Entity('object');
            var subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[2];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VC['a'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);

            variations = [];

            object = new Entity('object');
            subject = new Entity('subject');

            object.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1];
            object.verbComplement = LANGUAGE.EN.VERB_PHRASES[2];
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            object.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

            var term = new Term('object.term', LANGUAGE.WORD_TYPE.VERB);
            term.setVerbGrammar('object.term', 'object.terms', 'object.termed', 'object.termed', 'object.terming');
            object.terms.push(term);
            subject.terms.push(new Term('subject.term', LANGUAGE.WORD_TYPE.NOUN));

            sutGroup = createSut(new DefineEntityDependencyEvent(object, subject));

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VC['a / b'][0].text, ['object.term', LANGUAGE.EN.PREPOSITIONS[0].name, LANGUAGE.EN.PREPOSITIONS[1].name, 'subject.term']) });

            containsVariations(sutGroup.list.toArray(), variations);
        });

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

    })
})();