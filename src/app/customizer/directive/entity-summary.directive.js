(function() {
    'use strict';

    /**
     *
     */

    angular.module('customizerApp')
        .directive('entitySummary', function resizer($window, $log, UtilsService) {

            function link(scope, element, attrs) {

                var vm = scope;
                scope.vm = vm;

                scope.getClassificationsParentName = function(classification) {
                    return UtilsService.getNameFromClassification(classification.parent);
                };

            }

            return {
                scope : {
                    entity : '='
                },
                restrict: 'E',
                templateUrl : 'app/customizer/directive/entity-summary.template.html',
                link: link

            };
        });
})();