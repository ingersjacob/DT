import { expect, test } from './app';

test.beforeEach(async ({ app }) => {
    await app.switchTo('Language');
});

test('fills in every tab of an entity', async ({ app }) => {
    await app.addEntity('event');
    await expect(app.dialog).toContainText('This name is already used');
    await app.dialog.getByRole('textbox').fill('singer');

    await app.addClass('Person');
    await expect(app.item('Is subclass of person')).toBeVisible();

    await app.addTerm('Noun', 'singer');
    await expect(app.item('singer')).toBeVisible();

    await app.tab('Syntax');
    await app.item('singer about something').click();
    await app.press('Use this');
    await expect(app.dialog).toContainText('How it is used now');

    await app.tab('SQL');
    await app.dialog.getByRole('textbox').fill('SELECT X1.NAME FROM S.ONE X1');
    await expect(app.dialog).toContainText('You changed the SQL');
    await app.press('Check and save SQL');
    await expect(app.dialog).not.toContainText('You changed the SQL');
    await expect(app.page.getByRole('status')).toContainText('Successfully finished');

    await app.tab('Summary');
    await expect(app.dialog).toContainText('person');
    await expect(app.dialog).toContainText('singer about something');
    await app.press('Ok');
    await expect(app.entities).toHaveText(['singer']);

    const { content } = await app.saveAs('music');
    expect(content).toContain('subtype($e1$,$person$).');
    expect(content).toContain('syntax($t1$,[$singer$,$singers$,$h$]).');
    expect(content).toContain('relation($S$,$ONE$');
});

test('leads through the steps of a new entity', async ({ app }) => {
    const step = (name: string) => app.dialog.getByRole('tab', { name, exact: true });
    await app.addEntity('singer');
    await expect(step('Syntax')).toBeDisabled();

    await app.press('Next');
    await expect(app.dialog.getByRole('heading', { name: 'What kind of thing is it?' })).toBeVisible();
    await app.dialog.getByRole('button', { name: 'Person', exact: true }).click(); // the classes are shown at once
    await app.press('Use this class');
    await app.press('Next');
    await expect(step('Term')).toHaveAttribute('aria-selected', 'true');
    await app.press('Next'); // there is no word yet, so the syntax is skipped
    await expect(step('SQL')).toHaveAttribute('aria-selected', 'true');
    await expect(app.dialog.getByRole('button', { name: 'Next' })).toHaveCount(0);
    await app.press('Back');
    await app.addTerm('Noun', 'singer');
    await app.press('Next');
    await expect(step('Syntax')).toHaveAttribute('aria-selected', 'true');

    await app.tab('Summary');
    await expect(app.dialog.locator('.summary-row')).toHaveText([/singer/, /person/, /singer/, /Nothing yet/, /Nothing yet/]);
    await app.dialog.getByRole('button', { name: 'Edit Name' }).click();
    await expect(app.dialog.getByRole('textbox', { name: 'Name' })).toHaveValue('singer');
    await app.press('Ok');
    await expect(app.entities).toHaveText(['singer']);
});

test('discards a new entity', async ({ app }) => {
    await app.addEntity('singer');
    await app.addClass('Person');
    await app.press('Discard');
    await expect(app.page.locator('dialog')).toHaveCount(0);
    await expect(app.entities).toHaveCount(0);

    // its name and place among the classes are free again
    await app.addEntity('singer');
    await expect(app.dialog).not.toContainText('already used');
});

test('connects a verb and a noun by dragging, and removes an entity', async ({ app }) => {
    await app.addEntity('singer');
    await app.addClass('Person');
    await app.addTerm('Noun', 'singer');
    await app.press('Ok');
    await app.dragBy('singer', 500, 0);

    await app.addEntity('sing');
    await app.addClass('Event');
    await app.addTerm('Verb', 'sing');
    await app.tab('Syntax');
    await app.item('Who').click();
    await app.press('Use this');
    await app.press('Ok');
    await app.dragBy('sing', 200, 300);

    await app.dragOnto('sing', 'singer');
    await app.item('Who sings? singer').click();
    await app.press('Ok');
    await expect(app.page.locator('#main-model-canvas line')).toHaveCount(1);
    expect((await app.saveAs('music')).content).toContain('nom($e2$,$e1$).');

    // dragging the other way opens the same connection
    await app.dragOnto('singer', 'sing');
    await expect(app.item('Who sings? singer')).toHaveClass(/active/);
    await app.press('Ok');
    await expect(app.page.locator('#main-model-canvas line')).toHaveCount(1);
    expect((await app.saveAs('music')).content).toContain('nom($e2$,$e1$).');

    await app.dragOnto('singer', 'sing');
    await app.press('Delete');
    await expect(app.page.locator('#main-model-canvas line')).toHaveCount(0);
    expect((await app.saveAs('music')).content).not.toContain('nom(');

    await app.doubleClick('singer');
    await app.press('Delete');
    await expect(app.entities).toHaveText(['sing']);
});

test('explains why two entities cannot be connected', async ({ app }) => {
    for (const [name, x] of [
        ['one', 500],
        ['two', 200],
    ] as const) {
        await app.addEntity(name);
        await app.press('Ok');
        await app.dragBy(name, x, 200);
    }
    await app.dragOnto('one', 'two');
    await expect(app.page.getByRole('status')).toContainText('Both entities must be classified');
    await expect(app.page.locator('dialog')).toHaveCount(0);
});
