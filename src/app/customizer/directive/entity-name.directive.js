(function() {
    'use strict';

    /**
     *
     */

    angular.module('customizerApp')
        .directive('entityName', function resizer($window, $log, ModelManager) {

            function link(scope, element, attrs) {

                scope.name = scope.entity.name;

                scope.isNameExists = false;

                scope.onNameChanged = function() {
                    var result = ModelManager.findLanguageEntityByNameInExistingEntityAndBasicClasses(scope.name);

                    scope.isNameExists = angular.isDefined(result);

                    if (!scope.isNameExists) {
                        scope.entity.name = scope.name;
                    } else {
                        scope.entity.name = null;
                    }
                };
 
            }

            return {
                scope : {
                    entity : '='
                },
                restrict: 'E',
                link : link,
                templateUrl : 'app/customizer/directive/entity-name.template.html'
            };
        });
})();