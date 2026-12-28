import { expect, sample, test } from './app';

const MODEL = `workunit($Customization Tool Work Unit$).
version($1.0$,$English$).
schema($music$).
category($t1$,$noun$).
description($e1$,$singer$).
image($e1$,$t1$).
subtype($e1$,$person$).
syntax($t1$,[$singer$,$singers$,$h$]).
term($t1$,$singer$).
job_step(1).
create($$,$2026-01-02$,$10.20$).
abstract($$).
dev_level($11.4$).
`;

test('opens a database model and saves the same tables', async ({ app }) => {
    await app.open('NMUSIC02_DB_ONLY.A05', sample('NMUSIC02_DB_ONLY'));
    await expect(app.page).toHaveTitle('Web Customizer : NMUSIC02_DB_ONLY.A05');
    const count = await app.tables.count();
    expect(count).toBeGreaterThan(5);

    const { content } = await app.saveAs('copy');
    await app.open('copy.a05', content);
    await expect(app.tables).toHaveCount(count);
});

test('opens a language model and saves it again unchanged', async ({ app }) => {
    await app.menu('Mode', 'Language');
    await app.open('music.a05', MODEL);
    await expect(app.entities).toHaveText(['singer']);

    const { content } = await app.saveAs('music');
    const body = (text: string) => text.replace(/^\uFEFF/, '').split('job_step')[0];
    expect(body(content)).toBe(body(MODEL));
});

test('saves an opened file with phrases and with relationships the app has no phrase for', async ({ app }) => {
    const added = ['frame($e1$,[$0$,22,0,24,0]).', 'lp(_00D4,$e1$,$e2$).', 'possesses($e2$,$e1$).'];
    const second = `category($t2$,$noun$).
description($e2$,$band$).
image($e2$,$t2$).
subtype($e2$,$person$).
syntax($t2$,[$band$,$bands$,$i$]).
term($t2$,$band$).`;
    await app.menu('Mode', 'Language');
    await app.open('music.a05', MODEL.replace('job_step', [second, ...added, 'job_step'].join('\n')));

    // twice, as the saved file must open and save as well
    for (const name of ['first', 'second']) {
        const { content } = await app.saveAs(name);
        for (const line of added) expect(content).toContain(line);
        await app.open(`${name}.a05`, content);
        await expect(app.entities).toHaveCount(2);
    }
});

test('opens everything except a connection to a column that does not exist', async ({ app }) => {
    await app.open('NMUSIC02.A05', sample('NMUSIC02'));
    const warning = app.page.getByRole('status');
    await expect(warning).toContainText('PERSONS.CONTACSID – CONTACTS.CONTACTSID: the table PERSONS has no column CONTACSID');
    const [tables, entities] = [await app.tables.count(), await app.entities.count()];
    expect(tables).toBeGreaterThan(5);
    expect(entities).toBeGreaterThan(20);

    await app.page.waitForTimeout(5_500); // other messages are gone by now
    await warning.getByText('Click to close.').click();
    await expect(warning).toBeEmpty();

    const { content } = await app.saveAs('copy');
    await app.open('copy.a05', content);
    await expect(app.tables).toHaveCount(tables);
    await expect(app.entities).toHaveCount(entities);
    await expect(warning).toBeEmpty();
});

test('Fit shows the whole diagram', async ({ app }) => {
    await app.open('NMUSIC02.A05', sample('NMUSIC02'));
    const canvases = { Database: '#main-db-canvas', Language: '#main-model-canvas' };
    for (const [mode, canvas] of Object.entries(canvases)) {
        await app.menu('Mode', mode);
        await app.page.mouse.move(700, 500);
        await app.page.mouse.wheel(0, -600); // zoom in, so that much is out of view
        await app.page.getByRole('button', { name: 'Fit' }).click();
        await expect
            .poll(() =>
                app.page.locator(`${canvas} > svg`).evaluate((svg) => {
                    const view = svg.getBoundingClientRect();
                    const boxes = [...svg.querySelectorAll('rect, circle, ellipse, text')].map((e) => e.getBoundingClientRect());
                    const outside = boxes.filter(
                        (box) =>
                            box.width > 0 &&
                            (box.left < view.left || box.right > view.right || box.top < view.top || box.bottom > view.bottom),
                    );
                    return boxes.length > 20 ? outside.length : 'nothing drawn';
                }),
            )
            .toBe(0);
    }
});

test('tables do not overlap, and can be moved a little without connecting them', async ({ app }) => {
    const findOverlaps = () =>
        app.tables.evaluateAll((tables) => {
            const boxes = tables.map((table) => {
                const rects = [...table.querySelectorAll(':scope > rect')].map((rect) => rect.getBoundingClientRect());
                return {
                    name: table.querySelector(':scope > rect.dbtable + text')!.textContent,
                    left: Math.min(...rects.map((r) => r.left)),
                    right: Math.max(...rects.map((r) => r.right)),
                    top: rects[0].top,
                    bottom: rects[0].bottom,
                };
            });
            return boxes.flatMap((a, i) =>
                boxes
                    .slice(i + 1)
                    .filter((b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)
                    .map((b) => `${a.name} / ${b.name}`),
            );
        });
    await app.open('NMUSIC02.A05', sample('NMUSIC02'));
    expect(await findOverlaps()).toEqual([]);
    await expect(app.label('DOCUMENTS')).toBeInViewport();

    // also when there is a wide table next to it
    for (const name of await app.page.locator('#dbContext rect.dbtable + text').allTextContents()) {
        await app.dragBy(name, 5, 0);
        await expect(app.page.locator('dialog')).toHaveCount(0);
    }
    await app.open('NMUSIC02.A05', sample('NMUSIC02'));

    // a table that becomes wider makes room for itself
    await app.menu('Action', 'Add columns');
    await app.dialog.locator('.dropdown-toggle').nth(1).click();
    await app.dialog.locator('.dropdown-menu:visible').getByText('TORECIPIENTS', { exact: true }).click();
    await app.dialog.getByRole('textbox').first().fill('A_COLUMN_WITH_A_VERY_LONG_NAME');
    await app.press('Add');
    await app.press('Confirm');
    await expect(app.tables.filter({ hasText: 'A_COLUMN_WITH_A_VERY_LONG_NAME' })).toHaveCount(1);
    expect(await findOverlaps()).toEqual([]);
});

test.describe('files with mistakes in them', () => {
    test.use({ allowedErrors: [/no entity|not known/i] });

    // See KNOWN_ISSUES.md.
    for (const [name, message] of [
        ['SIMPLE', 'no entity with id address found for instance'],
        ['TPASEMC', 'The data type "VARHCAR" on line 823'],
    ] as const) {
        test(`shows what is wrong with ${name}`, async ({ app }) => {
            await app.menu('Mode', 'Language');
            await app.open('music.a05', MODEL);
            await expect(app.entities).toHaveText(['singer']);

            await app.open(`${name}.A05`, sample(name));
            await expect(app.page.getByRole('status')).toContainText(message);
            await expect(app.page).toHaveTitle('Web Customizer : music.a05');
            await expect(app.entities).toHaveText(['singer']);
        });
    }
});
