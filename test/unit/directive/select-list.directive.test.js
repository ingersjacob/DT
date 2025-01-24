(function() {
    'use strict';

    describe('selectList test', function() {
        var $compile,
            $rootScope;
        var sut, sutRule;
        var directive;
        var element;
        var array;
        var selections;

        var rule;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$compile_, _$rootScope_) {
                $compile = _$compile_;
                $rootScope = _$rootScope_;

                var ruleScope = $rootScope.$new();
                rule = jasmine.createSpy('rule');

                array = ['one', 'two'];
                selections = [];

                $rootScope.array = array;
                $rootScope.selections = selections;                

                ruleScope.array = array;
                ruleScope.selections = selections;
                ruleScope.rule = rule;

                sut = $compile(' <select-list elements="array" selections="selections"/>')($rootScope);
                sutRule = $compile(' <select-list elements="array" selections="selections" rule="rule"/>')(ruleScope);
                $rootScope.$digest();
            });
        });

        it('Elements get to selections array when selected in list', function() {
            sut.isolateScope().onElementClicked(array[0]);

            expect(sut.isolateScope().isActive(array[0])).toBeTruthy();
            expect(sut.isolateScope().isActive(array[1])).toBeFalsy();
            expect(selections.length).toEqual(1);
            expect(selections[0]).toEqual(array[0]);
        });        

        it('Rule will be used instead for default isActive function', function() {
            sutRule.isolateScope().onElementClicked(array[0]);
            sutRule.isolateScope().isActive(array[0]);

            expect(rule).toHaveBeenCalled();

        });        

        it('onRemoveClicked removes elements from elements array by default', function() {
            sut.isolateScope().onRemoveClicked(array[0]);

            expect(array.length).toEqual(1);
            expect(array[0]).toEqual('two');

        });
    });
})();