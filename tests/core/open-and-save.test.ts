import { beforeEach, describe, expect, it, vi } from 'vitest';
import corpus from '../reference/corpus.json';

/** Opening a file and saving it must keep what the file says, also where the app has no phrase for it. */
const RELATIONSHIPS =
    /^(attribute|possesses|l[psgv]|t[psgd]|measured_by|counted_by|nom|cause|modal|acc|dat|comp|associate|refer|identify|name)\(/;

/** The statements that `matcher` selects, with entity names instead of the numbers, which change on saving. */
const statements = (text: string, matcher: RegExp) => {
    const names = new Map([...text.matchAll(/^description\(\$(e\d+)\$,\$(.*)\$\)\./gm)].map(([, id, name]) => [id, name]));
    return text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => matcher.test(line))
        .map((line) => line.replace(/\s/g, '').replace(/\$(e\d+)\$/g, (_match, id) => `<${names.get(id)}>`))
        .sort();
};

/** Samples from docs/ with their data types corrected, so that they can be opened. */
const sample = (name: 'NMUSIC02' | 'TPASEMC') => corpus.inputs[`padded/${name}`];

const load = async () => {
    vi.resetModules();
    const { A05Lexer } = await import('../../src/core/parsing/a05-lexer');
    const { A05Parser } = await import('../../src/core/parsing/a05-parser');
    const { ModelBuilder } = await import('../../src/core/parsing/model-builder');
    const { modelManager } = await import('../../src/core/services/model-manager');
    const { utilsService } = await import('../../src/core/services/utils');
    const { connectPorts } = await import('../../src/core/ports');
    const { DefineEntityDependencyDialog } = await import('../../src/dialogs/dependency-dialogs');
    const { on } = await import('../../src/core/events');
    const { CONSTANTS } = await import('../../src/core/data/constants');

    const saveTextFile = vi.fn();
    const notifyError = vi.fn();
    connectPorts({ saveTextFile, notifyError });
    on(CONSTANTS.APP.EVENT.CONNECTION_UPDATED, ({ object, subject, selections }: any) => {
        modelManager.updateRelationship(object, subject, selections);
    });

    return {
        modelManager,
        utilsService,
        saveTextFile,
        notifyError,
        open(text: string) {
            const lexer = new A05Lexer(text);
            lexer.process();
            const parser = new A05Parser(lexer.result);
            parser.process();
            const builder = new ModelBuilder(parser.result);
            builder.process();
            modelManager.setLanguageModel(builder.result.language.map((entity: any) => ({ entity })));
            return builder.result.language as any[];
        },
        save(): string {
            expect(utilsService.saveToFile('copy')).toBe(true);
            return saveTextFile.mock.lastCall![1];
        },
        dialog: (object: any, subject: any) => new DefineEntityDependencyDialog(object, subject, () => {}),
    };
};

const model = (...lines: string[]) =>
    ['gadget', 'phone', 'use']
        .flatMap((name, i) => {
            const n = i + 1;
            const [type, grammar] =
                name === 'use' ? ['verb', '$use$,$uses$,$used$,$used$,$using$'] : ['noun', `$${name}$,$${name}s$,$i$`];
            return [
                `category($t${n}$,$${type}$).`,
                `description($e${n}$,$${name}$).`,
                `image($e${n}$,$t${n}$).`,
                `subtype($e${n}$,$${name === 'use' ? 'event' : 'thing'}$).`,
                `syntax($t${n}$,[${grammar}]).`,
                `term($t${n}$,$${name}$).`,
            ];
        })
        .concat(lines)
        .join('\n') + '\n';

let app: Awaited<ReturnType<typeof load>>;
beforeEach(async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
    app = await load();
});

describe('opening and saving', () => {
    it.each(['NMUSIC02', 'TPASEMC'] as const)('keeps every relationship and frame of %s', (name) => {
        const text = sample(name);
        app.open(text);
        const saved = app.save();
        expect(statements(text, RELATIONSHIPS).length).toBeGreaterThan(20);
        expect(statements(saved, RELATIONSHIPS)).toEqual(statements(text, RELATIONSHIPS));
        expect(statements(saved, /^frame\(/)).toEqual(statements(text, /^frame\(/));
    });

    it.each([
        'frame($e1$,[$0$,22,0,0,0]).',
        'frame($e1$,[$0$,22,0,24,0]).',
        'frame($e1$,[$0$,22,24,0,0]).',
        'frame($e1$,[$0$,22,24,2,0]).',
        'frame($e1$,[$0$,22,24,2,48]).',
        'frame($e3$,[$ni$,0,0,0,0]).',
        'frame($e3$,[$npz$,22,0,0,0]).',
        'frame($e3$,[$npp$,22,0,24,0]).',
        'frame($e3$,[$nap$,22,0,0,0]).',
        'frame($e3$,[$nap$,22,0,24,0]).',
        'frame($e3$,[$naa$,22,0,0,0]).',
        'attribute(24,$e1$,$e2$).',
        'attribute(24,$e2$,$e1$).',
        'possesses($e2$,$e1$).',
        'lp(_00D4,$e1$,$e2$).',
        'nom($e3$,$e1$).',
    ])('keeps %s', (line) => {
        const text = model(line);
        app.open(text);
        expect(app.save()).toContain(`\n${line}\n`);
    });

    it('keeps both directions and several prepositions between the same entities', () => {
        const lines = [
            'attribute(22,$e1$,$e2$).',
            'attribute(24,$e1$,$e2$).',
            'frame($e1$,[$0$,22,0,24,0]).',
            'possesses($e1$,$e2$).',
            'possesses($e2$,$e1$).',
        ];
        const text = model(...lines);
        app.open(text);
        const saved = app.save();
        for (const line of lines) expect(saved.split('\n').filter((other) => other === line)).toEqual([line]);
    });
});

describe('the relationship dialog after opening a file', () => {
    it('shows and keeps the same relationships whichever entity is dragged', () => {
        const lines = ['lp(_00D4,$e1$,$e2$).', 'possesses($e1$,$e2$).'];
        const [gadget, phone] = app.open(model(...lines));
        const dialog = app.dialog(phone, gadget);
        expect(dialog.isDeleteEnabled).toBe(true);
        expect(dialog.selections.map(({ text }) => text)).toEqual(['What does the gadget have? phone']);
        dialog.onElementSelected(dialog.relationships.find(({ text }) => text === 'What does the phone have? gadget'));
        dialog.onOkPressed();

        const saved = app.save();
        for (const line of [...lines, 'possesses($e2$,$e1$).']) expect(saved).toContain(line);
    });

    it('saves a new relationship in the direction that was chosen', () => {
        const [gadget, phone] = app.open(model());
        const choose = (dialog: ReturnType<typeof app.dialog>, text: string) => {
            dialog.onElementSelected(dialog.relationships.find((relationship) => relationship.text === text));
            dialog.onOkPressed();
        };
        choose(app.dialog(phone, gadget), 'What does the gadget have? phone');
        choose(app.dialog(gadget, phone), 'What does the phone have? gadget');

        const saved = app.save();
        expect(saved).toContain('possesses($e1$,$e2$).');
        expect(saved).toContain('possesses($e2$,$e1$).');
    });

    it('keeps relationships it cannot show, and changes only what was clicked', () => {
        const [gadget, phone] = app.open(model('lp(_00D4,$e1$,$e2$).', 'possesses($e1$,$e2$).', 'possesses($e2$,$e1$).'));
        const dialog = app.dialog(gadget, phone);
        expect(dialog.selections.map(({ text }) => text)).toEqual([
            'What does the gadget have? phone',
            'What does the phone have? gadget',
        ]);
        dialog.onElementSelected(dialog.selections[0]);
        dialog.onOkPressed();

        const saved = app.save();
        expect(saved).toContain('lp(_00D4,$e1$,$e2$).');
        expect(saved).toContain('possesses($e2$,$e1$).');
        expect(saved).not.toContain('possesses($e1$,$e2$).');
    });
});

it('shows a message when saving fails', () => {
    app.modelManager.setDBModel([{ entity: null }]);
    expect(app.utilsService.saveToFile('broken')).toBe(false);
    expect(app.saveTextFile).not.toHaveBeenCalled();
    expect(app.notifyError).toHaveBeenCalledOnce();
    expect(app.notifyError.mock.calls[0]).toEqual([expect.stringContaining('could not be saved'), 'Not saved']);
});
