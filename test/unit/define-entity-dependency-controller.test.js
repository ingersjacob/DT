(function() {
    'use strict';


    xdescribe('DefineEntityDependencyController test', function() {
        var sut;
        var sutGroupOne; //block 1   
        var sutGroupsOneAndThree; //block 1   

        var sutGroupOneReverced; //block 3   
        var sutGroupsOneAndThreeReverced; //block 3

        var sutPrepositionsGroupA; //block 2   
        var sutPrepositionsGroupB_AandB; //block 2   
        var sutPrepositionsGroupB_AorB; //block 2  
        var sutPrepositionsGroupC_AorBandC; //block 2  
        var sutPrepositionsGroupC_AorCandB; //block 2  
        var sutPrepositionsGroupC_CorBandA; //block 2         

        var sutPrepositionsGroupD_AorBandCorD; //block 2  
        var sutPrepositionsGroupD_AorCandBorD; //block 2  
        var sutPrepositionsGroupD_AorDandBorC; //block 2         

        var sutBlockFourPrepositionsGroupB_AandB; //block 4   
        var sutBlockFourPrepositionsGroupB_AorB; //block 4 

        var sutBlockFourPrepositionsGroupC_AorBandC; //block 4   
        var sutBlockFourPrepositionsGroupC_AorCandB; //block 4   
        var sutBlockFourPrepositionsGroupC_CorBandA; //block 4           

        var sutBlockFourPrepositionsGroupD_AorBandCorD; //block 4   
        var sutBlockFourPrepositionsGroupD_AorCandBorD; //block 4    
        var sutBlockFourPrepositionsGroupD_AorDandBorC; //block 4    

        var sutPrepositionsGroupD; //block 2  

        var sutFirstEntityIsSubclassOfQuantity; //block 5  
        var sutSecondEntityIsSubclassOfQuantity; //block 5   

        var sutNounAdjGroupOne;  
        var sutNounAdjGroupTwo;  
        var sutNounAdjGroupThree;  
        var sutNounAdjGroupFour;        

        var sutNounAdjOnePreposition;  
        var sutNounAdjTwoPrepositions;  
        var sutNounAdjThreePrepositions;  
        var sutNounAdjFourPrepositions;        

        var Entity;
        var Term;
        var LANGUAGE;
        var Classification;

        var DefineEntityDependencyEvent;

        var defineEntityDependencyFirstEntityIsSubclassOfQuantityEvent;
        var defineEntityDependencySecondEntityIsSubclassOfQuantityEvent;

        var defineEntityDependencyEvent;
        var defineEntityDependencyEventGroupOne;
        var defineEntityDependencyEventGroupsOneAndThree;

        var defineEntityDependencyEventGroupOneReverced;
        var defineEntityDependencyEventGroupsOneAndThreeReverced;

        var defineEntityDependencyPrepositionsGroupAEvent;

        var defineEntityDependencyPrepositionsGroupB_AandB_Event;
        var defineEntityDependencyPrepositionsGroupB_AorB_Event;

        var defineEntityDependencyPrepositionsGroupC_AorBandC_Event;
        var defineEntityDependencyPrepositionsGroupC_AorCandB_Event;
        var defineEntityDependencyPrepositionsGroupC_CorBandA_Event;

        var defineEntityDependencyPrepositionsGroupD_AorBandCorD_Event;
        var defineEntityDependencyPrepositionsGroupD_AorCandBorD_Event;
        var defineEntityDependencyPrepositionsGroupD_AorDandBorC_Event;


        var defineBlockFourEntityDependencyPrepositionsGroupB_AandB_Event;
        var defineBlockFourEntityDependencyPrepositionsGroupB_AorB_Event;

        var defineBlockFourEntityDependencyPrepositionsGroupC_AorBandC_Event;
        var defineBlockFourEntityDependencyPrepositionsGroupC_AorCandB_Event;
        var defineBlockFourEntityDependencyPrepositionsGroupC_CorBandA_Event;

        var defineBlockFourEntityDependencyPrepositionsGroupD_AorBandCorD_Event;
        var defineBlockFourEntityDependencyPrepositionsGroupD_AorCandBorD_Event;
        var defineBlockFourEntityDependencyPrepositionsGroupD_AorDandBorC_Event;

        var defineEntityDependencyPrepositionsGroupDEvent;


        var defineEntityDependencyNounAdjEventNounGroupOne;
        var defineEntityDependencyNounAdjEventNounGroupTwo;
        var defineEntityDependencyNounAdjEventNounGroupThree;
        var defineEntityDependencyNounAdjEventNounGroupFour;        

        var defineEntityDependencyNounAdjOnePrepositionEvent;
        var defineEntityDependencyNounAdjTwoPrepositionEventNounGroupTwo;
        var defineEntityDependencyNounAdjThreePrepositionEventNounGroupThree;
        var defineEntityDependencyNounAdjFourPrepositionEventNounGroupFour;

        var object;
        var subject;

        var $rootScope;
        var $scope;
        var $log;

        var entityQuantitySubclass;

        var entityGroupsOneAndThree;
        var entityGroupOne;
        var entityGroupTwo;
        var entityGroupThree;
        var entityGroupFour;

        var entityPrepositionsGroupA;

        var entityPrepositionsGroupB_AandB;
        var entityPrepositionsGroupB_AorB;
        var entityPrepositionsGroupB_AorB;

        var entityPrepositionsGroupC_AorBandC;
        var entityPrepositionsGroupC_AorCandB;
        var entityPrepositionsGroupC_CorBandA;

        var entityPrepositionsGroupD_AorBandCorD;
        var entityPrepositionsGroupD_AorCandBorD;
        var entityPrepositionsGroupD_AorDandBorC;

        var entityPrepositionsGroupD;

        var entityNounAdjAdjNoSyntax;

        var entityNounAdjAdjNoOnePreposition;
        var entityNounAdjAdjNoTwoPrepositions;
        var entityNounAdjAdjNoThreePrepositions;
        var entityNounAdjAdjNoFourPrepositions;

        var entityNounAdjGroupOne;
        var entityNounAdjGroupTwo;
        var entityNounAdjGroupThree;
        var entityNounAdjGroupFour;



        var $uibModalInstance;

        function variationPresented(variations, element) {
            var res = _.find(variations, function(variation) {
                return variation.text === element.text;
            });

            return angular.isDefined(res);
        }

        function containsVariations(variations, elements) {
            console.log('Got variations: ');


            _.forEach(variations, function(variation) {
                console.log(variation.text);

                
            });


            _.forEach(elements, function(element) {
                var found = variationPresented(variations, element);

                if (found === false) {
                    console.log('NOTEXPECTED: ' + element.text + ' not found');
                }
                
                expect(found).toBeTruthy();
            });
        }

        function createFixture() {

            object = new Entity('object');
            subject = new Entity('subject');

            entityQuantitySubclass = new Entity('entityQuantitySubclass');

            entityGroupOne = new Entity('entityGroupOne');
            entityGroupsOneAndThree = new Entity('entityGroupsOneAndThree');

            entityPrepositionsGroupA = new Entity('entityPrepositionsGroupA');

            entityPrepositionsGroupB_AandB = new Entity('entityPrepositionsGroupB_AandB');
            entityPrepositionsGroupB_AorB = new Entity('entityPrepositionsGroupB_AorB');

            entityPrepositionsGroupC_AorBandC = new Entity('ntityPrepositionsGroupC_AorBandC');
            entityPrepositionsGroupC_AorCandB = new Entity('entityPrepositionsGroupC_AorCandB');
            entityPrepositionsGroupC_CorBandA = new Entity('entityPrepositionsGroupC_CorBandA');

            entityPrepositionsGroupD = new Entity('entityPrepositionsGroupD');

            entityPrepositionsGroupD_AorBandCorD = new Entity('entityPrepositionsGroupD_AorBandCorD');
            entityPrepositionsGroupD_AorCandBorD = new Entity('entityPrepositionsGroupD_AorCandBorD');
            entityPrepositionsGroupD_AorDandBorC = new Entity('entityPrepositionsGroupD_AorDandBorC');

            subject.terms.push(new Term('subject.term1', LANGUAGE.WORD_TYPE.NOUN));
            object.terms.push(new Term('object.term1', LANGUAGE.WORD_TYPE.NOUN));

            entityQuantitySubclass.terms.push(new Term('entityQuantitySubclass.term1', LANGUAGE.WORD_TYPE.NOUN));

            entityGroupOne.terms.push(new Term('entityGroupOne.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityGroupsOneAndThree.terms.push(new Term('term1', LANGUAGE.WORD_TYPE.NOUN));

            entityPrepositionsGroupC_AorBandC.terms.push(new Term('entityPrepositionsGroupC_AorBandC.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupC_AorCandB.terms.push(new Term('entityPrepositionsGroupC_AorCandB.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupC_CorBandA.terms.push(new Term('entityPrepositionsGroupC_CorBandA.term1', LANGUAGE.WORD_TYPE.NOUN));

            entityQuantitySubclass.classifications.push(new Classification(entityQuantitySubclass, LANGUAGE.EN.CLASSES[0].children[6].children[0]));

            entityGroupOne.classifications.push(LANGUAGE.EN.CLASSES[0].children[0]);

            entityGroupsOneAndThree.classifications.push(LANGUAGE.EN.CLASSES[0].children[0]);
            entityGroupsOneAndThree.classifications.push(LANGUAGE.EN.CLASSES[0].children[6]);

            entityNounAdjGroupOne = new Entity('entityNounAdjGroupOne');
            entityNounAdjGroupTwo = new Entity('entityNounAdjGroupTwo');
            entityNounAdjGroupThree = new Entity('entityNounAdjGroupThree');
            entityNounAdjGroupFour = new Entity('entityNounAdjGroupFour');

            entityNounAdjAdjNoSyntax = new Entity('entityNounAdjAdjNoSyntax');

            entityNounAdjAdjNoOnePreposition = new Entity('entityNounAdjAdjNoOnePreposition');
            entityNounAdjAdjNoTwoPrepositions = new Entity('entityNounAdjAdjNoTwoPrepositions');
            entityNounAdjAdjNoThreePrepositions = new Entity('entityNounAdjAdjNoThreePrepositions');
            entityNounAdjAdjNoFourPrepositions = new Entity('entityNounAdjAdjNoFourPrepositions');

            defineEntityDependencyEvent = new DefineEntityDependencyEvent(object, subject);
            defineEntityDependencyEventGroupOne = new DefineEntityDependencyEvent(object, entityGroupOne);
            defineEntityDependencyEventGroupsOneAndThree = new DefineEntityDependencyEvent(object, entityGroupsOneAndThree);

            defineEntityDependencyEventGroupOneReverced = new DefineEntityDependencyEvent(entityGroupOne, subject);
            defineEntityDependencyEventGroupsOneAndThreeReverced = new DefineEntityDependencyEvent(entityGroupsOneAndThree, subject);            

            defineEntityDependencyNounAdjOnePrepositionEvent = new DefineEntityDependencyEvent(entityNounAdjAdjNoOnePreposition, entityNounAdjGroupOne);
            defineEntityDependencyNounAdjTwoPrepositionEventNounGroupTwo = new DefineEntityDependencyEvent(entityNounAdjAdjNoTwoPrepositions, entityNounAdjGroupOne);            
            defineEntityDependencyNounAdjThreePrepositionEventNounGroupThree = new DefineEntityDependencyEvent(entityNounAdjGroupOne, entityNounAdjAdjNoThreePrepositions);
            defineEntityDependencyNounAdjFourPrepositionEventNounGroupFour = new DefineEntityDependencyEvent(entityNounAdjGroupOne, entityNounAdjAdjNoFourPrepositions);


            entityPrepositionsGroupA.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0];
            entityPrepositionsGroupA.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);

            entityPrepositionsGroupA.terms.push(new Term('entityPrepositionsGroupA.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupA.terms.push(new Term('entityPrepositionsGroupA.term2', LANGUAGE.WORD_TYPE.NOUN));

            entityPrepositionsGroupB_AandB.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0];
            entityPrepositionsGroupB_AandB.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupB_AandB.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

            entityPrepositionsGroupB_AandB.terms.push(new Term('entityPrepositionsGroupB_AandB.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupB_AandB.terms.push(new Term('entityPrepositionsGroupB_AandB.term2', LANGUAGE.WORD_TYPE.NOUN));

            entityPrepositionsGroupB_AorB.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1];
            entityPrepositionsGroupB_AorB.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupB_AorB.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);

            entityPrepositionsGroupB_AorB.terms.push(new Term('entityPrepositionsGroupB_AorB.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupB_AorB.terms.push(new Term('entityPrepositionsGroupB_AorB.term2', LANGUAGE.WORD_TYPE.NOUN));            

            entityNounAdjGroupOne.terms.push(new Term('entityNounAdjGroupOne.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityNounAdjGroupTwo.terms.push(new Term('entityNounAdjGroupTwo.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityNounAdjGroupThree.terms.push(new Term('entityNounAdjGroupThree.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityNounAdjGroupFour.terms.push(new Term('entityNounAdjGroupFour.term1', LANGUAGE.WORD_TYPE.NOUN));

            entityNounAdjAdjNoSyntax.terms.push(new Term('entityNounAdjAdjNoSyntax.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));

            entityNounAdjAdjNoOnePreposition.terms.push(new Term('entityNounAdjAdjNoOnePreposition.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            entityNounAdjAdjNoTwoPrepositions.terms.push(new Term('entityNounAdjAdjNoTwoPrepositions.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            entityNounAdjAdjNoThreePrepositions.terms.push(new Term('entityNounAdjAdjNoThreePrepositions.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));
            entityNounAdjAdjNoFourPrepositions.terms.push(new Term('entityNounAdjAdjNoFourPrepositions.term1', LANGUAGE.WORD_TYPE.ADJECTIVE));

            entityNounAdjAdjNoOnePreposition.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0];
            entityNounAdjAdjNoOnePreposition.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);

            entityNounAdjAdjNoTwoPrepositions.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0];
            entityNounAdjAdjNoTwoPrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityNounAdjAdjNoTwoPrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);            

            entityNounAdjAdjNoThreePrepositions.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0];
            entityNounAdjAdjNoThreePrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityNounAdjAdjNoThreePrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityNounAdjAdjNoThreePrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            entityNounAdjAdjNoFourPrepositions.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0];
            entityNounAdjAdjNoFourPrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityNounAdjAdjNoFourPrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityNounAdjAdjNoFourPrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            entityNounAdjAdjNoFourPrepositions.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);            

            entityNounAdjGroupOne.classifications.push(LANGUAGE.EN.CLASSES[0].children[0]);            

            entityNounAdjGroupTwo.classifications.push(LANGUAGE.EN.CLASSES[0]);            

            entityNounAdjGroupThree.classifications.push(LANGUAGE.EN.CLASSES[0].children[10]);            

            entityNounAdjGroupFour.classifications.push(LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3]);

            entityPrepositionsGroupC_AorBandC.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0];
            entityPrepositionsGroupC_AorBandC.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupC_AorBandC.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityPrepositionsGroupC_AorBandC.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            entityPrepositionsGroupC_AorCandB.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1];
            entityPrepositionsGroupC_AorCandB.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupC_AorCandB.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityPrepositionsGroupC_AorCandB.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            entityPrepositionsGroupC_CorBandA.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2];
            entityPrepositionsGroupC_CorBandA.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupC_CorBandA.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityPrepositionsGroupC_CorBandA.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);

            entityPrepositionsGroupC_AorBandC.terms.push(new Term('ntityPrepositionsGroupC_AorBandC.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupC_AorCandB.terms.push(new Term('entityPrepositionsGroupC_AorCandB.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupC_CorBandA.terms.push(new Term('entityPrepositionsGroupC_CorBandA.term1', LANGUAGE.WORD_TYPE.NOUN));

            entityPrepositionsGroupD.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0];
            entityPrepositionsGroupD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityPrepositionsGroupD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            entityPrepositionsGroupD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            entityPrepositionsGroupD_AorBandCorD.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0];
            entityPrepositionsGroupD_AorBandCorD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupD_AorBandCorD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityPrepositionsGroupD_AorBandCorD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            entityPrepositionsGroupD_AorBandCorD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            entityPrepositionsGroupD_AorCandBorD.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1];
            entityPrepositionsGroupD_AorCandBorD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupD_AorCandBorD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityPrepositionsGroupD_AorCandBorD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            entityPrepositionsGroupD_AorCandBorD.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            entityPrepositionsGroupD_AorDandBorC.phrase = LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2];
            entityPrepositionsGroupD_AorDandBorC.prepositions.push(LANGUAGE.EN.PREPOSITIONS[0]);
            entityPrepositionsGroupD_AorDandBorC.prepositions.push(LANGUAGE.EN.PREPOSITIONS[1]);
            entityPrepositionsGroupD_AorDandBorC.prepositions.push(LANGUAGE.EN.PREPOSITIONS[2]);
            entityPrepositionsGroupD_AorDandBorC.prepositions.push(LANGUAGE.EN.PREPOSITIONS[3]);

            entityPrepositionsGroupD.terms.push(new Term('entityPrepositionsGroupD.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupD.terms.push(new Term('entityPrepositionsGroupD.term2', LANGUAGE.WORD_TYPE.NOUN));

            entityPrepositionsGroupD_AorBandCorD.terms.push(new Term('entityPrepositionsGroupD_AorBandCorD.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupD_AorCandBorD.terms.push(new Term('entityPrepositionsGroupD_AorCandBorD.term1', LANGUAGE.WORD_TYPE.NOUN));
            entityPrepositionsGroupD_AorDandBorC.terms.push(new Term('entityPrepositionsGroupD_AorDandBorC.term2', LANGUAGE.WORD_TYPE.NOUN));

            defineEntityDependencyPrepositionsGroupAEvent = new DefineEntityDependencyEvent(entityPrepositionsGroupA, entityPrepositionsGroupB_AandB);

            defineEntityDependencyPrepositionsGroupB_AandB_Event = new DefineEntityDependencyEvent(entityPrepositionsGroupB_AandB, subject);
            defineEntityDependencyPrepositionsGroupB_AorB_Event = new DefineEntityDependencyEvent(entityPrepositionsGroupB_AorB, subject);

            defineEntityDependencyPrepositionsGroupC_AorBandC_Event = new DefineEntityDependencyEvent(entityPrepositionsGroupC_AorBandC, subject);
            defineEntityDependencyPrepositionsGroupC_AorCandB_Event = new DefineEntityDependencyEvent(entityPrepositionsGroupC_AorCandB, subject);
            defineEntityDependencyPrepositionsGroupC_CorBandA_Event = new DefineEntityDependencyEvent(entityPrepositionsGroupC_CorBandA, subject);

            defineEntityDependencyPrepositionsGroupDEvent = new DefineEntityDependencyEvent(entityPrepositionsGroupD, subject);

            defineEntityDependencyPrepositionsGroupD_AorBandCorD_Event = new DefineEntityDependencyEvent(entityPrepositionsGroupD_AorBandCorD, subject);
            defineEntityDependencyPrepositionsGroupD_AorCandBorD_Event = new DefineEntityDependencyEvent(entityPrepositionsGroupD_AorCandBorD, subject);
            defineEntityDependencyPrepositionsGroupD_AorDandBorC_Event = new DefineEntityDependencyEvent(entityPrepositionsGroupD_AorDandBorC, subject);

            defineBlockFourEntityDependencyPrepositionsGroupB_AandB_Event = new DefineEntityDependencyEvent(object, entityPrepositionsGroupB_AandB);
            defineBlockFourEntityDependencyPrepositionsGroupB_AorB_Event = new DefineEntityDependencyEvent(object, entityPrepositionsGroupB_AorB);

            defineBlockFourEntityDependencyPrepositionsGroupC_AorBandC_Event = new DefineEntityDependencyEvent(object, entityPrepositionsGroupC_AorBandC);
            defineBlockFourEntityDependencyPrepositionsGroupC_AorCandB_Event = new DefineEntityDependencyEvent(object, entityPrepositionsGroupC_AorCandB);
            defineBlockFourEntityDependencyPrepositionsGroupC_CorBandA_Event = new DefineEntityDependencyEvent(object, entityPrepositionsGroupC_CorBandA);


            defineBlockFourEntityDependencyPrepositionsGroupD_AorBandCorD_Event = new DefineEntityDependencyEvent(object, entityPrepositionsGroupD_AorBandCorD);
            defineBlockFourEntityDependencyPrepositionsGroupD_AorCandBorD_Event = new DefineEntityDependencyEvent(object, entityPrepositionsGroupD_AorCandBorD);
            defineBlockFourEntityDependencyPrepositionsGroupD_AorDandBorC_Event = new DefineEntityDependencyEvent(object, entityPrepositionsGroupD_AorDandBorC);

            defineEntityDependencyFirstEntityIsSubclassOfQuantityEvent = new DefineEntityDependencyEvent(entityQuantitySubclass, subject);
            defineEntityDependencySecondEntityIsSubclassOfQuantityEvent = new DefineEntityDependencyEvent(object, entityQuantitySubclass);

            defineEntityDependencyNounAdjEventNounGroupOne = new DefineEntityDependencyEvent(entityNounAdjAdjNoSyntax, entityNounAdjGroupOne );
            defineEntityDependencyNounAdjEventNounGroupTwo = new DefineEntityDependencyEvent(entityNounAdjGroupTwo, entityNounAdjAdjNoSyntax);
            defineEntityDependencyNounAdjEventNounGroupThree = new DefineEntityDependencyEvent(entityNounAdjGroupThree, entityNounAdjAdjNoSyntax);
            defineEntityDependencyNounAdjEventNounGroupFour = new DefineEntityDependencyEvent(entityNounAdjGroupFour, entityNounAdjAdjNoSyntax);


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

                $rootScope = _$rootScope_;
                $scope = _$rootScope_.$new();
                $log = _$log_;

                createFixture();
                sut = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyEvent
                });
                sutGroupOne = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyEventGroupOne
                });
                sutGroupsOneAndThree = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyEventGroupsOneAndThree
                });

                sutGroupOneReverced = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyEventGroupOneReverced
                });
                sutGroupsOneAndThreeReverced = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyEventGroupsOneAndThreeReverced
                });

                sutPrepositionsGroupA = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupAEvent
                });

                sutPrepositionsGroupB_AandB = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupB_AandB_Event
                });

                sutPrepositionsGroupB_AorB = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupB_AorB_Event
                });

                sutPrepositionsGroupC_AorBandC = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupC_AorBandC_Event
                });
                sutPrepositionsGroupC_AorCandB = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupC_AorCandB_Event
                });
                sutPrepositionsGroupC_CorBandA = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupC_CorBandA_Event
                });
                sutPrepositionsGroupD = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupDEvent
                });

                sutPrepositionsGroupD_AorBandCorD = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupD_AorBandCorD_Event
                });

                sutPrepositionsGroupD_AorCandBorD = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupD_AorCandBorD_Event
                });

                sutPrepositionsGroupD_AorDandBorC = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyPrepositionsGroupD_AorDandBorC_Event
                });

                sutBlockFourPrepositionsGroupB_AandB = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineBlockFourEntityDependencyPrepositionsGroupB_AandB_Event
                });

                sutBlockFourPrepositionsGroupB_AorB = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineBlockFourEntityDependencyPrepositionsGroupB_AorB_Event
                });

                sutBlockFourPrepositionsGroupC_AorBandC = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineBlockFourEntityDependencyPrepositionsGroupC_AorBandC_Event
                });
                sutBlockFourPrepositionsGroupC_AorCandB = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineBlockFourEntityDependencyPrepositionsGroupC_AorCandB_Event
                });
                sutBlockFourPrepositionsGroupC_CorBandA = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineBlockFourEntityDependencyPrepositionsGroupC_CorBandA_Event
                });


                sutBlockFourPrepositionsGroupD_AorBandCorD = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineBlockFourEntityDependencyPrepositionsGroupD_AorBandCorD_Event
                });

                sutBlockFourPrepositionsGroupD_AorCandBorD = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineBlockFourEntityDependencyPrepositionsGroupD_AorCandBorD_Event
                });

                sutBlockFourPrepositionsGroupD_AorDandBorC = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineBlockFourEntityDependencyPrepositionsGroupD_AorDandBorC_Event
                });

                sutFirstEntityIsSubclassOfQuantity = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyFirstEntityIsSubclassOfQuantityEvent
                });


                sutSecondEntityIsSubclassOfQuantity = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencySecondEntityIsSubclassOfQuantityEvent
                }); 


                sutNounAdjGroupOne = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounAdjEventNounGroupOne
                });                
                sutNounAdjGroupTwo = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounAdjEventNounGroupTwo
                });                
                sutNounAdjGroupThree = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounAdjEventNounGroupThree
                });                
                sutNounAdjGroupFour = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounAdjEventNounGroupFour
                });                


                sutNounAdjOnePreposition = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounAdjOnePrepositionEvent
                }); 
                                
                sutNounAdjTwoPrepositions = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounAdjTwoPrepositionEventNounGroupTwo
                });                
                sutNounAdjThreePrepositions = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounAdjThreePrepositionEventNounGroupThree
                });                
                sutNounAdjFourPrepositions = _$controller_('DefineEntityDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    defineEntityDependencyEvent: defineEntityDependencyNounAdjFourPrepositionEventNounGroupFour
                });
                

                 
            });
        });
        it('DefineEntityDependencyController should copy the state of incomming event', function() {
            expect(sut.object).toEqual(object);
            expect(sut.subject).toEqual(subject);
        });

        it('DefineEntityDependencyController create group 1 depending of the group of the subject', function() {

            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, [object.terms[0].name, entityGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, [object.terms[0].name, entityGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, [object.terms[0].name, entityGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, [object.terms[0].name, entityGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][4].text, [object.terms[0].name, entityGroupOne.terms[0].name]) });

            containsVariations(sutGroupOne.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_FIVE[1].text, [object.terms[0].name, entityGroupOne.terms[0].name, entityGroupOne.name, object.name]) });
            containsVariations(sutGroupOne.list.toArray(), variations); //check group 5 as well


            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, [object.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, [object.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, [object.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, [object.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][4].text, [object.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][0].text, [object.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][1].text, [object.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });

            containsVariations(sutGroupsOneAndThree.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create group 3 depending of the group of the subject', function() {

            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, [subject.terms[0].name, entityGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, [subject.terms[0].name, entityGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, [subject.terms[0].name, entityGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, [subject.terms[0].name, entityGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][4].text, [subject.terms[0].name, entityGroupOne.terms[0].name]) });

            containsVariations(sutGroupOneReverced.list.toArray(), variations);

            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, [subject.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, [subject.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, [subject.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, [subject.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[0][4].text, [subject.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][0].text, [subject.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP[2][1].text, [subject.terms[0].name, entityGroupsOneAndThree.terms[0].name]) });

            containsVariations(sutGroupsOneAndThreeReverced.list.toArray(), variations);

        });

        it('DefineEntityDependencyController creates right variations for block 2 only', function() {

            /*
            var etalonGroupA = Immutable.Set.of(vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[0][0].text, [entityPrepositionsGroupA.terms[0].name, entityPrepositionsGroupB_AandB.terms[0].name]));
            expect(sutPrepositionsGroupA.list.size).toEqual(etalonGroupA.size);
            expect(sutPrepositionsGroupA.list).toEqual(etalonGroupA);

            */


            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[0].text, [entityPrepositionsGroupB_AandB.terms[0].name, entityPrepositionsGroupB_AandB.prepositions[0].name, subject.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[1].text, [entityPrepositionsGroupB_AandB.terms[0].name, entityPrepositionsGroupB_AandB.prepositions[1].name, subject.terms[0].name]) });

            containsVariations(sutPrepositionsGroupB_AandB.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[2].connections[0].text, [entityPrepositionsGroupB_AorB.terms[0].name, entityPrepositionsGroupB_AorB.prepositions[0].name, entityPrepositionsGroupB_AorB.prepositions[1].name, subject.terms[0].name]) });

            containsVariations(sutPrepositionsGroupB_AorB.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[0].text, [entityPrepositionsGroupC_AorBandC.terms[0].name, entityPrepositionsGroupC_AorBandC.prepositions[0].name, entityPrepositionsGroupC_AorBandC.prepositions[1].name, subject.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[1].text, [entityPrepositionsGroupC_AorBandC.terms[0].name, entityPrepositionsGroupC_AorBandC.prepositions[2].name, subject.terms[0].name]) });

            var etalonGroupC_AorBandC = new Immutable.Set(variations);

            containsVariations(sutPrepositionsGroupC_AorBandC.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[4].connections[0].text, [entityPrepositionsGroupC_AorCandB.terms[0].name, entityPrepositionsGroupC_AorCandB.prepositions[0].name, entityPrepositionsGroupC_AorCandB.prepositions[2].name, subject.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[4].connections[1].text, [entityPrepositionsGroupC_AorCandB.terms[0].name, entityPrepositionsGroupC_AorCandB.prepositions[1].name, subject.terms[0].name]) });

            var etalonGroupC_AorCandB = new Immutable.Set(variations);
            containsVariations(sutPrepositionsGroupC_AorCandB.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[5].connections[0].text, [entityPrepositionsGroupC_CorBandA.terms[0].name, entityPrepositionsGroupC_CorBandA.prepositions[1].name, entityPrepositionsGroupC_CorBandA.prepositions[2].name, subject.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[5].connections[1].text, [entityPrepositionsGroupC_CorBandA.terms[0].name, entityPrepositionsGroupC_CorBandA.prepositions[0].name, subject.terms[0].name]) });

            containsVariations(sutPrepositionsGroupC_CorBandA.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[0].text, [entityPrepositionsGroupD_AorBandCorD.terms[0].name, entityPrepositionsGroupD_AorBandCorD.prepositions[0].name, entityPrepositionsGroupD_AorBandCorD.prepositions[1].name, subject.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[1].text, [entityPrepositionsGroupD_AorBandCorD.terms[0].name, entityPrepositionsGroupD_AorBandCorD.prepositions[2].name, entityPrepositionsGroupD_AorBandCorD.prepositions[3].name, subject.terms[0].name]) });

            containsVariations(sutPrepositionsGroupD_AorBandCorD.list.toArray(), variations);


            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[7].connections[0].text, [entityPrepositionsGroupD_AorCandBorD.terms[0].name, entityPrepositionsGroupD_AorCandBorD.prepositions[0].name, entityPrepositionsGroupD_AorCandBorD.prepositions[2].name, subject.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[7].connections[1].text, [entityPrepositionsGroupD_AorCandBorD.terms[0].name, entityPrepositionsGroupD_AorCandBorD.prepositions[1].name, entityPrepositionsGroupD_AorCandBorD.prepositions[3].name, subject.terms[0].name]) });

            containsVariations(sutPrepositionsGroupD_AorCandBorD.list.toArray(), variations);


            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[8].connections[0].text, [entityPrepositionsGroupD_AorDandBorC.terms[0].name, entityPrepositionsGroupD_AorDandBorC.prepositions[0].name, entityPrepositionsGroupD_AorDandBorC.prepositions[3].name, subject.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[8].connections[1].text, [entityPrepositionsGroupD_AorDandBorC.terms[0].name, entityPrepositionsGroupD_AorDandBorC.prepositions[1].name, entityPrepositionsGroupD_AorDandBorC.prepositions[2].name, subject.terms[0].name]) });

            containsVariations(sutPrepositionsGroupD_AorDandBorC.list.toArray(), variations);

        });        

        it('DefineEntityDependencyController creates right variations for block 2 of noun-adj relationships', function() {
            var variations = [];
            

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[0].connections[0].text, [entityNounAdjAdjNoOnePreposition.terms[0].name, entityNounAdjAdjNoOnePreposition.prepositions[0].name, entityNounAdjGroupOne.terms[0].name]) });

            containsVariations(sutNounAdjOnePreposition.list.toArray(), variations);
            
            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[0].text, [entityNounAdjAdjNoTwoPrepositions.terms[0].name, entityNounAdjAdjNoTwoPrepositions.prepositions[0].name,  entityNounAdjGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[1].text, [entityNounAdjAdjNoTwoPrepositions.terms[0].name, entityNounAdjAdjNoTwoPrepositions.prepositions[0].name,  entityNounAdjGroupOne.terms[0].name]) });
                    

            containsVariations(sutNounAdjTwoPrepositions.list.toArray(), variations);


            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[0].text, [entityNounAdjAdjNoThreePrepositions.terms[0].name, entityNounAdjAdjNoThreePrepositions.prepositions[0].name, entityNounAdjAdjNoThreePrepositions.prepositions[1].name, entityNounAdjGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[1].text, [entityNounAdjAdjNoThreePrepositions.terms[0].name, entityNounAdjAdjNoThreePrepositions.prepositions[2].name, entityNounAdjGroupOne.terms[0].name]) });


            containsVariations(sutNounAdjThreePrepositions.list.toArray(), variations);

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[0].text, [entityNounAdjAdjNoFourPrepositions.terms[0].name, entityNounAdjAdjNoFourPrepositions.prepositions[0].name, entityNounAdjAdjNoFourPrepositions.prepositions[1].name, entityNounAdjGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[1].text, [entityNounAdjAdjNoFourPrepositions.terms[0].name, entityNounAdjAdjNoFourPrepositions.prepositions[2].name, entityNounAdjAdjNoFourPrepositions.prepositions[3].name, entityNounAdjGroupOne.terms[0].name]) });

            containsVariations(sutNounAdjFourPrepositions.list.toArray(), variations);
        });

        it('DefineEntityDependencyController creates right variations for block 4 only', function() {

            /*
            var etalonGroupA = Immutable.Set.of(vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[0][0].text, [entityPrepositionsGroupA.terms[0].name, entityPrepositionsGroupB_AandB.terms[0].name]));
            expect(sutPrepositionsGroupA.list.size).toEqual(etalonGroupA.size);
            expect(sutPrepositionsGroupA.list).toEqual(etalonGroupA);

            */

            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[0].text, [entityPrepositionsGroupB_AandB.terms[0].name, entityPrepositionsGroupB_AandB.prepositions[0].name, object.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[1].connections[1].text, [entityPrepositionsGroupB_AandB.terms[0].name, entityPrepositionsGroupB_AandB.prepositions[1].name, object.terms[0].name]) });
            containsVariations(sutBlockFourPrepositionsGroupB_AandB.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[2].connections[0].text, [entityPrepositionsGroupB_AorB.terms[0].name, entityPrepositionsGroupB_AorB.prepositions[0].name, entityPrepositionsGroupB_AorB.prepositions[1].name, object.terms[0].name]) });
            containsVariations(sutBlockFourPrepositionsGroupB_AorB.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[0].text, [entityPrepositionsGroupC_AorBandC.terms[0].name, entityPrepositionsGroupC_AorBandC.prepositions[0].name, entityPrepositionsGroupC_AorBandC.prepositions[1].name, object.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3].connections[1].text, [entityPrepositionsGroupC_AorBandC.terms[0].name, entityPrepositionsGroupC_AorBandC.prepositions[2].name, object.terms[0].name]) });
            containsVariations(sutBlockFourPrepositionsGroupC_AorBandC.list.toArray(), variations);


            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[4].connections[0].text, [entityPrepositionsGroupC_AorCandB.terms[0].name, entityPrepositionsGroupC_AorCandB.prepositions[0].name, entityPrepositionsGroupC_AorCandB.prepositions[2].name, object.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[4].connections[1].text, [entityPrepositionsGroupC_AorCandB.terms[0].name, entityPrepositionsGroupC_AorCandB.prepositions[1].name, object.terms[0].name]) });
            containsVariations(sutBlockFourPrepositionsGroupC_AorCandB.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[5].connections[0].text, [entityPrepositionsGroupC_CorBandA.terms[0].name, entityPrepositionsGroupC_CorBandA.prepositions[1].name, entityPrepositionsGroupC_CorBandA.prepositions[2].name, object.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[5].connections[1].text, [entityPrepositionsGroupC_CorBandA.terms[0].name, entityPrepositionsGroupC_CorBandA.prepositions[0].name, object.terms[0].name]) });
            containsVariations(sutBlockFourPrepositionsGroupC_CorBandA.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[0].text, [entityPrepositionsGroupD_AorBandCorD.terms[0].name, entityPrepositionsGroupD_AorBandCorD.prepositions[0].name, entityPrepositionsGroupD_AorBandCorD.prepositions[1].name, object.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[6].connections[1].text, [entityPrepositionsGroupD_AorBandCorD.terms[0].name, entityPrepositionsGroupD_AorBandCorD.prepositions[2].name, entityPrepositionsGroupD_AorBandCorD.prepositions[3].name, object.terms[0].name]) });
            containsVariations(sutBlockFourPrepositionsGroupD_AorBandCorD.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[7].connections[0].text, [entityPrepositionsGroupD_AorCandBorD.terms[0].name, entityPrepositionsGroupD_AorCandBorD.prepositions[0].name, entityPrepositionsGroupD_AorCandBorD.prepositions[2].name, object.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[7].connections[1].text, [entityPrepositionsGroupD_AorCandBorD.terms[0].name, entityPrepositionsGroupD_AorCandBorD.prepositions[1].name, entityPrepositionsGroupD_AorCandBorD.prepositions[3].name, object.terms[0].name]) });
            containsVariations(sutBlockFourPrepositionsGroupD_AorCandBorD.list.toArray(), variations);

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[8].connections[0].text, [entityPrepositionsGroupD_AorDandBorC.terms[0].name, entityPrepositionsGroupD_AorDandBorC.prepositions[0].name, entityPrepositionsGroupD_AorDandBorC.prepositions[3].name, object.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[8].connections[1].text, [entityPrepositionsGroupD_AorDandBorC.terms[0].name, entityPrepositionsGroupD_AorDandBorC.prepositions[1].name, entityPrepositionsGroupD_AorDandBorC.prepositions[2].name, object.terms[0].name]) });
            containsVariations(sutBlockFourPrepositionsGroupD_AorDandBorC.list.toArray(), variations);
        });

        it('DefineEntityDependencyController create block 5 depending on the group of the object', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_FIVE[0].text, [object.name, entityQuantitySubclass.name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_FIVE[0].text, [entityQuantitySubclass.name, object.name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_FIVE[1].text, [object.terms[0].name, entityQuantitySubclass.terms[0].name, entityQuantitySubclass.name, object.name]) });

            var found = variationPresented(sutSecondEntityIsSubclassOfQuantity.list.toArray(), variations[0])

            expect(found).toBeTruthy();

            found = variationPresented(sutSecondEntityIsSubclassOfQuantity.list.toArray(), variations[1])
            expect(found).toBeTruthy();

            found = variationPresented(sutSecondEntityIsSubclassOfQuantity.list.toArray(), variations[2])
            expect(found).toBeTruthy();

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_FIVE[0].text, [entityQuantitySubclass.name, subject.name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_FIVE[0].text, [subject.name, entityQuantitySubclass.name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_FIVE[1].text, [entityQuantitySubclass.terms[0].name, subject.terms[0].name, subject.name, entityQuantitySubclass.name]) });

            found = variationPresented(sutFirstEntityIsSubclassOfQuantity.list.toArray(), variations[0])
            expect(found).toBeTruthy();

            found = variationPresented(sutFirstEntityIsSubclassOfQuantity.list.toArray(), variations[1])
            expect(found).toBeTruthy();

            found = variationPresented(sutFirstEntityIsSubclassOfQuantity.list.toArray(), variations[2])
            expect(found).toBeTruthy();
        });        


        it('DefineEntityDependencyController create block 5 depending on the group of the object', function() {
            var variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][0].text, [entityNounAdjAdjNoSyntax.terms[0].name, entityNounAdjGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][1].text, [entityNounAdjAdjNoSyntax.terms[0].name, entityNounAdjGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][2].text, [entityNounAdjAdjNoSyntax.terms[0].name, entityNounAdjGroupOne.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[0][3].text, [entityNounAdjAdjNoSyntax.terms[0].name, entityNounAdjGroupOne.terms[0].name]) });

            containsVariations(sutNounAdjGroupOne.list.toArray(), variations);

            expect(sutNounAdjGroupTwo.list.size).toEqual(0)

            variations = [];

            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][0].text, [entityNounAdjAdjNoSyntax.terms[0].name, entityNounAdjGroupThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][1].text, [entityNounAdjAdjNoSyntax.terms[0].name, entityNounAdjGroupThree.terms[0].name]) });
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[1][2].text, [entityNounAdjAdjNoSyntax.terms[0].name, entityNounAdjGroupThree.terms[0].name]) });

            containsVariations(sutNounAdjGroupThree.list.toArray(), variations);              

            variations = [];
            variations.push({ text: vsprintf(LANGUAGE.EN.NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP[2][0].text, [entityNounAdjAdjNoSyntax.terms[0].name, entityNounAdjGroupFour.terms[0].name]) });

            containsVariations(sutNounAdjGroupFour.list.toArray(), variations);            


        });        

        it('DefineEntityDependencyController should select connections on selected funtion called', function() {

            var element = {};
            sutGroupOneReverced.onElementSelected(element);

            expect(element.selected).toEqual(true);

            sutGroupOneReverced.onElementSelected(element);

            expect(element.selected).toEqual(false);

            sutGroupOneReverced.onElementSelected(element);

            expect(element.selected).toEqual(true);            
        });
    });
})();
