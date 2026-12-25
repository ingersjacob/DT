// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Customizer } from '../../src/app/customizer';
import { CONSTANTS } from '../../src/core/data/constants';
import { LANGUAGE } from '../../src/core/data/language';
import { emit } from '../../src/core/events';
import { Entity } from '../../src/core/model/entity';
import { connectPorts } from '../../src/core/ports';
import { modelManager } from '../../src/core/services/model-manager';
import { utilsService } from '../../src/core/services/utils';
import { getDialogs } from '../../src/dialogs/dialogs';

// Ported by hand from the old customizer.controller.test.js, but with real diagrams instead of a fake d3.

const EVENT = CONSTANTS.APP.EVENT;
const { NOUN, VERB, ADJECTIVE } = LANGUAGE.WORD_TYPE;

const notifyError = vi.fn();
let customizer: Customizer;
let detach: () => void;

/** jsdom does not measure SVG text or watch sizes. */
const addMissingBrowserFeatures = () => {
    (window.SVGElement.prototype as any).getBBox = () => ({ x: 0, y: 0, width: 50, height: 20 });
    window.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
    };
};

beforeEach(() => {
    addMissingBrowserFeatures();
    notifyError.mockClear();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    connectPorts({ notifyError, notifyWarning() {}, notifySuccess() {}, saveTextFile() {}, confirm: async () => true });
    modelManager.setLanguageModel([]);
    modelManager.setFileName(undefined);
    customizer = new Customizer();
    const [menu, model, db] = ['nav', 'div', 'div'].map((tag) => document.body.appendChild(document.createElement(tag)));
    detach = customizer.attach(menu, model, db);
});

afterEach(() => {
    getDialogs().forEach((dialog) => dialog.close());
    detach();
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

const addEntity = (entity: Entity) => {
    modelManager.setSelectedEntity(entity);
    emit(EVENT.ENTITY_ADDED);
};

describe('modes', () => {
    it('starts in database mode', () => {
        expect(customizer.isDBMode()).toBe(true);
        expect(customizer.isModelMode()).toBe(false);
    });

    it('switches to language mode and back', () => {
        customizer.switchToModelMode();
        expect(customizer.isDBMode()).toBe(false);
        expect(customizer.isModelMode()).toBe(true);

        customizer.switchToDBMode();
        expect(customizer.isDBMode()).toBe(true);
        expect(customizer.isModelMode()).toBe(false);
    });
});

describe('saving', () => {
    it('asks for a name when the project has none', () => {
        const saveToFile = vi.spyOn(utilsService, 'saveToFile').mockImplementation(() => true);
        customizer.save();
        expect(getDialogs().map((dialog) => dialog.kind)).toEqual(['saveAs']);
        expect(saveToFile).not.toHaveBeenCalled();
    });

    it('saves directly when the project has a name', () => {
        const saveToFile = vi.spyOn(utilsService, 'saveToFile').mockImplementation(() => true);
        modelManager.setFileName('somefile');
        customizer.save();
        expect(getDialogs()).toEqual([]);
        expect(saveToFile).toHaveBeenCalledWith('somefile');
    });
});

describe('search', () => {
    it.each([
        ['database', CONSTANTS.APP.DB_MODE, true],
        ['language', CONSTANTS.APP.MODEL_MODE, false],
    ])('shows everything again for an empty query in %s mode', (_name, mode, isDb) => {
        const db = vi.spyOn(modelManager, 'activateAllDbEntities').mockImplementation(() => {});
        const model = vi.spyOn(modelManager, 'activateAllModelEntities').mockImplementation(() => {});
        const byName = vi.spyOn(modelManager, 'activateEntityByNameOrTermName').mockImplementation(() => []);
        customizer.mode = mode;
        customizer.query = '';
        customizer.search();
        expect(db).toHaveBeenCalledTimes(isDb ? 1 : 0);
        expect(model).toHaveBeenCalledTimes(isDb ? 0 : 1);
        expect(byName).not.toHaveBeenCalled();
    });
});

describe('files', () => {
    it('puts the file name in the page title', () => {
        emit(EVENT.FILE_READ, 'somefile.a05', 'not a model');
        expect(document.title).toBe('Web Customizer : somefile.a05');
    });

    it.each([
        ['file.a05', 'file'],
        ['file.file.jpg', 'file.file'],
        ['file file      more file.ext', 'file file      more file'],
        ['file', 'file'],
    ])('names the project after %j without its extension', (filename, expected) => {
        emit(EVENT.FILE_READ, filename, 'not a model');
        expect(modelManager.getFileName()).toBe(expected);
    });

    it('shows a message when a file cannot be read', () => {
        emit(EVENT.FILE_READ, 'somefile.a05', '');
        expect(notifyError).toHaveBeenCalledOnce();
    });

    it('clears the language model and the title for a new project', () => {
        ['e0', 'e1', 'e2'].forEach((name) => addEntity(new Entity(name)));
        document.title = 'Web Customizer : filename.a05';
        expect(modelManager.getLanguageModel()).toHaveLength(3);

        emit(EVENT.DB_MODEL_INITIALIZED, []);
        expect(modelManager.getLanguageModel()).toEqual([]);
        expect(document.title).toBe('Web Customizer');
    });
});

describe('connections', () => {
    it('adds a new entity to the language model', () => {
        const entity = new Entity('hello');
        addEntity(entity);
        expect(modelManager.getLanguageModel()[0].entity).toBe(entity);
    });

    it('removes a connection between two tables', () => {
        const object = { entity: { name: 'name1' }, removeConnection: vi.fn() };
        const subject = { entity: { name: 'name2' }, removeConnection: vi.fn() };
        modelManager.setDBModel([object, subject]);
        emit(EVENT.CONNECTION_REMOVED, {
            object: object.entity,
            subject: subject.entity,
            from: { name: 'from' },
            to: { name: 'to' },
        });
        expect(object.removeConnection).toHaveBeenCalledWith(subject, 'from', 'to');
    });

    const entity = (name: string, { type, isClassified = true }: { type?: string; isClassified?: boolean } = {}) => {
        const created: any = new Entity(name);
        if (isClassified) {
            created.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS,
            });
        }
        if (type) {
            created.terms.push({ name, type });
        }
        return created;
    };
    const product = entity('product', { type: NOUN });
    const closure = entity('closure', { type: NOUN });
    const verb = entity('verb', { type: VERB });
    const adjective = entity('adjective', { type: ADJECTIVE });
    const unclassified = entity('unclassified', { type: NOUN, isClassified: false });
    const withoutTerm = entity('withoutTerm');
    const properName = entity('properName', { type: LANGUAGE.WORD_TYPE.PROPER_NAME });

    it.each([
        [product, closure, true],
        [product, unclassified, false],
        [product, withoutTerm, true],
        [withoutTerm, withoutTerm, true],
        [adjective, withoutTerm, false],
        [verb, withoutTerm, false],
        [product, properName, false],
        [adjective, verb, false],
        [adjective, adjective, false],
        [product, verb, true],
        [product, adjective, true],
    ])('decides whether $name and the next entity can be connected (case %#)', (a, b, isConnectable) => {
        expect(customizer.findConnectionProblem(a, b) === undefined).toBe(isConnectable);
        expect(customizer.findConnectionProblem(b, a) === undefined).toBe(isConnectable);
    });

    it('opens the dependency dialog when a table is dropped on another', () => {
        const table = (name: string) => ({ entity: { name, columns: [] } });
        emit(EVENT.ENTITY_DRAGGED_AND_DROPPED, { object: table('a'), subject: table('b') });
        expect(getDialogs().map((dialog) => dialog.kind)).toEqual(['defineDependency']);
    });

    it('explains why two entities cannot be connected', () => {
        customizer.switchToModelMode();
        emit(EVENT.ENTITY_DRAGGED_AND_DROPPED, { object: { entity: product }, subject: { entity: unclassified } });
        expect(getDialogs()).toEqual([]);
        expect(notifyError).toHaveBeenCalledOnce();
    });
});
