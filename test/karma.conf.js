'use strict';

module.exports = function (config) {

    config.set({
	basePath: '..',

	files: [], // Configured in a gulp task

	autoWatch: false,

	singleRun: true,

	reporters: [
	    //'progress',
	    'junit',
	    'spec',
	    'coverage'
	],

  jsonFixturesPreprocessor: {
    variableName: '__json__'
  },

	preprocessors: {
	    // source files, that you wanna generate coverage for
	    // do not include tests or libraries
	    // (these files will be instrumented by Istanbul)
	    'src/app/**/*.js': ['coverage'],
    	'test/fixtures/*.json': ['json_fixtures']
	},

	coverageReporter: {
	    type : 'html',
	    dir : 'test/coverage/',
	    subdir: '.',
	    reporters: [
		{ type: 'html', subdir: '.' },
		{ type: 'text-summary', subdir: '.', file: 'text-summary.txt' },
	    ]
	},

	junitReporter: {
	    outputDir: 'test/results/junit',
	    suite: 'unit'
	},

	frameworks: ['jasmine', 'fixture'],

	browsers: ['PhantomJS'],

	plugins: [
	    'karma-junit-reporter',
	    'karma-phantomjs-launcher',
	    'karma-chrome-launcher',
	    'karma-jasmine',
	    'karma-spec-reporter',
	    'karma-coverage',
        'karma-fixture',
    	'karma-json-fixtures-preprocessor'
	],

	colors: process.env.WINDIR ? true : false
    });

};
