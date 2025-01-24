(function() {
    'use strict';

    /**
     *  Single selection list of elements.
     *  @elements an array of elements to show 
     *  @selections an array of elements to show as selected
     *  @selectable property of possibility to select element of list
     *  @onSelect function that will be called when an element selected from the list
     *  @removable property of possibility to remove element from list
     *  @onRemove function that will be called when an element removed from the list
     *  @presentation function of custom element presentation handling
     *  @rule a function that shows if an element is activated. Ifnot presented default will be used
     */

    angular.module('customizerApp')
        .directive('selectList', function resizer($window, $log) {

            function link(scope, element, attrs) {

                var vm = scope;

                var selectable = vm.selectable === undefined ? true : vm.selectable;
                /**
                *   Empty selections container will be used if no input container presented 
                */
                var selectedElements = scope.selections || [];

                vm.onElementClicked = function(element) {

                    if (!selectable) {
                        return;
                    }

                    if (vm.onSelect) {
                        vm.onSelect(element);
                    }                    
                    var removed = _.remove(selectedElements, function(selected) {
                        return selected === element;

                    });


                    if (removed.length === 0) {
                        selectedElements.push(element);
                    }


                };

                vm.onElementDblClicked = function (element) {
                    if (!vm.dblClick) {
                        return;
                    }
                    vm.dblClick({item: element});
                };

                /**
                *   Shows if currentelement is selected in the list. 
                *   // NOTE : this function will be called by Angular in a cycle which
                *   // using of a hash table instead of a list could be a good idea for perfomance. 
                *   @return true if element is in the list of selected elements, false otherwise
                */
                vm.isActive = function(element) {

                    if (vm.rule) {
                        return vm.rule(element);
                    }
                    return _.find(selectedElements, function(e) {
                        return e === element;
                    });
                };

                vm.onRemoveClicked = function(element) {

                    if (vm.onRemove) {
                        return vm.onRemove(element);
                    }

                    _.remove(vm.elements, function(selected) {
                        return selected === element;
                    });
                };

                vm.objectPresentation = function(element) {

                    if (vm.presentation){
                        return vm.presentation(element);
                    }

                    return element;
                };

                scope.vm = vm;

            }

            return {
                scope : {
                    elements : '=',
                    selections : '=',
                    selectable : '=',
                    onSelect : '=',
                    removable : '=',
                    onRemove : '=',
                    presentation : '=',
                    rule : '=',
                    dblClick : '&'
                },
                restrict: 'E',
                templateUrl : 'app/customizer/directive/select-list.template.html',
                link: link

            };
        });
})();