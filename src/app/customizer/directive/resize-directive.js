(function() {
    'use strict';

    /**
     *
     */

    angular.module('customizerApp')
        .directive('resizer', function resizer($window, $log) {

            function link(scope, element, attrs) {

                scope.height = $window.innerHeight;
                scope.topOffset = parseInt(attrs.topOffset);
                $log.debug('resize ');


                angular.element($window).bind('resize', function() {


                    scope.height = $window.innerHeight;
                    var newHeight = (scope.height - scope.topOffset);

                    $log.debug('Setting new height on element, height :  ' + scope.height + ', offset : ' + scope.topOffset);
                    $log.debug('Setting new height on element :  ' + newHeight);

                    element.css('height', newHeight  + 'px');

                    // manuall $digest required as resize event
                    // is outside of angular
                    scope.$digest();
                });

 

            }

            return {
              

                link: link

            };
        });
})();