import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Which layers a layer must not import from. This keeps the logic usable without the current UI. */
const boundary = (layer, forbidden, packages = []) => ({
    files: [`src/${layer}/**`],
    rules: {
        'no-restricted-imports': [
            'error',
            {
                patterns: [
                    ...forbidden.map((name) => ({
                        group: [`**/${name}/**`],
                        message: `src/${layer} must not depend on src/${name}.`,
                    })),
                    ...packages.map((name) => ({ group: [name], message: `src/${layer} must not depend on ${name}.` })),
                ],
            },
        ],
    },
});

const REACT = ['react', 'react-dom', 'react-dom/*'];
const D3 = ['d3-*'];

export default tseslint.config(
    { ignores: ['dist', 'src/core/vendor', 'test-results', 'playwright-report'] },
    js.configs.recommended,
    tseslint.configs.recommended,
    {
        linterOptions: { reportUnusedDisableDirectives: 'error' },
        rules: {
            // The model classes were ported from untyped JavaScript and are still loosely typed.
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
            'prefer-const': ['error', { destructuring: 'all' }],
        },
    },
    boundary('core', ['dialogs', 'canvas', 'app', 'ui'], [...REACT, ...D3]),
    boundary('dialogs', ['canvas', 'app', 'ui'], [...REACT, ...D3]),
    boundary('canvas', ['dialogs', 'app', 'ui'], REACT),
    boundary('app', ['ui'], REACT),
    {
        // Ported from the old JavaScript as it was. Rewriting it only for style could change what it does.
        files: ['src/core/**', 'src/canvas/**', 'src/dialogs/entity-*.ts', 'src/dialogs/*-form.ts'],
        rules: {
            'no-useless-assignment': 'off',
            'no-useless-escape': 'off',
            'no-var': 'off',
            'prefer-const': 'off',
            'prefer-rest-params': 'off',
            '@typescript-eslint/no-this-alias': 'off',
            '@typescript-eslint/no-unused-expressions': 'off',
            '@typescript-eslint/no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }],
        },
    },
    {
        // Tests moved from the old app as they were, and the recorder that also has to run in it.
        files: ['tests/unit/*.js', 'tests/reference/record.js'],
        languageOptions: { globals: { ...globals.browser, ...globals.node } },
        rules: {
            'no-redeclare': 'off',
            'no-self-assign': 'off',
            'no-undef': 'off',
            'no-unexpected-multiline': 'off',
            'no-useless-assignment': 'off',
            'no-var': 'off',
            'prefer-const': 'off',
            '@typescript-eslint/no-unused-vars': 'off',
        },
    },
);
