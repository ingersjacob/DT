(function() {
    'use strict';

    /**
     *   Seems like testing elements that contains d3 is apinfull. 
     *   Leave it for now.
     *
     */
    describe('Term Class test', function() {
        var LANGUAGE;
        var Term;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_Term_, _LANGUAGE_) {
                LANGUAGE = _LANGUAGE_;
                Term = _Term_;
            });
        });

        it('Only right types are acceptable for a term', function() {

            var term = new Term('', LANGUAGE.WORD_TYPE.VERB);
            expect(term.type).toEqual(LANGUAGE.WORD_TYPE.VERB);
            term = new Term('', LANGUAGE.WORD_TYPE.NOUN);
            expect(term.type).toEqual(LANGUAGE.WORD_TYPE.NOUN);            
            term = new Term('', LANGUAGE.WORD_TYPE.ADJECTIVE);
            expect(term.type).toEqual(LANGUAGE.WORD_TYPE.ADJECTIVE);            
            term = new Term('', LANGUAGE.WORD_TYPE.PROPER_NAME);
            expect(term.type).toEqual(LANGUAGE.WORD_TYPE.PROPER_NAME);

            expect(function() {
                new Term('', null);
            }).toThrow();            

            expect(function() {
                new Term('', undefined);
            }).toThrow();            

            expect(function() {
                new Term('', 'undefined');
            }).toThrow();            
            expect(function() {
                new Term('', NaN);
            }).toThrow();




        });




    });
})();