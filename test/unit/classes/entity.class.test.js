(function() {
    'use strict';

    /**
     *   Seems like testing elements that contains d3 is apinfull. 
     *   Leave it for now.
     *
     */
    describe('Entity Class test', function() {
        var sut;
        var LANGUAGE;
        var Entity;
        var Classification;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_Entity_, _LANGUAGE_, _Classification_) {
                Entity = _Entity_;
                LANGUAGE = _LANGUAGE_;
                sut = new Entity();
                Classification = _Classification_;
            });
        });

        it('Entity should return right flag depending on its type', function() {

            sut.terms = [{
                    type: LANGUAGE.WORD_TYPE.NOUN
                }
            ];

            expect(sut.isNoun()).toBeTruthy();
            expect(sut.isAdjective()).toBeFalsy();
            expect(sut.isVerb()).toBeFalsy();

            sut.terms[0].type = LANGUAGE.WORD_TYPE.ADJECTIVE;

            expect(sut.isNoun()).toBeFalsy();
            expect(sut.isAdjective()).toBeTruthy();
            expect(sut.isVerb()).toBeFalsy();

            sut.terms[0].type = LANGUAGE.WORD_TYPE.VERB;

            expect(sut.isNoun()).toBeFalsy();
            expect(sut.isAdjective()).toBeFalsy();
            expect(sut.isVerb()).toBeTruthy();

            sut.terms = [];

            expect(sut.isNoun()).toBeFalsy();
            expect(sut.isAdjective()).toBeFalsy();
            expect(sut.isVerb()).toBeFalsy();

        });        

        it('Entity should show if it has sql or not', function() {
            expect(sut.hasSql()).toBeFalsy();

            sut.sql = null;
            expect(sut.hasSql()).toBeFalsy();

            sut.sql = 'some sql';
            expect(sut.hasSql()).toBeTruthy();
        });        

        it('Disjoints should be added to both entities', function() {
            var subject = new Entity('subject');
            var object = new Entity('object');

            object.addDisjoint(subject);

            expect(object.disjoints.length).toEqual(1);
            expect(subject.disjoints.length).toEqual(1);

            expect(object.disjoints[0].name).toEqual(subject.name);
            expect(subject.disjoints[0].name).toEqual(object.name);
        });        

        it('Disjoints should be added both entities', function() {
            var subject = new Entity('subject');
            var object = new Entity('object');

            object.addDisjoint(subject);

            expect(object.disjoints.length).toEqual(1);
            expect(subject.disjoints.length).toEqual(1);

            object.removeDisjoint(subject);

            expect(object.disjoints.length).toEqual(0);
            expect(subject.disjoints.length).toEqual(0);           
        });           

        it('Should be impossible to add the same classification to te entity', function() {
            var classificationEntity = new Entity('classificationEntity');
            var classification = new Classification(classificationEntity, {}, 'subclass');
            var entity = new Entity('object');

            expect(entity.addClassification(classification)).toBeTruthy();
            expect(entity.addClassification(classification)).toBeFalsy();
       
        });         

        it('Should be possible to fetch subclass and instance classifications only', function() {
            var parent1 = {};
            var parent2 = {};
            var parent3 = {};

            var classificationEntity = new Entity('entity');
            var classification = new Classification(classificationEntity, parent1, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var classification = new Classification(classificationEntity, parent1, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);
            var classification = new Classification(classificationEntity, parent2, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var classification = new Classification(classificationEntity, parent2, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);
            var classification = new Classification(classificationEntity, parent3, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var subclasses = classificationEntity.getSubclassClassifications();

            expect(subclasses.length).toEqual(3);

            expect(subclasses[0].parent).toEqual(parent1);
            expect(subclasses[1].parent).toEqual(parent2);
            expect(subclasses[2].parent).toEqual(parent3);

            var instances = classificationEntity.getInstanceClassifications();

            expect(instances.length).toEqual(2);

            expect(instances[0].parent).toEqual(parent1);
            expect(instances[1].parent).toEqual(parent2);
       
        });        

        it('Entity can return all paretn classifications', function() {
            var parent = {};
            var parentEntity1 = new Entity('parentEntity1');
            var parentEntity2 = new Entity('parentEntity2');
            var parentEntity3 = new Entity('parentEntity3');

            var parentClassification1 = new Classification(parentEntity1, parent, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var parentClassification2 = new Classification(parentEntity2, parent, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var parentClassification3 = new Classification(parentEntity3, parent, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var entity = new Entity('object');


            var classificationSubclass1 = new Classification(entity, parentClassification1, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var classificationInstance1 = new Classification(entity, parentClassification1, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);

            var classificationSubclass2 = new Classification(entity, parentClassification2, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var classificationInstance2 = new Classification(entity, parentClassification2, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);
 
            var classificationSubclass3 = new Classification(entity, parentClassification3, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);


            var res = entity.getParentClassifications();
            expect(res.toWhichIsSubclass.length).toEqual(3);
            expect(res.toWhichIsInstance.length).toEqual(2);
            expect(res.all.length).toEqual(5);
       
        });        
    });
})();