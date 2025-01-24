(function() {
    'use strict';

    /**
     *   Seems like testing elements that contains d3 is apinfull. 
     *   Leave it for now.
     *
     */
    describe('Classification Class test', function() {
        var DISPLAY_NAME = 'displayName';
        var LANGUAGE;
        var Classification;
        var Entity;

        var ENTITY;
        var CLASSIFICATION_ROOT = undefined;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_Classification_, _LANGUAGE_, _Entity_) {
                LANGUAGE = _LANGUAGE_;
                Classification = _Classification_;
                Entity = _Entity_;

                ENTITY = new Entity('Entity Name')

                CLASSIFICATION_ROOT = LANGUAGE.EN.CLASSES[0].children[0];
            });
        });

        it('Only Classifications with group and name could be created', function() {
            var classification = new Classification(ENTITY, CLASSIFICATION_ROOT);

            expect(function() {
                new Classification(null, null);
            }).toThrow();
            expect(function() {
                new Classification('', undefined);
            }).toThrow();
            expect(function() {
                new Classification('', 1);
            }).toThrow();
            expect(function() {
                new Classification(NaN, CLASSIFICATION_ROOT);
            }).toThrow();
            expect(function() {
                new Classification(undefined, CLASSIFICATION_ROOT);
            }).toThrow();
            expect(function() {
                new Classification(CLASSIFICATION_ROOT, CLASSIFICATION_ROOT);
            }).toThrow();
            expect(function() {
                new Classification(ENTITY, ENTITY);
            }).not.toThrow();
        });

        it('Name and display name shoud have right values ', function() {
            var classification = new Classification(ENTITY, CLASSIFICATION_ROOT);

            expect(classification.getName()).toEqual(ENTITY.name);

            classification = new Classification(ENTITY, CLASSIFICATION_ROOT, '', DISPLAY_NAME);

            expect(classification.getDisplayName()).toEqual(DISPLAY_NAME);
            expect(ENTITY.classifications[1]).toEqual(classification);



        });

        it('Should return true if current entity is a subclass of this classification', function() {

            var entityToLookFor = new Entity('entity');

            var parentEntity = new Entity('parent');
            var parentClassification = new Classification(parentEntity, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            expect(parentClassification.isEntityMySubclass(entityToLookFor)).toBeUndefined();

            var subclassCLassification = new Classification(entityToLookFor, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            parentClassification.children.push(subclassCLassification);
            expect(parentClassification.isEntityMySubclass(entityToLookFor)).toEqual(subclassCLassification);

            var instanceCLassification = new Classification(entityToLookFor, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);

            parentClassification.children.push(instanceCLassification);
            expect(parentClassification.isEntityMyInstance(entityToLookFor)).toEqual(instanceCLassification);

        });

        it('Should return all entities of child classifiations that are specific type except current', function() {

            var parentEntity = new Entity('parent');
            var parentClassification = new Classification(parentEntity, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var childEntity1 = new Entity('childEntity1');
            var childEntity2 = new Entity('childEntity2');
            var childEntity3 = new Entity('childEntity3');
            var childEntity4 = new Entity('childEntity4');

            var childClassification1 = new Classification(childEntity1, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var childClassification2 = new Classification(childEntity2, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var childClassification3 = new Classification(childEntity3, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var childClassification4 = new Classification(childEntity4, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);

            parentClassification.children.push(childClassification1);
            parentClassification.children.push(childClassification2);
            parentClassification.children.push(childClassification3);
            parentClassification.children.push(childClassification4);

            var res = parentClassification.fetchChildEntitiesExcep(childEntity4, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);

            expect(res.length).toEqual(0);

            res = parentClassification.fetchChildEntitiesExcep(childEntity1, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            expect(res.length).toEqual(2);



        });




    });
})();
