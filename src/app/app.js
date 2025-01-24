(function () {
    'use strict';

    // This is the only file that may contain several (config/run/global) components
    /*eslint-disable angular/component-limit */

    angular.module('customizerApp',
    ['ui.bootstrap', 'treeControl', 'ngAnimate', 'toastr', 'pascalprecht.translate', 'ngSanitize'])
    .config(function ($logProvider) {
        // Enable/disable calls to $log.debug
        $logProvider.debugEnabled(false);
    })
    .config(function ($compileProvider) {
        // false: ~10-20% performance increase on views with a lot of bindings
        // true: required for Chrome plugin ng-inspector
        $compileProvider.debugInfoEnabled(true);
    })
    .config(function($translateProvider) {
        // Our translations will go in here
        $translateProvider.useStaticFilesLoader({
            prefix: '/app/translations/',
            suffix: '.json'
        });
        $translateProvider.preferredLanguage('en');
        $translateProvider.useSanitizeValueStrategy('sanitize');
    });
})();