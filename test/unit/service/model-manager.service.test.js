(function() {
    'use strict';

    describe('UtilsService test', function() {
        var sut;
        var table;
        var CONSTANTS;

        var columns;

        var DBTableModelDrawableEntity;
        var Table;
        var Entity;

        var table1;
        var table2;
        var table3;
        var table4;
        var table5;

        var entity0;
        var entity1;
        var entity2;
        var entity3;

        var dbModel;
        var languageModel;
        var relationships;

        var Classification;
        var LANGUAGE;



        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_ModelManager_, _CONSTANTS_, _DBTableModelDrawableEntity_, _Table_, _Entity_, _Classification_, _LANGUAGE_) {
                Entity = _Entity_;
                DBTableModelDrawableEntity = _DBTableModelDrawableEntity_;
                Table = _Table_;
                sut = _ModelManager_;
                CONSTANTS = _ModelManager_;
                Classification = _Classification_;
                LANGUAGE = _LANGUAGE_;




                table1 = { entity: new Table('table1'), deactivate: function() {} };
                table2 = { entity: new Table('table2'), deactivate: function() {} };
                table3 = { entity: new Table('table3'), deactivate: function() {} };
                table4 = { entity: new Table('table4'), deactivate: function() {} };
                table5 = { entity: new Table('table5'), deactivate: function() {} };

                entity0 = { entity: new Entity('e0') };
                entity1 = { entity: new Entity('e1') };
                entity2 = { entity: new Entity('e2') };
                entity3 = { entity: new Entity('e3') };

                dbModel = [table1, table2, table3, table4, table5];
                languageModel = [entity0, entity1, entity2, entity3];

                var selections = [{name: 'firstSelection'}, {name: 'secondSelection'}]
                sut.addRelationship(entity1.entity, entity3.entity, selections);
                sut.addRelationship(entity0.entity, entity1.entity, selections);
                sut.addRelationship(entity3.entity, entity2.entity, selections);

                sut.setDBModel(dbModel);
                sut.setLanguageModel(languageModel);

                window.Fuse = function() {
                    var ret = {
                        search: function() {
                            return dbModel;
                        }
                    };

                    return ret;
                };

            });
        });

        it('ModelManager must find a wrapper object for a table', function() {

            expect(sut.findDBTableEntityByTable(table3.entity)).toEqual(table3);
        });

        it('ModelManager must be able to search for a language by name', function() {

            expect(sut.findLanguageEntityByName(entity1.entity.name)).toEqual(entity1);
        });

        it('ModelManager must remove define classes form parent and child entities', function() {
            var entity1 = { entity: new Entity('parent') };
            var entity2 = { entity: new Entity('child 1') };
            var entity3 = { entity: new Entity('child 2') };
            var entity4 = { entity: new Entity('child 2.1') };

            var parentClassification = new Classification(entity1.entity, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var classificationSubclass1 = new Classification(entity2.entity, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var classificationSubclass2 = new Classification(entity3.entity, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var classificationSubclass3 = new Classification(entity4.entity, classificationSubclass2, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            parentClassification.children.push(classificationSubclass1);
            parentClassification.children.push(classificationSubclass2);
            classificationSubclass2.children.push(classificationSubclass3);

            var class1 = _.find(entity4.entity.classifications, function(classification) {
                return classification.parent === classificationSubclass2;
            });
            var class2 = _.find(entity1.entity.classifications[0].children, function(classification) {
                return classification === classificationSubclass2;
            });

            expect(class1).toBeDefined();
            expect(class2).toBeDefined();

            sut.removeDefineClasses(entity3);

            class1 = _.find(entity4.entity.classifications, function(classification) {
                return classification.parent === classificationSubclass2;
            });
            class2 = _.find(entity1.entity.classifications[0].children, function(classification) {
                return classification === classificationSubclass2;
            });

            expect(class1).toBeUndefined();
            expect(class2).toBeUndefined();

        });

        it('ModelManager must find and remove connected entities', function() {

            expect(sut.findRelationshipsForEntity(entity1.entity).length).toEqual(2);
            expect(sut.findRelationshipsForEntity(entity2.entity).length).toEqual(1);


            sut.removeRelationshipsForEntity(entity1.entity);
            expect(sut.getRelationships().length).toEqual(1);
            expect(sut.getRelationships()[0].objectEntity).toEqual(entity3.entity);


        });

        it('ModelManager should update connection', function () {
            sut.updateRelationship(entity1.entity, entity3.entity, [{ name: "firstSelection" }])
            expect(sut.findRelationshipsForEntity(entity1.entity)[0].selections).toEqual([{name: "firstSelection"}])
        });

    });
})();