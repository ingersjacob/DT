import { expect, sample, test } from './app';

test.use({ startScreen: true });

const welcome = 'Welcome to Web Customizer';
const file = (name: string, content: string) => ({ name, mimeType: 'text/plain', buffer: Buffer.from(content) });

test('starts empty', async ({ app }) => {
    await expect(app.page.getByText(welcome)).toBeVisible();
    await expect(app.page.getByRole('button', { name: 'File', exact: true })).toHaveCount(0);
    await app.page.getByRole('button', { name: 'Start empty' }).click();
    await expect(app.page.getByText(welcome)).toHaveCount(0);
    await expect(app.tables).toHaveCount(0);
    await expect(app.page).toHaveTitle('Web Customizer');
});

test('starts with SQL, and stays when that is cancelled', async ({ app }) => {
    await app.page.getByRole('button', { name: 'Create from SQL' }).click();
    await app.press('Cancel');
    await expect(app.page.getByText(welcome)).toBeVisible();

    await app.page.getByRole('button', { name: 'Create from SQL' }).click();
    await app.dialog.getByRole('textbox').fill('CREATE TABLE ONE(ID int);');
    await app.press('Ok');
    await expect(app.tables).toHaveCount(1);
    await expect(app.page.getByText(welcome)).toHaveCount(0);
});

test('opens the example, which can be saved and opened again', async ({ app }) => {
    await app.page.getByRole('button', { name: 'Try an example' }).click();
    await expect(app.tables).toHaveCount(4);
    await expect(app.entities).toHaveCount(5);
    await expect(app.page.locator('#main-db-canvas .link-line')).toHaveCount(3);
    await expect(app.page.getByRole('status')).toBeEmpty();
    await expect(app.label('ORDER_LINES')).toBeInViewport();

    const body = (text: string) => text.split('job_step')[0];
    const { content } = await app.saveAs('shop');
    await app.open('shop.a05', content);
    await expect(app.tables).toHaveCount(4);
    await expect(app.entities).toHaveCount(5);
    expect(body((await app.saveAs('shop')).content)).toBe(body(content));
});

test.describe('a file', () => {
    test.use({ allowedErrors: [/not known/] });

    test('that is good replaces the start screen, one that is not does not', async ({ app }) => {
        const input = app.page.getByLabel('Open a file');
        await input.setInputFiles(file('TPASEMC.A05', sample('TPASEMC')));
        await expect(app.page.getByRole('status')).toContainText('The data type "VARHCAR" on line 823');
        await expect(app.page.getByText(welcome)).toBeVisible();

        await input.setInputFiles(file('music.A05', sample('NMUSIC02_DB_ONLY')));
        await expect(app.page.getByText(welcome)).toHaveCount(0);
        await expect(app.page).toHaveTitle('Web Customizer : music.A05');
        expect(await app.tables.count()).toBeGreaterThan(5);
    });
});
