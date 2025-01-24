(function() {
    'use strict';

    describe('entitySyntax test', function() {
        var $compile,
            $rootScope,
            $nounScope,
            $adjScope,
            $verbScope;
        var sutNoun;
        var sutVerb;
        var sutAdj;
        var directive;
        var entityNoun;
        var entityAdj;
        var entityVerb;

        var LANGUAGE;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$compile_, _$rootScope_, _LANGUAGE_, Entity) {
                $compile = _$compile_;
                $rootScope = _$rootScope_;
                $nounScope = $rootScope.$new();
                $adjScope = $rootScope.$new();
                $verbScope = $rootScope.$new();

                LANGUAGE = _LANGUAGE_;

                entityNoun = new Entity('entityNoun');
                entityVerb = new Entity();
                entityAdj = new Entity();

                entityNoun.terms = [{
                    type: LANGUAGE.WORD_TYPE.NOUN
                }];
                entityVerb.terms = [{
                    type: LANGUAGE.WORD_TYPE.VERB
                }];
                entityAdj.terms = [{
                    type: LANGUAGE.WORD_TYPE.ADJECTIVE
                }];


                $nounScope.entity = entityNoun;
                $verbScope.entity = entityVerb;
                $adjScope.entity = entityAdj;
                sutNoun = $compile(' <entity-syntax entity="entity" />')($nounScope);
                sutVerb = $compile(' <entity-syntax entity="entity" />')($verbScope);
                sutAdj = $compile(' <entity-syntax entity="entity" />')($adjScope);
                $rootScope.$digest();
            });
        });

        // TODO fix test
        xit('entitySyntax initSyntaxPhrases for 2 complemental forms', function() {

            sutNoun.isolateScope().selections = [{
                name: 'a'
            }, {
                name: 'b'
            }];

            var list = [{
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].name,
                text: 'a something b something'
            }, {
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].name,
                text: 'a / b something'
            }];

            sutNoun.isolateScope().selectedVerbPhrase = {
                name: 'who'
            };
            sutNoun.isolateScope().initSyntaxPhrases();
            expect(sutNoun.isolateScope().syntaxPhrases).toEqual(list);

            list = [{
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].name,
                text: 'a / b something'
            }];
            sutNoun.isolateScope().selectedVerbPhrase = {
                name: 'whowhat'
            };
            sutNoun.isolateScope().initSyntaxPhrases();
            expect(sutNoun.isolateScope().syntaxPhrases).toEqual(list);

            sutNoun.isolateScope().selectedVerbPhrase = {
                name: 'whowhatwhom'
            };
            sutNoun.isolateScope().initSyntaxPhrases();
            expect(sutNoun.isolateScope().syntaxPhrases).toEqual(list);

            sutNoun.isolateScope().selectedVerbPhrase = {
                name: 'whowhomwhom'
            };
            sutNoun.isolateScope().initSyntaxPhrases();
            expect(sutNoun.isolateScope().syntaxPhrases).toEqual(list);
        });

        //todo fix
        xit('entitySyntax if only one syntax element selected, it is added on add button click', function() {

            var selection = {name: 'selection'};
            sutNoun.isolateScope().selections.push(selection);
            sutNoun.isolateScope().onAddPhrase();

            expect(sutNoun.isolateScope().entity.phrase).toEqual({name: 'a', text: 'selection something'});
            expect(sutNoun.isolateScope().entity.prepositions).toEqual(sutNoun.isolateScope().selections);

        });

        //todo fix
        xit('entitySyntax initSyntaxPhrases for 3 complemental forms', function() {
            sutNoun.isolateScope().entity.terms.push({
                type: LANGUAGE.WORD_TYPE.ADJECTIVE
            });

            sutNoun.isolateScope().selections = [{
                name: 'a'
            }, {
                name: 'b'
            }, {
                name: 'c'
            }];

            var list = [{
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name,
                text: 'a / b something c something'
            }, {
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].name,
                text: 'a / c something b something'
            }, {
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].name,
                text: 'c / b something a something'
            }];

            sutNoun.isolateScope().initSyntaxPhrases();

            expect(sutNoun.isolateScope().syntaxPhrases).toEqual(list);
        });

        //todo fix
        xit('entitySyntax initSyntaxPhrases for 3 complemental forms', function() {
            sutNoun.isolateScope().entity.terms.push({
                type: LANGUAGE.WORD_TYPE.NOUN
            });

            sutNoun.isolateScope().selections = [{
                name: 'a'
            }, {
                name: 'b'
            }, {
                name: 'c'
            }, {
                name: 'd'
            }];

            var list = [{
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].name,
                text: 'a / b something c / d something'
            }, {
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].name,
                text: 'a / c something b / d something'
            }, {
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].name,
                text: 'a / d something b / c something'
            }];

            sutNoun.isolateScope().initSyntaxPhrases();

            expect(sutNoun.isolateScope().syntaxPhrases).toEqual(list);
        });

        it('entitySyntax if no name presented on entity initList does nothing', function() {

            entityNoun.name = undefined;

            sutNoun.isolateScope().list = [];
            sutNoun.isolateScope().initList();

            expect(sutNoun.isolateScope().list.length).toEqual(0);
        });
        it('entitySyntax list for phrases for nouns and adjectives must be show if entity is noun or adjective', function() {
            expect(sutNoun.isolateScope().isPhrasesListForNounAndAdjShow()).toBeTruthy();


            sutNoun.isolateScope().entity.phrase = 'hello';

            expect(sutNoun.isolateScope().isPhrasesListForNounAndAdjShow()).toBeFalsy();

        });


        //todo fix
        xit('entitySyntax verbPhrases should be initialised if entity is a verb', function() {

            sutVerb.isolateScope().entity.name = 'some name';
            sutVerb.isolateScope().entity.terms[0].name = 'work';


            var VERB_PHRASES = [{
                name: 'who',
                text: 'Who works',
                alternatives : 4,
                code: [ 'ni', 'npz', 'npp' ]
            }, {
                name: 'whowhat',
                text: 'Who works what',
                alternatives : 2,
                code: [ 'na', 'nap' ]
            }, {
                name: 'whowhatwhom',
                text: 'Who works what to whom / who works whom what',
                alternatives : 2,
                code: [ 'nda', 'ndap' ]
            }, {
                name: 'whowhomwhom',
                text: 'Who works whom whom / who works what what',
                alternatives : 0,
                code: [ 'naa' ]
            } ];

            sutVerb.isolateScope().initList();

            expect(sutVerb.isolateScope().list.length).toEqual(LANGUAGE.EN.PREPOSITIONS.length);
            expect(sutVerb.isolateScope().verbPhrases).toEqual(VERB_PHRASES);
        });

        xit('entitySyntax shows prepositions for adjectives', function() {
            expect(sutAdj.isolateScope().list).toEqual(LANGUAGE.EN.PREPOSITIONS);
        });
        it('entitySyntax verb phrases should be shown if a verb form choosen', function() {
            expect(sutVerb.isolateScope().isPhrasesListForVerbShown()).toBeFalsy();

            sutVerb.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[0]);
            sutNoun.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[0]);

           
            expect(sutVerb.isolateScope().isPhrasesListForVerbShown()).toBeTruthy();
            expect(sutNoun.isolateScope().isPhrasesListForVerbShown()).toBeFalsy();

            sutVerb.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[1]);
            sutNoun.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[1]);


            expect(sutVerb.isolateScope().isPhrasesListForVerbShown()).toBeTruthy();
            expect(sutNoun.isolateScope().isPhrasesListForVerbShown()).toBeFalsy();

            sutVerb.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[2]);
            sutNoun.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[2]);

            expect(sutVerb.isolateScope().isPhrasesListForVerbShown()).toBeTruthy();
            expect(sutNoun.isolateScope().isPhrasesListForVerbShown()).toBeFalsy();

            sutVerb.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[3]);
            sutNoun.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[3]);
            expect(sutVerb.isolateScope().isPhrasesListForVerbShown()).toBeFalsy();
            expect(sutNoun.isolateScope().isPhrasesListForVerbShown()).toBeFalsy();

        });        
        it('entitySyntax verb phrases should be shown no phrases were added', function() {
            expect(sutVerb.isolateScope().isPhrasesListForVerbShown()).toBeFalsy();

            sutVerb.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[0]);
            sutNoun.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[0]);

           
            expect(sutVerb.isolateScope().isPhrasesListForVerbShown()).toBeTruthy();

            entityVerb.phrase = 'phrase';

            expect(sutVerb.isolateScope().isPhrasesListForVerbShown()).toBeFalsy();

            

        });
        it('entitySyntax on verb phrase selected alternatives changes', function() {

            sutVerb.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[0]);
            expect(sutVerb.isolateScope().alternatives).toEqual(LANGUAGE.EN.VERB_PHRASES[0].alternatives);

            sutVerb.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[1]);
            expect(sutVerb.isolateScope().alternatives).toEqual(LANGUAGE.EN.VERB_PHRASES[1].alternatives);

            sutVerb.isolateScope().onVerbPhraseSelected(LANGUAGE.EN.VERB_PHRASES[2]);
            expect(sutVerb.isolateScope().alternatives).toEqual(LANGUAGE.EN.VERB_PHRASES[2].alternatives);


        });
        xit('entitySyntax shows prepositions for verb', function() {
            expect(sutVerb.isolateScope().list).toEqual(LANGUAGE.EN.VERB_ALT_PHRASES);
        });    

        it('entitySyntax if no name presented on entity initList does nothing', function() {

            entityNoun.name = undefined;

            sutNoun.isolateScope().list = [];
            sutNoun.isolateScope().initList();

            expect(sutNoun.isolateScope().list.length).toEqual(0);
        });        
        it('entitySyntax list for phrases for nouns and adjectives must be show if entity is noun or adjective', function() {
            expect(sutNoun.isolateScope().isPhrasesListForNounAndAdjShow()).toBeTruthy();


            sutNoun.isolateScope().entity.phrase = 'hello';

            expect(sutNoun.isolateScope().isPhrasesListForNounAndAdjShow()).toBeFalsy();

        });        

        it('entitySyntax if  name presented on noun entity initList initialize list ', function() {

            sutNoun.isolateScope().entity.terms[0].name = 'noun';

            sutNoun.isolateScope().initList();

            var aboutText = vsprintf(LANGUAGE.EN.PREPOSITIONS[0].text, ['noun']);

            expect(sutNoun.isolateScope().list[0].name).toEqual(LANGUAGE.EN.PREPOSITIONS[0].name);
            expect(sutNoun.isolateScope().list[0].text).toEqual(aboutText);

        });

        xit('entitySyntax shows prepositions for adjectives', function() {
            expect(sutAdj.isolateScope().list).toEqual(LANGUAGE.EN.PREPOSITIONS);
        });
        xit('entitySyntax shows prepositions for verb', function() {
            expect(sutVerb.isolateScope().list).toEqual(LANGUAGE.EN.VERB_ALT_PHRASES);
        });
        xit('entitySyntax adds and removes element to the selections list for nouns', function() {
            var element = 'element';
            sutNoun.isolateScope().onElementClicked(element);
            expect(sutNoun.isolateScope().selections[0]).toEqual(element);
            sutNoun.isolateScope().onElementClicked(element);
            expect(sutNoun.isolateScope().selections.length).toEqual(0);

        });
        xit('entitySyntax adds and removes element to the selections list for adjectives', function() {
            var element = 'element';
            sutAdj.isolateScope().onElementClicked(element);
            expect(sutAdj.isolateScope().selections[0]).toEqual(element);
            sutAdj.isolateScope().onElementClicked(element);
            expect(sutAdj.isolateScope().selections.length).toEqual(0);
        });
        xit('entitySyntax adds and removes element to the selections list for verbs', function() {
            var element = LANGUAGE.EN.VERB_ALT_PHRASES[0];
            sutVerb.isolateScope().onElementClicked(element);
            expect(sutVerb.isolateScope().selections[0]).toEqual(element);
            sutVerb.isolateScope().onElementClicked(element);
            expect(sutVerb.isolateScope().selections.length).toEqual(0);
        });

        xit('entitySyntax should define if verb element is is selected', function() {
            var element = LANGUAGE.EN.VERB_ALT_PHRASES[0];
            sutVerb.isolateScope().onElementClicked(element);
            expect(sutVerb.isolateScope().isSelected(element)).toBeTruthy()
            sutVerb.isolateScope().onElementClicked(element);
            expect(sutVerb.isolateScope().isSelected(element)).toBeFalsy()
            expect(sutVerb.isolateScope().isSelected(LANGUAGE.EN.VERB_ALT_PHRASES[1])).toBeFalsy()
        });

        it('entitySyntax on element selected from list element added to selected list', function() {
            entityNoun.name = 'noun';

            sutNoun.isolateScope().initList();

            var element = sutNoun.isolateScope().list[0];
            var element2 = sutNoun.isolateScope().list[1];

            sutNoun.isolateScope().onElementSelected(element);

            expect(sutNoun.isolateScope().selections[0]).toEqual(element);

            sutNoun.isolateScope().onElementSelected(element2);
            expect(sutNoun.isolateScope().selections[1]).toEqual(element2);



        });
        it('entitySyntax on selecting element twice element should be removed from selected list', function() {
            entityNoun.name = 'noun';

            sutNoun.isolateScope().initList();

            var element = sutNoun.isolateScope().list[0];

            sutNoun.isolateScope().onElementSelected(element);
            sutNoun.isolateScope().onElementSelected(element);

            expect(sutNoun.isolateScope().selections.length).toEqual(0);

        });

        it('entitySyntax phrase combinations should be hidden if an phrase saved to entity', function() {

            sutNoun.isolateScope().entity.phrase = 'test';
            sutNoun.isolateScope().selections.push({});
            sutNoun.isolateScope().selections.push({});

            expect(sutNoun.isolateScope().isPhraseCombinationsShown()).toBeFalsy();

        });
        it('entitySyntax verb combinations should be hidden if its not a verb', function() {

            expect(sutNoun.isolateScope().isVerbPhrasesShown()).toBeFalsy();
            expect(sutVerb.isolateScope().isVerbPhrasesShown()).toBeTruthy();

        });
        it('entitySyntax phrase combinations shown only if 2 or more syntax elements are selected', function() {

            sutNoun.isolateScope().selections.push({});
            expect(sutNoun.isolateScope().isPhraseCombinationsShown()).toBeFalsy();

            sutNoun.isolateScope().selections.push({});
            expect(sutNoun.isolateScope().isPhraseCombinationsShown()).toBeTruthy();
        });

        it('entitySyntax isPhraseSelected', function() {
            entityNoun.name = 'noun';
            sutNoun.isolateScope().initList();

            var selection = sutNoun.isolateScope().list[0];

            expect(sutNoun.isolateScope().isPhraseSelected(selection)).toBeFalsy();
            sutNoun.isolateScope().selectedPhrase = selection;
            expect(sutNoun.isolateScope().isPhraseSelected(selection)).toBeTruthy();            

        });
        //todo fix
        xit('entitySyntax should reset phrase selection on syntax chosen', function() {

            entityNoun.name = 'noun';
            sutNoun.isolateScope().initList();

            var element1 = sutNoun.isolateScope().list[0];



            var selection = sutNoun.isolateScope().list[0];
            sutNoun.isolateScope().selectedPhrase = selection;

            sutNoun.isolateScope().onElementSelected(element1);

            expect(sutNoun.isolateScope().selectedPhrase).toBeUndefined();
        });
        //todo fix
        xit('entitySyntax onAddPhrase add phrase to entity', function() {
            var phrase = 'hello';
            var selections = ['1', '2'];

            sutNoun.isolateScope().selectedPhrase = phrase;
            sutNoun.isolateScope().selections = selections;
            sutNoun.isolateScope().onAddPhrase();

            expect(sutNoun.isolateScope().entity.phrase).toEqual(phrase);
            expect(sutNoun.isolateScope().entity.prepositions).toEqual(selections);

        });        

        it('entitySyntax onAddPhrase add verb complement if the entity is a verb', function() {
            var phrase = 'hello';

            sutVerb.isolateScope().selectedVerbPhrase = phrase;
            sutVerb.isolateScope().onAddPhrase();

            expect(sutVerb.isolateScope().entity.verbComplement).toEqual(phrase);            

            sutNoun.isolateScope().selectedVerbPhrase = phrase;
            sutNoun.isolateScope().onAddPhrase();

            expect(sutNoun.isolateScope().entity.verbComplement).toEqual(undefined);            

            sutAdj.isolateScope().selectedVerbPhrase = phrase;
            sutAdj.isolateScope().onAddPhrase();

            expect(sutAdj.isolateScope().entity.verbComplement).toEqual(undefined);

        });
        it('entitySyntax must set a phrase selected', function() {
            var phrase = 'phrase';
            sutNoun.isolateScope().onPhraseSelected(phrase);
            expect(sutNoun.isolateScope().selectedPhrase).toEqual(phrase);
        });        

        it('entitySyntax must remove phrase in entity on onRemoveSyntaxPressed  pressed', function() {
            sutNoun.isolateScope().entity.phrase = 'phrase';
            sutNoun.isolateScope().selections = 'selections';
            sutNoun.isolateScope().list = 'list';
            sutNoun.isolateScope().selectedPhrase = 'selectedPhrase';
            sutNoun.isolateScope().syntaxPhrases = 'syntaxPhrases';

            sutNoun.isolateScope().onRemoveSyntaxPressed();

            expect(sutNoun.isolateScope().entity.phrase).toBeUndefined();
            expect(sutNoun.isolateScope().selectedPhrase).toEqual('selectedPhrase');
            expect(sutNoun.isolateScope().selections).toEqual('selections');
            expect(sutNoun.isolateScope().list).toEqual('list');
            expect(sutNoun.isolateScope().syntaxPhrases).toEqual('syntaxPhrases');
        });
        it('entitySyntax add phrase button disabled if nothing selected ', function() {

            expect(sutNoun.isolateScope().isAddPhraseButtonDisabled()).toBeTruthy();

            sutNoun.isolateScope().selections = ['a'];

            expect(sutNoun.isolateScope().isAddPhraseButtonDisabled()).toBeFalsy();

            sutNoun.isolateScope().selections = ['a', 'b'];

            expect(sutNoun.isolateScope().isAddPhraseButtonDisabled()).toBeTruthy();            
            sutNoun.isolateScope().selectedPhrase = 'selected';

            expect(sutNoun.isolateScope().isAddPhraseButtonDisabled()).toBeFalsy();

        });        
        it('isVerbPhrasesShown should be false if selection was added ', function() {
         
            expect(sutVerb.isolateScope().isVerbPhrasesShown()).toBeTruthy();

            sutVerb.isolateScope().selectedPhrase = 'selected';
            expect(sutVerb.isolateScope().isVerbPhrasesShown()).toBeTruthy();
            entityVerb.phrase = 'phrase';
            expect(sutVerb.isolateScope().isVerbPhrasesShown()).toBeFalsy();


        });        

        it('isSelectionMade should be false only if no selection was made ', function() {
            sutVerb.isolateScope().selectedPhrase = undefined;
            expect(sutVerb.isolateScope().isSelectionMade()).toBeFalsy();

            sutVerb.isolateScope().selectedPhrase = 'selected';
            expect(sutVerb.isolateScope().isSelectionMade()).toBeTruthy();


        });
        it('entitySyntax not more then 4 syntax elements could be selected', function() {
            entityNoun.name = 'noun';

            sutNoun.isolateScope().initList();

            var element1 = sutNoun.isolateScope().list[0];
            var element2 = sutNoun.isolateScope().list[1];
            var element3 = sutNoun.isolateScope().list[2];
            var element4 = sutNoun.isolateScope().list[3];
            var element5 = sutNoun.isolateScope().list[4];
            var element6 = sutNoun.isolateScope().list[5];

            sutNoun.isolateScope().onElementSelected(element1);
            sutNoun.isolateScope().onElementSelected(element2);
            sutNoun.isolateScope().onElementSelected(element3);
            sutNoun.isolateScope().onElementSelected(element4);
            sutNoun.isolateScope().onElementSelected(element5);
            sutNoun.isolateScope().onElementSelected(element6);

            expect(sutNoun.isolateScope().selections.length).toEqual(4);

            expect(sutNoun.isolateScope().selections[0]).toEqual(element1);
            expect(sutNoun.isolateScope().selections[1]).toEqual(element2);
            expect(sutNoun.isolateScope().selections[2]).toEqual(element3);
            expect(sutNoun.isolateScope().selections[3]).toEqual(element4);


        });
    });
})();