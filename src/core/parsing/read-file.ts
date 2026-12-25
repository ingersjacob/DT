import { LANGUAGE } from '../data/language';
import { Classification } from '../model/classification';
import { modelManager } from '../services/model-manager';
import { A05Lexer } from './a05-lexer';
import { A05Parser } from './a05-parser';
import { ModelBuilder } from './model-builder';

/** The predefined classes, without the classes that entities add below them. */
function predefinedClasses(): Set<any> {
    const found = new Set<any>();
    const add = (item: any) => {
        if (item && !(item instanceof Classification) && !found.has(item)) {
            found.add(item);
            item.children?.forEach(add);
        }
    };
    add(LANGUAGE.EN.CLASSES[0]);
    Object.values(LANGUAGE.EN.NAME_TO_CLASS_LOOKUP).forEach(add);
    return found;
}

/** Remembers what the project keeps in shared places: its classes and its relationships. Returns a function that puts it back. */
function remember(): () => void {
    const children = [...predefinedClasses()].map((item) => [item, item.children] as const);
    const { relationships } = modelManager;
    return () => {
        children.forEach(([item, list]) => (item.children = list));
        modelManager.relationships = relationships;
    };
}

function clear() {
    for (const item of predefinedClasses()) {
        item.children = item.children?.filter((child: unknown) => !(child instanceof Classification));
    }
    modelManager.relationships = [];
}

/**
 * Reads the text of an `.a05` file. Throws when that fails, and the project that is open is not touched either way.
 * Call `use` after closing that project, to put the classes and relationships of the file in place.
 */
export function readFile(content: string) {
    if (!content) {
        throw 'Model is not defined!';
    }

    const lexer = new A05Lexer(content);
    lexer.process();
    const parser = new A05Parser(lexer.result);
    parser.process();

    const restoreProject = remember();
    try {
        clear();
        const builder = new ModelBuilder(parser.result);
        builder.process();
        const { db, language } = builder.result;
        return { tables: db, entities: language, joins: builder.joins, inclusions: builder.inclusions, use: remember() };
    } finally {
        restoreProject();
    }
}
