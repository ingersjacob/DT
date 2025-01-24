(function() {
    'use strict';

    describe('ObjectUtilsService test', function() {
        var VALUE = 'value';
        var LANGUAGE;
        var Entity;
        var Classification;

        var ObjectUtilsService;

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_ObjectUtilsService_, _LANGUAGE_, _Entity_, _Classification_) {
                ObjectUtilsService = _ObjectUtilsService_;
                LANGUAGE = _LANGUAGE_;
                Entity = _Entity_;
                Classification = _Classification_;
            });
        });

        it('ObjectUtilsService should be able to set and get nonenumerable fields', function() {

            var obj = { someValue : 'some'};
            var newValue = 'newvalue';
            var hiddenField = 'hiddenField';

            var value = ObjectUtilsService.getHiddenObjectProperty(obj, hiddenField, VALUE);

            expect(value).toEqual(VALUE);

            expect(obj.hiddenField).toEqual(VALUE);
            expect(Object.keys(obj).indexOf(hiddenField)).toEqual(-1);

            var oldvalue = ObjectUtilsService.setHiddenObjectProperty(obj, hiddenField, newValue);
            value = ObjectUtilsService.getHiddenObjectProperty(obj, hiddenField, null);

            expect(value).toEqual(newValue);
            expect(oldvalue).toEqual(VALUE);
        });        

        it('ObjectUtilsService should copy classification tree inclusive entities', function() {
            var entity = new Entity('entity');
            var classification = new Classification(entity, LANGUAGE.EN.CLASSES[0]);

            LANGUAGE.EN.CLASSES[0].children = [];

            LANGUAGE.EN.CLASSES[0].children.push(classification);

            var copy = ObjectUtilsService.cloneClassificationsTree(LANGUAGE.EN.CLASSES);

            expect(copy[0].children[0].getEntity()).toEqual(entity);
            expect(copy[0].children[0].getEntity()).toBeDefined();

            

        });


    });
})();
