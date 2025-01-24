(function() {
    'use strict';

    describe('ApplicationService test', function() {
        var sut;
        var CONSTANTS;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_ApplicationService_, _CONSTANTS_) {
                CONSTANTS = _CONSTANTS_;
                sut = _ApplicationService_;
            });
        });

        it('ApplicationService must set modes', function() {

            sut.setPanMode();

            expect(sut.isPanMode()).toEqual(true);

            sut.resetMode();

            expect(sut.isModelingMode()).toEqual(true);



        });
    });
})();
