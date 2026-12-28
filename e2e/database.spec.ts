import { expect, test } from './app';

const SQL = 'CREATE TABLE ONE(ID int, NAME varchar(20)); CREATE TABLE TWO(ONE_ID int, CODE varchar(3));';

test.beforeEach(async ({ app }) => {
    await app.menu('File', 'New');
    await app.dialog.getByRole('textbox').fill(SQL);
    await app.press('Ok');
    await expect(app.tables).toHaveCount(2);
});

test('adds a table and a column, and saves them', async ({ app }) => {
    await app.menu('Action', 'Add tables');
    await app.dialog.getByRole('textbox').nth(0).fill('S');
    await app.dialog.getByRole('textbox').nth(1).fill('THREE');
    await app.press('Add');
    await expect(app.item('S.THREE')).toBeVisible();
    await app.press('Confirm');
    await expect(app.tables).toHaveCount(3);

    await app.menu('Action', 'Add columns');
    await app.dialog.getByRole('textbox').first().fill('EXTRA');
    await app.press('Add');
    await app.item('EXTRA').dblclick();
    await app.dialog.getByRole('button', { name: 'Data type' }).click();
    await app.dialog.getByText('DECIMAL', { exact: true }).click();
    await app.dialog.getByRole('spinbutton').nth(0).fill('10');
    await app.dialog.getByRole('spinbutton').nth(1).fill('2');
    await app.press('Confirm');
    await app.press('Confirm');
    await expect(app.tables.filter({ hasText: 'ONE' }).first()).toContainText('EXTRA');

    const { filename, content } = await app.saveAs('shop');
    expect(filename).toBe('shop.a05');
    expect(content).toContain('$THREE$');
    expect(content).toContain('$EXTRA$,colinfo($DECIMAL $,$(10,2)$)');
});

test('forgets changes to tables and columns on Cancel and Escape', async ({ app }) => {
    const before = (await app.saveAs('same')).content.split('job_step')[0];
    for (const leave of [() => app.press('Cancel'), () => app.page.keyboard.press('Escape')]) {
        await app.menu('Action', 'Add columns');
        await app.dialog.getByRole('textbox').first().fill('EXTRA');
        await app.press('Add');
        await expect(app.item('EXTRA')).toBeVisible();
        await leave();
        await expect(app.page.locator('dialog')).toHaveCount(0);

        await app.menu('Action', 'Add tables');
        await app.item('ONE').click();
        await app.dialog.getByRole('textbox').nth(1).fill('RENAMED');
        await leave();
        await expect(app.page.locator('dialog')).toHaveCount(0);
    }
    await app.menu('Action', 'Add columns');
    await expect(app.item('EXTRA')).toHaveCount(0);
    await app.press('Confirm');
    expect((await app.saveAs('same')).content.split('job_step')[0]).toBe(before);
});

test('edits a column', async ({ app }) => {
    await app.dragBy('TWO', 0, 200);
    await app.label('CODE').dblclick();
    await app.dialog.getByRole('checkbox').first().check();
    await app.press('Ok');
    await expect(app.page.locator('.icon-key:not(.hidden)')).toHaveCount(1);
});

test('connects two tables by dragging, and removes the connection', async ({ app }) => {
    await app.dragBy('TWO', 0, 200);
    await app.dragOnto('ONE', 'TWO');
    const pickers = app.dialog.locator('.dropdown-toggle:enabled');
    await pickers.nth(0).click();
    await app.dialog.locator('.dropdown-menu:visible').getByText('ID (INTEGER)', { exact: true }).click();
    await pickers.nth(1).click();
    await app.dialog.locator('.dropdown-menu:visible').getByText('ONE_ID (INTEGER)', { exact: true }).click();
    await app.dialog.getByLabel('Join path').check();
    await app.press('Ok');

    const line = app.page.locator('#main-db-canvas line');
    await expect(line).toHaveCount(1);
    expect((await app.saveAs('joined')).content).toContain('join_path(');

    const middle = await line.evaluate((element: SVGLineElement) => {
        const { a, d, e, f } = element.getScreenCTM()!;
        const [x1, x2, y1, y2] = ['x1', 'x2', 'y1', 'y2'].map((name) => Number(element.getAttribute(name)));
        return { x: (a * (x1 + x2)) / 2 + e, y: (d * (y1 + y2)) / 2 + f };
    });
    await app.page.mouse.dblclick(middle.x, middle.y);
    await app.press('Delete');
    await expect(line).toHaveCount(0);
});

test('leaves tables and the view alone when a table is added', async ({ app }) => {
    await app.dragBy('TWO', 150, 220);
    const places = () => app.tables.evaluateAll((all) => all.map((g) => g.getAttribute('transform')).sort());
    const [before, view] = [await places(), await app.page.locator('#dbContext').getAttribute('transform')];

    await app.menu('Action', 'Add tables');
    await app.dialog.getByRole('textbox').nth(0).fill('S');
    await app.dialog.getByRole('textbox').nth(1).fill('THREE');
    await app.press('Add');
    await app.press('Confirm');
    await expect(app.tables).toHaveCount(3);
    expect(await places()).toEqual(expect.arrayContaining(before));
    expect(await app.page.locator('#dbContext').getAttribute('transform')).toBe(view);
    await expect(app.label('THREE')).toBeInViewport();
});

test('searches, zooms and fits', async ({ app }) => {
    const search = app.page.getByRole('textbox', { name: 'Search' });
    await search.fill('TWO');
    await expect(app.page.locator('#dbContext > g.active')).toHaveText(/TWO$/);
    await search.fill('');
    await expect(app.page.locator('#dbContext > g.active')).toHaveCount(2);

    const content = app.page.locator('#dbContext');
    await app.page.mouse.move(700, 500);
    await app.page.mouse.wheel(0, -400);
    await expect(content).not.toHaveAttribute('transform', /scale\(1\)/);
    await expect(content).toHaveAttribute('transform', /scale/);
    await app.page.getByRole('button', { name: 'Fit' }).click();
    await expect(content).toHaveAttribute('transform', /scale\(1\)/); // small enough to show at normal size
});

test('explains what is wrong with the SQL, and saves a project that can be opened again', async ({ app }) => {
    await app.menu('File', 'New');
    const sql = app.dialog.getByRole('textbox');
    await sql.fill('CREATE TABLE T (\n  ID INTEGER NOT NULL,\n  PHOTO BLOB\n);');
    await app.press('Ok');
    await expect(app.page.getByRole('status')).toContainText('BLOB');
    await expect(app.page.getByRole('status')).toContainText('line 3');

    await sql.fill('create table SHOP.T (ID integer not null primary key, PRICE decimal(10,2), NAME varchar(80));');
    await app.press('Ok');
    await expect(app.tables).toHaveCount(1);

    const { content } = await app.saveAs('shop');
    await app.open('shop.a05', content);
    await expect(app.tables).toHaveCount(1);
    await expect(app.tables).toContainText('PRICE');
    const body = (text: string) => text.split('job_step')[0];
    expect(body((await app.saveAs('shop')).content)).toBe(body(content));
});
