(function () {
    'use strict';

    describe('Group five depend on classification test', function () {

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

        function createSutGroupFive(defineEntityDependencyEvent) {
            return $controller('DefineEntityDependencyController', {
                $rootScope: $rootScope,
                $scope: $scope,
                $uibModalInstance: $uibModalInstance,
                defineEntityDependencyEvent: defineEntityDependencyEvent
            });
        }

        it('DefineEntityDependencyController create group 5 entity classifications not defined', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity classifications any except identifier or name', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            object.classifications.push(LANGUAGE.EN.CLASSES[0].children[0]);
            subject.classifications.push(LANGUAGE.EN.CLASSES[0].children[0]);

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity classifications any except identifier or name', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            object.classifications.push(LANGUAGE.EN.CLASSES[0].children[0]);

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity classifications any except identifier or name', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            subject.classifications.push(LANGUAGE.EN.CLASSES[0].children[0]);

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity identifier + not defined', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            object.classifications.push(new Classification(object, LANGUAGE.EN.CLASSES[0].children[2], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS));

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3]['identifier'].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1].text, ['object.name', 'subject.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity defined + identifier', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            subject.classifications.push(new Classification(subject, LANGUAGE.EN.CLASSES[0].children[2], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS));

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3]['identifier'].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1].text, ['subject.name', 'object.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity identifier + identifier', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            object.classifications.push(new Classification(object, LANGUAGE.EN.CLASSES[0].children[2], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS));
            subject.classifications.push(new Classification(subject, LANGUAGE.EN.CLASSES[0].children[2], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS));

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3]['identifier'].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3]['identifier'].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1].text, ['subject.name', 'object.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity name + not defined', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            object.classifications.push(new Classification(object, LANGUAGE.EN.CLASSES[0].children[5], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS));

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3]['name'].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1].text, ['object.name', 'subject.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity defined + name', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            subject.classifications.push(new Classification(subject, LANGUAGE.EN.CLASSES[0].children[5], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS));

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3]['name'].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1].text, ['subject.name', 'object.name'])});

            containsVariations(sutGroup.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 5 entity name + name', function () {
            var variations = [];
            var object = new Entity('object.name');
            var subject = new Entity('subject.name');

            object.classifications.push(new Classification(object, LANGUAGE.EN.CLASSES[0].children[5], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS));
            subject.classifications.push(new Classification(subject, LANGUAGE.EN.CLASSES[0].children[5], LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS));

            var defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, subject);

            sutGroup = createSutGroupFive(defineEntityDependencyEventGroupOne);

            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[0].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3]['name'].text, ['subject.name', 'object.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[3]['name'].text, ['object.name', 'subject.name'])});
            variations.push({text: vsprintf(LANGUAGE.EN.RELATIONSHIPS_DEPEND_ON_CLASSIFICATION[1].text, ['subject.name', 'object.name'])});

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

                if (found === false) {
                    console.log('NOTEXPECTED: ' + element.text + ' not found');
                }

                expect(found).toBeTruthy();
            });
        }

        function variationPresented(variations, element) {
            var res = _.find(variations, function(variation) {
                return variation.text === element.text;
            });

            return angular.isDefined(res);
        }
    })
})();