(function() {
    'use strict';


    xdescribe('DefineEntityDependencyController test noun-verb relationships', function() {
        var object;
        var subject;

        var $controller;
        var $rootScope;
        var $scope;
        var $log;

        var Entity;
        var Term;
        var LANGUAGE;
        var Classification;
        var DefineEntityDependencyEvent;

        var $uibModalInstance;

        var noPrepositionVerbEntity;

        var firstComplementVerbEntity;
        var secondComplementVerbEntity;
        var thirdComplementVerbEntity;
        var fourthComplementVerbEntity;

        var firstComplement_1_Preposition_VerbEntity;
        var firstComplement_2_Preposition_VerbEntity;
        var firstComplement_3_Preposition_VerbEntity;
        var firstComplement_4_Preposition_VerbEntity;        

        var secondComplement_1_Preposition_VerbEntity;
        var secondComplement_2_Preposition_VerbEntity;
       
        var thirdComplement_1_Preposition_VerbEntity;
        var thirdComplement_2_Preposition_VerbEntity;
      


        var nounGroupOneEntity;
        var nounGroupTwoEntity;
        var nounGroupThreeEntity;
        var nounGroupFourEntity;

        var defineEntityDependencyNounVerbNoPerpositionOnVerbEvent;

        var defineEntityDependencyNounVerbNounGroupOneEvent_V1;
        var defineEntityDependencyNounVerbNounGroupTwoEvent_V1;
        var defineEntityDependencyNounVerbNounGroupThreeEvent_V1;
        var defineEntityDependencyNounVerbNounGroupFourEvent_V1;        

        var defineEntityDependencyNounVerbNounGroupOneEvent_V2;
        var defineEntityDependencyNounVerbNounGroupTwoEvent_V2;
        var defineEntityDependencyNounVerbNounGroupThreeEvent_V2;
        var defineEntityDependencyNounVerbNounGroupFourEvent_V2;        

        var defineEntityDependencyNounVerbNounGroupOneEvent_V3;
        var defineEntityDependencyNounVerbNounGroupTwoEvent_V3;
        var defineEntityDependencyNounVerbNounGroupThreeEvent_V3;
        var defineEntityDependencyNounVerbNounGroupFourEvent_V3;        

        var defineEntityDependencyNounVerbNounGroupOneEvent_V4;
        var defineEntityDependencyNounVerbNounGroupTwoEvent_V4;
        var defineEntityDependencyNounVerbNounGroupThreeEvent_V4;
        var defineEntityDependencyNounVerbNounGroupFourEvent_V4;

        var defineEntityDependency_firstComplement_1_Preposition_on_Verb_Event;
        var defineEntityDependency_firstComplement_2_Preposition_on_Verb_Event;
        var defineEntityDependency_firstComplement_3_Preposition_on_Verb_Event;
        var defineEntityDependency_firstComplement_4_Preposition_on_Verb_Event; 



        var defineEntityDependency_secondComplement_1_Preposition_on_Verb_Event;
        var defineEntityDependency_secondComplement_2_Preposition_on_Verb_Event;

        var defineEntityDependency_thirdComplement_1_Preposition_on_Verb_Event;
        var defineEntityDependency_thirdComplement_2_Preposition_on_Verb_Event;

        var sutVerbNoPrepositionSelected;  

        var sutNounGroupOne_V1; //block 1   
        var sutNounGroupTwo_V1; //block 1   
        var sutNounGroupThree_V1; //block 1   
        var sutNounGroupFour_V1; //block 1         

        var sutNounGroupOne_V2; //block 1   
        var sutNounGroupTwo_V2; //block 1   
        var sutNounGroupThree_V2; //block 1   
        var sutNounGroupFour_V2; //block 1        

        var sutNounGroupOne_V3; //block 1   
        var sutNounGroupTwo_V3; //block 1   
        var sutNounGroupThree_V3; //block 1   
        var sutNounGroupFour_V3; //block 1         

        var sutNounGroupOne_V4; //block 1   
        var sutNounGroupTwo_V4; //block 1   
        var sutNounGroupThree_V4; //block 1   
        var sutNounGroupFour_V4; //block 1  

        var sut_firstComplement_1_Preposition_on_Verb; //block 2  
        var sut_firstComplement_2_Preposition_on_Verb; //block 2  
        var sut_firstComplement_3_Preposition_on_Verb; //block 2  
        var sut_firstComplement_4_Preposition_on_Verb; //block 2  

        var sut_secondComplement_1_Preposition_on_Verb; //block 2  
        var sut_secondComplement_2_Preposition_on_Verb; //block 2        

        var sut_thirdComplement_1_Preposition_on_Verb; //block 2  
        var sut_thirdComplement_2_Preposition_on_Verb; //block 2  



        function variationPresented(variations, element) {
            var res = _.find(variations, function(variation) {
                return variation.text === element.text;
            });

            return angular.isDefined(res);
        }

        function containsVariations(variations, elements, raiseErrorOnAbsence) {

            if (raiseErrorOnAbsence === undefined) {
                raiseErrorOnAbsence = true;
            }

            console.log('Got variations: ');

            _.forEach(variations, function(variation) {
                console.log(variation.text);
            })


            _.forEach(elements, function(element) {
                var found = variationPresented(variations, element);

                if (raiseErrorOnAbsence && !found ) {
                    console.log('EXPECTED BUT NOT FOUND: ' + element.text + ' not found');
                }                

                if (!raiseErrorOnAbsence && found) {
                    console.log('FOUND BUT NOT EXPECTED: ' + element.text + ' not found');
                }


                expect(found).toEqual(raiseErrorOnAbsence);
            });
        }

        function createEvents() {
            defineEntityDependencyNounVerbNounGroupOneEvent_V1 = new DefineEntityDependencyEvent(nounGroupOneEntity, firstComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupTwoEvent_V1 = new DefineEntityDependencyEvent(nounGroupTwoEntity, firstComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupThreeEvent_V1 = new DefineEntityDependencyEvent(nounGroupThreeEntity, firstComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupFourEvent_V1 = new DefineEntityDependencyEvent(nounGroupFourEntity, firstComplementVerbEntity);            

            defineEntityDependencyNounVerbNounGroupOneEvent_V2 = new DefineEntityDependencyEvent(nounGroupOneEntity, secondComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupTwoEvent_V2 = new DefineEntityDependencyEvent(nounGroupTwoEntity, secondComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupThreeEvent_V2 = new DefineEntityDependencyEvent(nounGroupThreeEntity, secondComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupFourEvent_V2 = new DefineEntityDependencyEvent(nounGroupFourEntity, secondComplementVerbEntity);            

            defineEntityDependencyNounVerbNounGroupOneEvent_V3 = new DefineEntityDependencyEvent(nounGroupOneEntity, thirdComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupTwoEvent_V3 = new DefineEntityDependencyEvent(nounGroupTwoEntity, thirdComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupThreeEvent_V3 = new DefineEntityDependencyEvent(nounGroupThreeEntity, thirdComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupFourEvent_V3 = new DefineEntityDependencyEvent(nounGroupFourEntity, thirdComplementVerbEntity);            

            defineEntityDependencyNounVerbNounGroupOneEvent_V4 = new DefineEntityDependencyEvent(nounGroupOneEntity, fourthComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupTwoEvent_V4 = new DefineEntityDependencyEvent(nounGroupTwoEntity, fourthComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupThreeEvent_V4 = new DefineEntityDependencyEvent(nounGroupThreeEntity, fourthComplementVerbEntity);
            defineEntityDependencyNounVerbNounGroupFourEvent_V4 = new DefineEntityDependencyEvent(nounGroupFourEntity, fourthComplementVerbEntity);

            defineEntityDependencyNounVerbNounGroupFourEvent_V4 = new DefineEntityDependencyEvent(nounGroupFourEntity, fourthComplementVerbEntity);


            defineEntityDependencyNounVerbNoPerpositionOnVerbEvent = new DefineEntityDependencyEvent(nounGroupFourEntity, noPrepositionVerbEntity);

            defineEntityDependency_firstComplement_1_Preposition_on_Verb_Event = new DefineEntityDependencyEvent(nounGroupOneEntity, firstComplement_1_Preposition_VerbEntity);
            defineEntityDependency_firstComplement_2_Preposition_on_Verb_Event = new DefineEntityDependencyEvent(nounGroupOneEntity, firstComplement_2_Preposition_VerbEntity);
            defineEntityDependency_firstComplement_3_Preposition_on_Verb_Event = new DefineEntityDependencyEvent(nounGroupOneEntity, firstComplement_3_Preposition_VerbEntity);
            defineEntityDependency_firstComplement_4_Preposition_on_Verb_Event = new DefineEntityDependencyEvent(nounGroupOneEntity, firstComplement_4_Preposition_VerbEntity);

            defineEntityDependency_secondComplement_1_Preposition_on_Verb_Event = new DefineEntityDependencyEvent(nounGroupOneEntity, secondComplement_1_Preposition_VerbEntity);
            defineEntityDependency_secondComplement_2_Preposition_on_Verb_Event = new DefineEntityDependencyEvent(nounGroupOneEntity, secondComplement_2_Preposition_VerbEntity);
            
            defineEntityDependency_thirdComplement_1_Preposition_on_Verb_Event = new DefineEntityDependencyEvent(nounGroupOneEntity, thirdComplement_1_Preposition_VerbEntity);
            defineEntityDependency_thirdComplement_2_Preposition_on_Verb_Event = new DefineEntityDependencyEvent(nounGroupOneEntity, thirdComplement_2_Preposition_VerbEntity);


        }

        function createSuts() {
                sutNounGroupOne_V1 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupOneEvent_V1
                });                

                sutNounGroupTwo_V1 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupTwoEvent_V1
                });                

                sutNounGroupThree_V1 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupThreeEvent_V1
                });                 

                sutNounGroupFour_V1 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupFourEvent_V1
                });                


                sutNounGroupOne_V2 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupOneEvent_V2
                });                

                sutNounGroupTwo_V2 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupTwoEvent_V2
                });                

                sutNounGroupThree_V2 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupThreeEvent_V2
                });                 

                sutNounGroupFour_V2 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupFourEvent_V2
                });                  


                sutNounGroupOne_V3 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupOneEvent_V3
                });                

                sutNounGroupTwo_V3 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupTwoEvent_V3
                });                

                sutNounGroupThree_V3 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupThreeEvent_V3
                });                 

                sutNounGroupFour_V3 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupFourEvent_V3
                });                 

                sutNounGroupOne_V4 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupOneEvent_V4
                });                

                sutNounGroupTwo_V4 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupTwoEvent_V4
                });                

                sutNounGroupThree_V4 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupThreeEvent_V4
                });                 

                sutNounGroupFour_V4 = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNounGroupFourEvent_V4
                });                 

                sut_firstComplement_1_Preposition_on_Verb = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependency_firstComplement_1_Preposition_on_Verb_Event
                });                 

                sut_firstComplement_2_Preposition_on_Verb = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependency_firstComplement_2_Preposition_on_Verb_Event
                });                 

                sut_firstComplement_3_Preposition_on_Verb = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependency_firstComplement_3_Preposition_on_Verb_Event
                });                 

                sut_firstComplement_4_Preposition_on_Verb = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependency_firstComplement_4_Preposition_on_Verb_Event
                });                 

                sut_secondComplement_1_Preposition_on_Verb = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependency_secondComplement_1_Preposition_on_Verb_Event
                });                

                sut_secondComplement_2_Preposition_on_Verb = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependency_secondComplement_2_Preposition_on_Verb_Event
                });                

                sut_thirdComplement_1_Preposition_on_Verb = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependency_thirdComplement_1_Preposition_on_Verb_Event
                });                 

                sut_thirdComplement_2_Preposition_on_Verb = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependency_thirdComplement_2_Preposition_on_Verb_Event
                });                     


                sutVerbNoPrepositionSelected = $controller('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounVerbNoPerpositionOnVerbEvent
                });            
        }

        function createEntities() {
            object = new Entity('object');
            subject = new Entity('subject');

            firstComplementVerbEntity = new Entity('firstComplementVerbEntity');
            secondComplementVerbEntity = new Entity('secondComplementVerbEntity');
            thirdComplementVerbEntity = new Entity('thirdComplementVerbEntity');
            fourthComplementVerbEntity = new Entity('fourthComplementVerbEntity');

            firstComplement_1_Preposition_VerbEntity = new Entity('firstComplement_1_Preposition_VerbEntity');
            firstComplement_2_Preposition_VerbEntity = new Entity('firstComplement_2_Preposition_VerbEntity');
            firstComplement_3_Preposition_VerbEntity = new Entity('firstComplement_3_Preposition_VerbEntity');
            firstComplement_4_Preposition_VerbEntity = new Entity('firstComplement_4_Preposition_VerbEntity');

            secondComplement_1_Preposition_VerbEntity = new Entity('secondComplement_1_Preposition_VerbEntity');
            secondComplement_2_Preposition_VerbEntity = new Entity('secondComplement_2_Preposition_VerbEntity');

            thirdComplement_1_Preposition_VerbEntity = new Entity('thirdComplement_1_Preposition_VerbEntity');
            thirdComplement_2_Preposition_VerbEntity = new Entity('thirdComplement_2_Preposition_VerbEntity');

            noPrepositionVerbEntity = new Entity('noPrepositionVerbEntity');

            nounGroupOneEntity = new Entity('nounGroupOneEntity');
            nounGroupTwoEntity = new Entity('nounGroupTwoEntity');
            nounGroupThreeEntity = new Entity('nounGroupThreeEntity');
            nounGroupFourEntity = new Entity('nounGroupFourEntity');

            firstComplementVerbEntity.terms.push(new Term('firstComplementVerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));
            secondComplementVerbEntity.terms.push(new Term('secondComplementVerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));
            thirdComplementVerbEntity.terms.push(new Term('thirdComplementVerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));
            fourthComplementVerbEntity.terms.push(new Term('fourthComplementVerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));

            firstComplement_1_Preposition_VerbEntity.terms.push(new Term('firstComplement_1_Preposition_VerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));
            firstComplement_2_Preposition_VerbEntity.terms.push(new Term('firstComplement_2_Preposition_VerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));
            firstComplement_3_Preposition_VerbEntity.terms.push(new Term('firstComplement_3_Preposition_VerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));
            firstComplement_4_Preposition_VerbEntity.terms.push(new Term('firstComplement_4_Preposition_VerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));

            secondComplement_1_Preposition_VerbEntity.terms.push(new Term('secondComplement_1_Preposition_VerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));
            secondComplement_2_Preposition_VerbEntity.terms.push(new Term('secondComplement_2_Preposition_VerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));

            thirdComplement_1_Preposition_VerbEntity.terms.push(new Term('thirdComplement_1_Preposition_VerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));
            thirdComplement_2_Preposition_VerbEntity.terms.push(new Term('thirdComplement_2_Preposition_VerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));

            noPrepositionVerbEntity.terms.push(new Term('noPrepositionVerbEntity.term1', LANGUAGE.WORD_TYPE.VERB));

            nounGroupOneEntity.terms.push(new Term('nounGroupOneEntity.term1', LANGUAGE.WORD_TYPE.NOUN));
            nounGroupTwoEntity.terms.push(new Term('nounGroupTwoEntity.term1', LANGUAGE.WORD_TYPE.NOUN));
            nounGroupThreeEntity.terms.push(new Term('nounGroupThreeEntity.term1', LANGUAGE.WORD_TYPE.NOUN));
            nounGroupFourEntity.terms.push(new Term('nounGroupFourEntity.term1', LANGUAGE.WORD_TYPE.NOUN));


            nounGroupOneEntity.classifications.push(LANGUAGE.EN.CLASSES[0].children[0]);            
            nounGroupTwoEntity.classifications.push(LANGUAGE.EN.CLASSES[0].children[1]);            
            nounGroupThreeEntity.classifications.push(LANGUAGE.EN.CLASSES[0].children[10].children[0]);            
            nounGroupFourEntity.classifications.push(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3]);   
            fourthComplementVerbEntity.classifications.push(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3]);   


            firstComplementVerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[0]);    
            secondComplementVerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[1]);         
            thirdComplementVerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[2]);         
            fourthComplementVerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[3]);   

            firstComplement_1_Preposition_VerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[0]); 
            firstComplement_1_Preposition_VerbEntity.phrase = (LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0]); 
            firstComplement_1_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);            

            firstComplement_2_Preposition_VerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[0]); 
            firstComplement_2_Preposition_VerbEntity.phrase = (LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0]); 
            firstComplement_2_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            firstComplement_2_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);            

            firstComplement_3_Preposition_VerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[0]); 
            firstComplement_3_Preposition_VerbEntity.phrase = (LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0]); 
            firstComplement_3_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            firstComplement_3_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            firstComplement_3_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);            

            firstComplement_4_Preposition_VerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[0]); 
            firstComplement_4_Preposition_VerbEntity.phrase = (LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0]); 
            firstComplement_4_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            firstComplement_4_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            firstComplement_4_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            firstComplement_4_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);            

            secondComplement_1_Preposition_VerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[1]); 
            secondComplement_1_Preposition_VerbEntity.phrase = (LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0]); 
            secondComplement_1_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);            

            secondComplement_2_Preposition_VerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[1]); 
            secondComplement_2_Preposition_VerbEntity.phrase = (LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1]); 
            secondComplement_2_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            secondComplement_2_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);            

            thirdComplement_1_Preposition_VerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[2]); 
            thirdComplement_1_Preposition_VerbEntity.phrase = (LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0]); 
            thirdComplement_1_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);            

            thirdComplement_2_Preposition_VerbEntity.verbComplement = (LANGUAGE.EN.VERB_PHRASES[2]); 
            thirdComplement_2_Preposition_VerbEntity.phrase = (LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1]); 
            thirdComplement_2_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            thirdComplement_2_Preposition_VerbEntity.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

        }

        function createFixture() {
            $uibModalInstance = {
                close: function() {}
            };

            spyOn($uibModalInstance, 'close');
            spyOn($rootScope, '$broadcast');
        }


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$rootScope_, _$controller_, _DefineEntityDependencyEvent_,
                _Entity_, _Term_, _LANGUAGE_, _Classification_, _$log_) {

                Entity = _Entity_;
                Term = _Term_;
                Classification = _Classification_;
                DefineEntityDependencyEvent = _DefineEntityDependencyEvent_;
                LANGUAGE = _LANGUAGE_;

                $controller = _$controller_;
                $rootScope = _$rootScope_;
                $scope = _$rootScope_.$new();
                $log = _$log_;

                createFixture();


                createEntities();
                createEvents();
                createSuts();
            });
        });

        it('DefineEntityDependencyController create block 1 in V1 depending of the group of the subject', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[0].text, [ firstComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[1].text, [firstComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[2].text, [firstComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[3].text, [firstComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[4].text, [firstComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[5].text, [firstComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[6].text, [firstComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });

            containsVariations(sutNounGroupOne_V1.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[0].text, [firstComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[1].text, [firstComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[2].text, [firstComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });

            containsVariations(sutNounGroupTwo_V1.list.toArray(), variations);               

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[0].text, [firstComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[1].text, [firstComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[2].text, [firstComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[3].text, [firstComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[4].text, [firstComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[5].text, [firstComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });

            containsVariations(sutNounGroupThree_V1.list.toArray(), variations);             

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[0].text, [firstComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[1].text, [firstComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[2].text, [firstComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[3].text, [firstComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });

            containsVariations(sutNounGroupFour_V1.list.toArray(), variations);            

        });        

        it('DefineEntityDependencyController create block 1 in V2 depending of the group of the subject', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[0].text, [secondComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[1].text, [secondComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[2].text, [secondComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[3].text, [secondComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[4].text, [secondComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[5].text, [secondComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[6].text, [secondComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[0].connections[7].text, [secondComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });

            containsVariations(sutNounGroupOne_V2.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[0].text, [secondComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[1].text, [secondComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[2].text, [secondComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[1].connections[3].text, [secondComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });

            containsVariations(sutNounGroupTwo_V2.list.toArray(), variations);               

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[0].text, [secondComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[1].text, [secondComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[2].text, [secondComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[3].text, [secondComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[4].text, [secondComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[5].text, [secondComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[2].connections[6].text, [secondComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });

            containsVariations(sutNounGroupThree_V2.list.toArray(), variations);             

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[0].text, [secondComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[1].text, [secondComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[2].text, [secondComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[3].text, [secondComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2[3].connections[4].text, [secondComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });

            containsVariations(sutNounGroupFour_V2.list.toArray(), variations);            
        });        

        it('DefineEntityDependencyController create block 1 in V3 depending of the group of the subject', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[0].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[1].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[2].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[3].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[4].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[5].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[6].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[7].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[0].connections[8].text, [thirdComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });

            containsVariations(sutNounGroupOne_V3.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[0].text, [thirdComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[1].text, [thirdComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[2].text, [thirdComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[3].text, [thirdComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[1].connections[4].text, [thirdComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });

            containsVariations(sutNounGroupTwo_V3.list.toArray(), variations);               

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[0].text, [thirdComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[1].text, [thirdComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[2].text, [thirdComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[3].text, [thirdComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[4].text, [thirdComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[5].text, [thirdComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[6].text, [thirdComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[2].connections[7].text, [thirdComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });

            containsVariations(sutNounGroupThree_V3.list.toArray(), variations);             

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[0].text, [thirdComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[1].text, [thirdComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[2].text, [thirdComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[3].text, [thirdComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[4].text, [thirdComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3[3].connections[5].text, [thirdComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });

            containsVariations(sutNounGroupFour_V3.list.toArray(), variations);            
        });         

        it('DefineEntityDependencyController create block 1 in V4 depending of the group of the subject', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[0].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[1].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[2].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[3].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[4].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[5].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[6].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[7].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[0].connections[8].text, [fourthComplementVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });

            containsVariations(sutNounGroupOne_V4.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[0].text, [fourthComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[1].text, [fourthComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[2].text, [fourthComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[3].text, [fourthComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[1].connections[4].text, [fourthComplementVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });

            containsVariations(sutNounGroupTwo_V4.list.toArray(), variations);               

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[0].text, [fourthComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[1].text, [fourthComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[2].text, [fourthComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[3].text, [fourthComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[4].text, [fourthComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[5].text, [fourthComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[6].text, [fourthComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[2].connections[7].text, [fourthComplementVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });

            containsVariations(sutNounGroupThree_V4.list.toArray(), variations);             

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[0].text, [fourthComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[1].text, [fourthComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[2].text, [fourthComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[3].text, [fourthComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[4].text, [fourthComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4[3].connections[5].text, [fourthComplementVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });

            containsVariations(sutNounGroupFour_V4.list.toArray(), variations);            
        });        

        it('DefineEntityDependencyController create block 2 (VA) for first verb complement and prepositions (1 - 4) ', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].name][0].text, [firstComplement_1_Preposition_VerbEntity.terms[0].name, firstComplement_1_Preposition_VerbEntity.prepositions[0].name,  nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_firstComplement_1_Preposition_on_Verb.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].name][0].text, [firstComplement_2_Preposition_VerbEntity.terms[0].name, firstComplement_2_Preposition_VerbEntity.prepositions[0].name,  nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].name][1].text, [firstComplement_2_Preposition_VerbEntity.terms[0].name, firstComplement_2_Preposition_VerbEntity.prepositions[1].name,  nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_firstComplement_2_Preposition_on_Verb.list.toArray(), variations);            

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name][0].text, [firstComplement_3_Preposition_VerbEntity.terms[0].name, firstComplement_3_Preposition_VerbEntity.prepositions[0].name, firstComplement_3_Preposition_VerbEntity.prepositions[1].name,  nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name][1].text, [firstComplement_3_Preposition_VerbEntity.terms[0].name, firstComplement_3_Preposition_VerbEntity.prepositions[2].name,  nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_firstComplement_3_Preposition_on_Verb.list.toArray(), variations);            

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name][0].text, [firstComplement_3_Preposition_VerbEntity.terms[0].name, firstComplement_3_Preposition_VerbEntity.prepositions[0].name, firstComplement_3_Preposition_VerbEntity.prepositions[1].name,  nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name][1].text, [firstComplement_3_Preposition_VerbEntity.terms[0].name, firstComplement_3_Preposition_VerbEntity.prepositions[2].name,  nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_firstComplement_3_Preposition_on_Verb.list.toArray(), variations);            

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].name][0].text, [firstComplement_4_Preposition_VerbEntity.terms[0].name, firstComplement_4_Preposition_VerbEntity.prepositions[0].name, firstComplement_4_Preposition_VerbEntity.prepositions[1].name,  nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA[LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].name][1].text, [firstComplement_4_Preposition_VerbEntity.terms[0].name, firstComplement_4_Preposition_VerbEntity.prepositions[2].name, firstComplement_4_Preposition_VerbEntity.prepositions[3].name,  nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_firstComplement_4_Preposition_on_Verb.list.toArray(), variations);

           
        });         

        it('DefineEntityDependencyController create block 2 (VB) for first verb complement and prepositions (1 - 2) ', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VB[LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].name][0].text, [secondComplement_1_Preposition_VerbEntity.terms[0].name, secondComplement_1_Preposition_VerbEntity.prepositions[0].name, nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_secondComplement_1_Preposition_on_Verb.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VB[LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].name][0].text, [secondComplement_2_Preposition_VerbEntity.terms[0].name, secondComplement_2_Preposition_VerbEntity.prepositions[0].name, secondComplement_2_Preposition_VerbEntity.prepositions[1].name, nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_secondComplement_2_Preposition_on_Verb.list.toArray(), variations);

           
        });         

        it('DefineEntityDependencyController create block 2 (VC) for first verb complement and prepositions (1 - 2) ', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VC[LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].name][0].text, [thirdComplement_1_Preposition_VerbEntity.terms[0].name, thirdComplement_1_Preposition_VerbEntity.prepositions[0].name, nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_thirdComplement_1_Preposition_on_Verb.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VB[LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].name][0].text, [thirdComplement_2_Preposition_VerbEntity.terms[0].name, thirdComplement_2_Preposition_VerbEntity.prepositions[0].name, thirdComplement_2_Preposition_VerbEntity.prepositions[1].name, nounGroupOneEntity.terms[0].name]) });

            containsVariations(sut_thirdComplement_2_Preposition_on_Verb.list.toArray(), variations);


           
        });        


        it('DefineEntityDependencyController if no complement selected on verb no relationships added', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[0].text, [noPrepositionVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[1].text, [noPrepositionVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[2].text, [noPrepositionVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[3].text, [noPrepositionVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[4].text, [noPrepositionVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[5].text, [noPrepositionVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[0].connections[6].text, [noPrepositionVerbEntity.terms[0].name, nounGroupOneEntity.terms[0].name]) });

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[0].text, [noPrepositionVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[1].text, [noPrepositionVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[1].connections[2].text, [noPrepositionVerbEntity.terms[0].name, nounGroupTwoEntity.terms[0].name]) });

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[0].text, [noPrepositionVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[1].text, [noPrepositionVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[2].text, [noPrepositionVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[3].text, [noPrepositionVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[4].text, [noPrepositionVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[2].connections[5].text, [noPrepositionVerbEntity.terms[0].name, nounGroupThreeEntity.terms[0].name]) });

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[0].text, [noPrepositionVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[1].text, [noPrepositionVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[2].text, [noPrepositionVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1[3].connections[3].text, [noPrepositionVerbEntity.terms[0].name, nounGroupFourEntity.terms[0].name]) });

            containsVariations(sutVerbNoPrepositionSelected.list.toArray(), variations, false);            

        });



    });
})();
