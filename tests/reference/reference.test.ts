import { describe, expect, it, vi } from 'vitest';
import corpus from './corpus.json';
import expected from './expected.json';
// @ts-expect-error plain script: the same file recorded the old application in a browser
import { recordAll } from './record.js';

/**
 * Compares the core with output recorded from the original AngularJS application (see README.md here).
 * Modules are reloaded per run because the class tree and parser state are shared and change over time.
 */
const freshApi = async () => {
    vi.resetModules();
    const { LANGUAGE } = await import('../../src/core/data/language');
    const { modelManager } = await import('../../src/core/services/model-manager');
    const { utilsService } = await import('../../src/core/services/utils');
    const { relationshipService } = await import('../../src/core/services/relationships');
    return {
        LANGUAGE,
        ModelManager: modelManager,
        UtilsService: utilsService,
        RelationshipService: relationshipService,
        EntitiesModel: class {
            constructor(
                public languageModel: any,
                public relationships: any,
            ) {}
        },
        ...(await import('../../src/core/parsing/a05-lexer')),
        ...(await import('../../src/core/parsing/a05-parser')),
        ...(await import('../../src/core/parsing/a05-builder')),
        ...(await import('../../src/core/parsing/model-builder')),
        ...(await import('../../src/core/model/entity')),
        ...(await import('../../src/core/model/term')),
        ...(await import('../../src/core/model/classification')),
        ...(await import('../../src/core/sql/sql-lexer')),
        ...(await import('../../src/core/sql/sql-parser')),
        ...(await import('../../src/core/sql/sql-to-prolog-converter')),
    };
};
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const run = async (inputs: object, sqls: object) => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    return plain(recordAll(await freshApi(), inputs, sqls, corpus.words));
};

describe('each input on its own', () => {
    it.each(Object.entries(corpus.inputs))('%s', async (name, text) => {
        const actual = await run({ [name]: text }, { select: [], ddl: [] });
        expect({ model: actual.models[name], search: actual.search[name] }).toEqual((expected.each as any)[name]);
    });
});

describe('all inputs in one session', async () => {
    const actual = await run(corpus.inputs, corpus.sqls);
    it.each(['models', 'search', 'relationships', 'sql', 'ddl', 'misc'])('%s', (part) => {
        expect(actual[part]).toEqual((expected.sequence as any)[part]);
    });
});
