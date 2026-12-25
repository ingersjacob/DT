import { describe, expect, it, vi } from 'vitest';
import { A05Lexer } from '../../src/core/parsing/a05-lexer';
import { A05Parser } from '../../src/core/parsing/a05-parser';
import { modelManager } from '../../src/core/services/model-manager';

const drawable = (name: string, ...columns: string[]) => ({
    entity: { name, columns: columns.map((column) => ({ name: column })) },
    addConnection: vi.fn(),
});
const link = (from: string, to: string) => {
    const [fromTable, fromColumn] = from.split('.');
    const [toTable, toColumn] = to.split('.');
    return { fromTable, fromColumn, toTable, toColumn };
};

describe('connections in an opened file', () => {
    it('leaves out only those with a mistake, and says why once', () => {
        const [one, two] = [drawable('ONE', 'ID'), drawable('TWO', 'ONE_ID')];
        const good = link('TWO.ONE_ID', 'ONE.ID');
        const bad = [link('TWO.ONEID', 'ONE.ID'), link('TWO.ONE_ID', 'ONE.IDD'), link('TWO.ONE_ID', 'THREE.ID')];
        const problems = modelManager.createDBConnections([one, two], [...bad, good], [...bad, good]);

        expect(two.addConnection).toHaveBeenCalledTimes(2);
        expect(one.addConnection).not.toHaveBeenCalled();
        expect(problems).toEqual([
            'ONE.ID – TWO.ONEID: the table TWO has no column ONEID',
            'ONE.IDD – TWO.ONE_ID: the table ONE has no column IDD',
            'THREE.ID – TWO.ONE_ID: there is no table THREE',
        ]);
    });

    it('says nothing when all is well', () => {
        const model = [drawable('ONE', 'ID'), drawable('TWO', 'ONE_ID')];
        expect(modelManager.createDBConnections(model, [link('TWO.ONE_ID', 'ONE.ID')], [])).toEqual([]);
    });
});

it.each(['100', '1.0', '$100$', '$1.5$'])('reads the scale factor %s of a unit of measure', (scaleFactor) => {
    const lexer = new A05Lexer(`unit_of_measure($e1$,$dollar$,${scaleFactor}).\n`);
    lexer.process();
    const parser = new A05Parser(lexer.result);
    parser.process();
    expect(parser.result.unitsOfMeasure).toEqual([
        { entityId: 'e1', uom: { name: 'dollar', scaleFactor: scaleFactor.replaceAll('$', '') } },
    ]);
});
