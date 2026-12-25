import { readFileSync } from 'node:fs';
import { beforeEach, describe, it, vi } from 'vitest';
import * as collections from '../../src/core/lib/collections';
import { formatDate, formatTime, vsprintf } from '../../src/core/lib/format';
import { copy, equals, isDefined } from '../../src/core/lib/objects';

/**
 * Lets the unit tests of the old AngularJS app run against the new code with their assertions unchanged.
 *
 * The old tests ask for services with `inject`, build dialogs with `$controller` and tabs with `$compile`,
 * and use Jasmine spies. This file translates those calls. New tests should import what they need instead.
 */

const load = async () => ({
    ...(await import('../../src/core/data/constants')),
    ...(await import('../../src/core/data/language')),
    ...(await import('../../src/core/data/irregular')),
    ...(await import('../../src/core/events')),
    ...(await import('../../src/core/ports')),
    ...(await import('../../src/core/runtime')),
    ...(await import('../../src/core/model/classification')),
    ...(await import('../../src/core/model/column')),
    ...(await import('../../src/core/model/entity')),
    ...(await import('../../src/core/model/table')),
    ...(await import('../../src/core/model/term')),
    ...(await import('../../src/core/parsing/a05-builder')),
    ...(await import('../../src/core/parsing/a05-lexer')),
    ...(await import('../../src/core/parsing/a05-parser')),
    ...(await import('../../src/core/parsing/abstract-state-machine')),
    ...(await import('../../src/core/parsing/model-builder')),
    ...(await import('../../src/core/services/model-manager')),
    ...(await import('../../src/core/services/object-utils')),
    ...(await import('../../src/core/services/utils')),
    ...(await import('../../src/core/sql/sql-lexer')),
    ...(await import('../../src/core/sql/sql-parser')),
    ...(await import('../../src/core/sql/sql-to-prolog-converter')),
    ...(await import('../../src/canvas/language-entity')),
    ...(await import('../../src/canvas/db-table')),
    ...(await import('../../src/dialogs/dependency-dialogs')),
    ...(await import('../../src/dialogs/entity-dialog')),
    ...(await import('../../src/dialogs/project-dialogs')),
    ...(await import('../../src/dialogs/table-dialogs')),
    ...(await import('../../src/dialogs/entity-class')),
    ...(await import('../../src/dialogs/entity-syntax')),
    ...(await import('../../src/dialogs/entity-terms')),
    ...(await import('../../src/dialogs/noun-form')),
    ...(await import('../../src/dialogs/verb-form')),
    ...(await import('../../src/dialogs/adjective-form')),
});

type App = Awaited<ReturnType<typeof load>>;

let services: Record<string, any>;

/** An AngularJS scope: here only something that can hold values, send events and settle watches. */
class Scope {
    [key: string]: any;

    constructor(private app: App) {}

    $new() {
        return new Scope(this.app);
    }
    $digest() {
        this.app.rootWatches.settle();
    }
    $apply() {
        this.$digest();
    }
    $on() {}
    $broadcast(_event: string, ..._args: unknown[]) {}
}

class DefineTableDependencyEvent {
    constructor(
        public object: any,
        public subject: any,
        public from?: any,
        public to?: any,
        public isJoin?: boolean,
        public isInclusion?: boolean,
        public type?: string,
    ) {}
}

class DefineEntityDependencyEvent {
    constructor(
        public object: any,
        public subject: any,
    ) {}
}

class EntitiesModel {
    constructor(
        public languageModel: any,
        public relationships: any,
    ) {}
}

/** Gives `target` the names the old app used for the same things. */
function alias(target: any, names: Record<string, () => unknown>) {
    for (const [name, get] of Object.entries(names)) {
        Object.defineProperty(target, name, { get, configurable: true });
    }
    return target;
}

function createDialog(app: App, name: string, locals: any) {
    const close = (...args: any[]) => locals.$uibModalInstance?.close(...args);
    // The old dialogs sent events through the scope they were given.
    for (const event of Object.values(app.CONSTANTS.APP.EVENT) as string[]) {
        app.on(event, (...args) => locals.$rootScope?.$broadcast(event, ...args));
    }

    switch (name) {
        case 'NewProjectController':
            return new app.NewProjectDialog(close);
        case 'SaveAsController':
            return new app.SaveAsDialog(close);
        case 'DefineColumnInformationController':
            return new app.DefineColumnInformationDialog(locals.column, close);
        case 'DefineDependencyController': {
            const event = locals.defineTableDependencyEvent;
            const dialog = new app.DefineDependencyDialog(event, close);
            return alias(dialog, { object: () => event.object, subject: () => event.subject });
        }
        case 'DefineEntityDependencyController': {
            const event = locals.defineEntityDependencyEvent;
            const dialog = new app.DefineEntityDependencyDialog(event.object, event.subject, close);
            return alias(dialog, { list: () => ({ toArray: () => dialog.relationships }) });
        }
        case 'AddEntityController': {
            const dialog = new app.EntityDialog(locals.entity, close, app.rootWatches);
            return alias(dialog, {
                entityIsNotPrefilled: () => () => dialog.hasNoName(),
                isSyntaxDisabled: () => () => dialog.isTabDisabled('syntax'),
                isSQLDisabled: () => () => dialog.isTabDisabled('sql'),
                isNameSelected: () => () => dialog.selected === 'name',
                isSummarySelected: () => () => dialog.selected === 'summary',
                selectName: () => () => dialog.selectTab('name'),
                selectClass: () => () => dialog.selectTab('class'),
                selectSyntax: () => () => dialog.selectTab('syntax'),
            });
        }
        default:
            throw new Error(`No dialog for ${name}`);
    }
}

function createTab(app: App, html: string, scope: any) {
    const watches = app.rootWatches.child();
    const create: Record<string, () => any> = {
        'entity-class': () => app.createEntityClass(scope.entity, watches),
        'entity-syntax': () => app.createEntitySyntax(scope.entity, watches),
        'entity-terms': () => app.createEntityTerms(scope.entity, watches),
        'entity-name': () => new app.EntityName(scope.entity),
        'noun-term': () => app.createNounForm(() => scope.noun, watches),
        'verb-term': () => app.createVerbForm(() => scope.verb),
        'adjective-term': () => app.createAdjectiveForm(() => scope.adjective),
    };
    const tab = create[/<([a-z-]+)/.exec(html)![1]]();
    alias(tab, {
        UtilsService: () => app.utilsService,
        $digest: () => () => app.rootWatches.settle(),
        $apply: () => () => app.rootWatches.settle(),
    });
    return { isolateScope: () => tab };
}

const createServices = (app: App) => ({
    ...app,
    ModelManager: app.modelManager,
    UtilsService: app.utilsService,
    ObjectUtilsService: app.objectUtilsService,
    AbstractStateMachine: app.AbstractStateMachine,
    DefineTableDependencyEvent,
    DefineEntityDependencyEvent,
    EntitiesModel,
    $rootScope: new Scope(app),
    $controller: (name: string, locals: any) => createDialog(app, name, locals),
    $compile: (html: string) => (scope: any) => createTab(app, html, scope),
    $templateCache: { put() {} },
    $log: console,
});

/** Calls `callback` with the services its parameters name, like AngularJS: `_Name_` and `Name` are the same. */
function inject(callback: (...args: any[]) => void) {
    const parameters = /\(([^)]*)\)/.exec(callback.toString())![1];
    const names = parameters.split(',').map((name) => name.trim().replace(/^_(.*)_$/, '$1'));
    const missing = names.filter((name) => !(name in services));
    if (missing.length > 0) {
        throw new Error(`Not in the new app: ${missing.join(', ')}`);
    }
    callback.apply(
        globalThis,
        names.map((name) => services[name]),
    );
}

/** A Jasmine spy: unlike Vitest's, it does nothing unless told otherwise. */
function spyOn(target: any, name: string) {
    const spy = vi.fn();
    target[name] = spy;
    return Object.assign(spy, { and: { returnValue: (value: unknown) => spy.mockReturnValue(value) } });
}

const fixture = {
    setBase() {},
    load: (name: string) => JSON.parse(readFileSync(`tests/fixtures/${name}`, 'utf8')),
};

const moment = (date = new Date()) => ({
    format: (pattern: string) => (pattern.startsWith('Y') ? formatDate(date) : formatTime(date)),
});

Object.assign(globalThis, {
    inject,
    spyOn,
    fixture,
    moment,
    vsprintf,
    _: collections,
    angular: { copy, equals, isDefined, noop() {} },
    jasmine: { createSpy: () => vi.fn() },
    xit: it.skip,
    xdescribe: describe.skip,
});

// Every test starts with new copies of all modules, as every old test started with a new app.
beforeEach(async () => {
    vi.resetModules();
    const app = await load();
    app.connectPorts({
        notifyError() {},
        notifyWarning() {},
        notifySuccess() {},
        confirm: async () => true,
        saveTextFile: () => (globalThis as any).window?.saveAs?.(),
    });
    services = createServices(app);
});
