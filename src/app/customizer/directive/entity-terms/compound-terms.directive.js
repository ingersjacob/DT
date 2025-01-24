(function() {
  'use strict';

  /**
   * Directive for display compound terms
   */

  var module = angular.module('customizerApp');
  module.directive('compoundTerms', compoundTermDirective);

  function compoundTermDirective($compile) {

    function link(scope, element, attrs) {
      var initCompoundTerms = function () {
        if (scope.terms && scope.terms.length > 0) {
          for (var index = 0; index < scope.terms.length; index++) {
            var term = scope.terms[index];
            var template = getTemplate(term.type, index);
            if(template) {
              element.append(template);
            }
          }
          $compile(element.contents())(scope);
        }
      };

      function clearTerms() {
        element.empty('compound-terms');
      }

      //initCompoundTerms();

      scope.$watch('terms', function (newValue, oldValue) {
        if (newValue === oldValue) {
          return;
        }
        clearTerms();
        initCompoundTerms();

      });

      scope.$on('$destroy', function () {
        clearTerms();
      })
    }

    function getTemplate(type, index) {
      switch (type) {
        case 'noun': {
         return '<noun-term noun-name="terms[' + index + '].name" noun-grammar="terms[' + index + '].grammar"></noun-term>';
        }
        case 'verb': {
          return '<verb-term verb-name="terms[' + index + '].name" verb-grammar="terms[' + index + '].grammar"></verb-term>';
        }
        case 'adj': {
          return '<adjective-term adjective-name="terms[' + index + '].name" adjective-grammar="terms[' + index + '].grammar"></adjective-term>';
        }
        default: {
          console.log(type + ' is not exist for term template');
        }
      }
    }

    return {
      restrict : 'E',
      scope: {
        terms: '='
      },
      link : link
    };
  }

})();