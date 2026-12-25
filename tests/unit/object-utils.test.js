    describe('ObjectUtilsService test', function() {
        var VALUE = 'value';
        var LANGUAGE;
        var Entity;
        var Classification;

        var ObjectUtilsService;

        // Load your module.
        beforeEach(function() {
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
    });
