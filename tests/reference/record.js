// Runs identically against the legacy (browser) and the new (Vitest) code. `api` = services/classes, returns plain JSON.
function recordAll(api, inputs, sqls, words) {
    const L = api.LANGUAGE,
        MM = api.ModelManager;
    const err = (e) => 'THROW ' + (typeof e === 'string' ? e : e.name);
    const attempt = (f) => {
        try {
            return f();
        } catch (e) {
            return err(e);
        }
    };
    const json = (x) => JSON.parse(JSON.stringify(x === undefined ? null : x));
    const hash = (s) => {
        let a = 5381,
            b = 52711;
        for (let i = 0; i < s.length; i++) {
            const c = s.charCodeAt(i);
            a = (a * 33) ^ c;
            b = (b * 33) ^ c;
        }
        return (a >>> 0).toString(16) + '-' + (b >>> 0).toString(16) + '-' + s.length;
    };
    const rel = (s) => (s ? { text: s.text, a05: s.a05, type: s.type, swap: s.swap, prepositions: s.prepositions } : null);
    const tree = (n) => {
        const nm = n.getName ? n.getName() : n.name;
        return (
            nm +
            (n.type ? ':' + n.type : '') +
            (n.deadend ? '!' : '') +
            (n.children && n.children.length ? '(' + n.children.map(tree).join(',') + ')' : '')
        );
    };
    const ent = (e) => ({
        ...json(e),
        dbcommand: e.dbcommand,
        parents: e.classifications.map((c) => [c.type, c.parent.getName ? c.parent.getName() : c.parent.name]),
        disjoints: e.getDisjoints().map((d) => d.name),
        syntax: e.getSyntaxDescription(),
    });
    const stubs = (db, joins, incs) => {
        const w = db.map((t) => ({ entity: t, connections: [] }));
        const add = (l, j) => {
            const f = w.find((x) => x.entity.name === l.fromTable),
                t = w.find((x) => x.entity.name === l.toTable);
            if (!f || !t) return;
            const c = {
                object: f,
                subject: t,
                from: { entity: { name: l.fromColumn } },
                to: { entity: { name: l.toColumn } },
                isJoin: j,
                isInclusion: !j,
                type: w.indexOf(f) % 2 ? L.DEPENDENCY.SUBSET : L.DEPENDENCY.SUPERSET,
            };
            f.connections.push(c);
            t.connections.push({ ...c, isReverce: true });
        };
        (joins || []).forEach((l) => add(l, true));
        (incs || []).forEach((l) => add(l, false));
        return w;
    };
    const out = { models: {}, sql: {}, ddl: {}, relationships: {}, search: {}, misc: {} };

    for (const [name, text] of Object.entries(inputs)) {
        const r = (out.models[name] = {});
        MM.setLanguageModel([]);
        MM.setDBModel([]);
        MM.relationships = [];
        const step = (k, f) => {
            try {
                return f();
            } catch (e) {
                r.failedAt = k;
                r.error = err(e);
                return undefined;
            }
        };
        const lx = new api.A05Lexer(text);
        if (
            step('lexer', () => {
                lx.process();
                return 1;
            }) === undefined
        )
            continue;
        r.tokens = hash(JSON.stringify(lx.result));
        const pr = step('parser', () => {
            const p = new api.A05Parser(lx.result);
            try {
                p.process();
            } finally {
                r.parsed = hash(JSON.stringify(p.result));
            }
            return p;
        });
        if (!pr) continue;
        const mb = step('builder', () => {
            const b = new api.ModelBuilder(pr.result);
            b.process();
            return b;
        });
        if (!mb) continue;
        const lang = mb.result.language,
            db = mb.result.db;
        r.db = json(db);
        r.language = lang.map(ent);
        r.tree = hash(tree(L.EN.CLASSES[0]));
        r.rel = MM.getRelationships().map((x) => [x.objectEntity.name, x.subjectEntity.name, x.selections.map(rel)]);
        MM.setLanguageModel(lang.map((e) => ({ entity: e })));
        const save = () => {
            const b = new api.A05Builder(
                stubs(db, mb.joins, mb.inclusions),
                new api.EntitiesModel(MM.getLanguageModel(), MM.getRelationships()),
            );
            b.process();
            return b.result.replace(/\d{4}-\d\d-\d\d/g, '<D>').replace(/\b\d\d\.\d\d\b/g, '<T>');
        };
        r.saved = attempt(save);
        // The open-then-save path fails on several features; also export with those removed so the rest is covered.
        lang.forEach((e) => {
            if (e.phrase && !e.phrase.prepositions) e.phrase.prepositions = e.phrase.text;
        });
        MM.relationships = MM.relationships.map((x) => ({ ...x, selections: x.selections.filter(Boolean) }));
        r.savedPatched = attempt(save);
        out.search[name] = {};
        const wrap = lang.map((e) => ({ entity: e, deactivate() {}, activate() {}, searched() {} }));
        const old = MM.languageModel;
        MM.languageModel = wrap;
        for (const q of ['a', 'pro', 'con', 'name', 'per', 'xyz', 'phone', 'o', 'sale'])
            out.search[name][q] = attempt(() => MM.activateEntityByNameOrTermName(q, false).map((x) => x.entity.name));
        MM.languageModel = old;
        r.pairs = hash(
            JSON.stringify(
                lang
                    .slice(0, 40)
                    .map((a) =>
                        lang
                            .slice(0, 40)
                            .map((b) => (a === b ? 0 : attempt(() => api.RelationshipService.initBlocks(a, b).toJS().map(rel)))),
                    ),
            ),
        );
    }
    // synthetic relationship matrix
    const node = (k) => L.EN.NAME_TO_CLASS_LOOKUP[k];
    const classes = Object.keys(L.EN.NAME_TO_CLASS_LOOKUP);
    const mk = (nm, type, cls, phrase, preps, vc) => {
        const e = new api.Entity(nm, nm);
        const t = new api.Term(nm, type);
        if (type === 'verb') t.setVerbGrammar(nm, nm + 's', nm + 'ed', nm + 'ed', nm + 'ing');
        e.terms.push(t);
        new api.Classification(e, node(cls), 'subclass', nm);
        if (phrase) {
            e.phrase = { name: phrase, text: phrase };
            e.prepositions = preps.map((name) => ({ name }));
        }
        if (vc !== undefined) e.verbComplement = L.EN.VERB_PHRASES[vc];
        return e;
    };
    const P = ['by', 'for', 'from', 'with'];
    const combos = Object.values(L.PHRASE_COMBINATIONS).flatMap((l, i) => l.map((p) => [p.name, P.slice(0, i + 1)]));
    combos.push([null, []]);
    const go = (a, b) => attempt(() => api.RelationshipService.initBlocks(a, b).toJS().map(rel));
    const R = out.relationships;
    const second = ['person', 'organization', 'event', 'location', 'identifier', 'name'].filter(node);
    if (!second.length) second.push(classes[0]);
    for (const c of classes) {
        if (!node(c)) continue;
        for (const s of second) R['nn|' + c + '|' + s] = go(mk('box', 'noun', c, 'a', ['by']), mk('man', 'noun', s));
        R['na|' + c] = go(mk('box', 'noun', c), mk('red', 'adj', second[0], 'a + b', ['by', 'for']));
        for (let v = 0; v < 4; v++)
            R['nv|' + c + '|' + v] = go(mk('run', 'verb', second[0], 'a', ['by'], v), mk('box', 'noun', c));
    }
    for (const [p, pr] of combos) {
        R['pn|' + p] = go(mk('box', 'noun', classes[0], p, pr), mk('man', 'noun', second[0]));
        R['pa|' + p] = go(mk('red', 'adj', classes[0], p, pr), mk('man', 'noun', second[0]));
        for (let v = 0; v < 4; v++)
            R['pv|' + p + '|' + v] = go(mk('run', 'verb', second[0], p, pr, v), mk('box', 'noun', second[0]));
    }
    {
        const a = new api.Entity('x'),
            b = new api.Entity('y');
        R.empty = go(a, b);
        R.half = go(a, mk('box', 'noun', 'identifier' in L.EN.NAME_TO_CLASS_LOOKUP ? 'identifier' : classes[0]));
    }

    for (const s of sqls.select)
        out.sql[s] = attempt(() => {
            const c = new api.SQLToPrologConverter(s);
            c.process();
            return c.finalProlog;
        });
    for (const s of sqls.ddl)
        out.ddl[s] = attempt(() => {
            const l = new api.SQLLexer(s);
            l.process();
            const p = new api.SQLParser(l.result);
            p.process();
            return json(p.result);
        });
    const U = api.UtilsService,
        find = (n) => MM.findLanguageEntityByNameInExistingEntityAndBasicClasses(n);
    for (const w of words) out.misc['find|' + w] = attempt(() => json(find(w) && (find(w).entity ? 'E' : find(w))));
    for (const c of classes) out.misc['q|' + c] = attempt(() => U.isSubclassOfQuantifiedProperty(c));
    out.misc.uom = hash(JSON.stringify(MM.mapUOMtoProperty(L.EN.CLASSES[0].children[11].children)));
    const cols = [
        'int',
        'INTEGER',
        'smallint',
        'decimal',
        'float',
        'char',
        'VARCHAR',
        'timestamp',
        'time',
        'date',
        'boolean',
    ].map((type) => ({ type }));
    for (const c of cols) out.misc['f|' + c.type] = json(attempt(() => U.filterCompatibleColumnsByType(c.type, cols)));
    return out;
}
if (typeof module !== 'undefined') module.exports = { recordAll };
