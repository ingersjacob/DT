(function() {
    'use strict';

    /**
     *   Seems like testing elements that contains d3 is apinfull. 
     *   Leave it for now.
     *
     */
    describe('Term Class test', function() {
        var Set;
        var Term;

        var objectOne;
        var objectTwo;
        var objectEqualsToOne;
        var objectOneEqualsToTwo;


        // Load your module.
        beforeEach(function() {
            module('customizerApp');
            inject(function(_Set_) {
                Set  = _Set_;
            });

            var equals = function(obj) {
                if (typeof(obj) === undefined || obj === null) {
                    return false;
                }

                return this.name === obj.name;
            };

            objectOne = {
                name : 'objectOne',
                equals : equals
            };

            objectTwo = {
                name : 'objectTwo',
                equals : equals
            };            
            objectEqualsToOne = {
                name : 'objectOne',
                equals : equals
            };             
            objectOneEqualsToTwo = {
                name : 'objectOne',
                equals : equals
            }; 
        });

        it('Add function must return true if new object added or false otherwise', function() {
            var sut = new Set();

            expect(sut.add(objectOne)).toBeTruthy();
            expect(sut.add(objectTwo)).toBeTruthy();
            expect(sut.add(objectOne)).toBeFalsy();
            expect(sut.add(objectEqualsToOne)).toBeFalsy();
            expect(sut.add(objectTwo)).toBeFalsy();
            expect(sut.add(objectOneEqualsToTwo)).toBeFalsy();
            expect(sut.add(null)).toBeTruthy();
            expect(sut.add(null)).toBeFalsy();

        });




    });
})();