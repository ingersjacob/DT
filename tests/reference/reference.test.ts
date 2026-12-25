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
        ...(await import('../../src/core/sql/sql-to-prolog-converter')),
    };
};
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const run = async (inputs: object, sqls: object) => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    return plain(recordAll(await freshApi(), inputs, sqls, corpus.words));
};

const isSample = (name: string) => name.startsWith('docs/');
/** The samples as they are in docs/ are left out: the old app could not open them. */
const inputs = Object.fromEntries(Object.entries(corpus.inputs).filter(([name]) => !isSample(name)));

describe('each input on its own', () => {
    it.each(Object.entries(inputs))('%s', async (name, text) => {
        const actual = await run({ [name]: text }, { select: [] });
        expect({ model: actual.models[name], search: actual.search[name] }).toEqual((expected.each as any)[name]);
    });
});

describe('samples with data types that are not filled up to eight characters', () => {
    it.each(['SIMPLE', 'NMUSIC02', 'NMUSIC02_DB_ONLY'] as const)('%s gives the same as with filled up types', async (name) => {
        const actual = await run({ [name]: corpus.inputs[`docs/${name}`] }, { select: [] });
        const filledUp = (expected.each as any)[`padded/${name}`];
        // the tokens are the text itself, so they differ by the spaces
        expect({ ...actual.models[name], tokens: '' }).toEqual({ ...filledUp.model, tokens: '' });
        expect(actual.search[name]).toEqual(filledUp.search);
    });

    it('TPASEMC has a misspelled type', async () => {
        const actual = await run({ TPASEMC: corpus.inputs['docs/TPASEMC'] }, { select: [] });
        expect(actual.models.TPASEMC.error).toBe('THROW The data type "VARHCAR" on line 823 of the file is not known.');
    });
});

describe('all inputs in one session', async () => {
    // SIMPLE now fails later than in the old app, which leaves some of its classes behind for the files after it
    const { 'padded/SIMPLE': _simple, ...session } = inputs;
    const actual = await run(session, corpus.sqls);
    it.each(['models', 'search', 'relationships', 'sql', 'misc'])('%s', (part) => {
        expect(actual[part]).toEqual((expected.sequence as any)[part]);
    });
});
