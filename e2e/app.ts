import { readFileSync } from 'node:fs';
import { test as base, expect, type Locator, type Page } from '@playwright/test';

/** What a user does in the app. */
export class App {
    constructor(readonly page: Page) {}

    /** The dialog on top. */
    get dialog(): Locator {
        return this.page.locator('dialog').last();
    }
    get tables(): Locator {
        return this.page.locator('#dbContext > g');
    }
    get entities(): Locator {
        return this.page.locator('#main-model-canvas g.entity');
    }

    async menu(menu: string, item: string) {
        const navigation = this.page.getByRole('navigation');
        await navigation.getByRole('button', { name: menu, exact: true }).click();
        await this.page.locator('.dropdown-menu:visible').getByText(item, { exact: true }).click();
    }

    async switchTo(view: string) {
        await this.page.getByRole('group', { name: 'View' }).getByRole('button', { name: view, exact: true }).click();
    }

    async add(what: 'table' | 'columns' | 'entity') {
        await this.page
            .getByRole('navigation')
            .getByRole('button', { name: `Add ${what}`, exact: true })
            .click();
    }

    async press(name: string) {
        await this.dialog.getByRole('button', { name, exact: true }).click();
    }

    async tab(name: string) {
        await this.dialog.getByRole('tab', { name, exact: true }).click();
    }

    item(text: string | RegExp): Locator {
        return this.dialog.locator('.list-group-item', { hasText: text }).first();
    }

    async open(name: string, content: string) {
        await this.menu('File', 'Open');
        await this.dialog
            .locator('input[type=file]')
            .setInputFiles({ name, mimeType: 'text/plain', buffer: Buffer.from(content) });
        await expect(this.page.locator('dialog')).toHaveCount(0);
    }

    /** Saves under the given name and returns what was written to the file. */
    async saveAs(name: string): Promise<{ filename: string; content: string }> {
        await this.menu('File', 'Save as...');
        await this.dialog.getByRole('textbox').fill(name);
        const [download] = await Promise.all([this.page.waitForEvent('download'), this.press('Save')]);
        return { filename: download.suggestedFilename(), content: readFileSync(await download.path(), 'utf8') };
    }

    async addEntity(name: string) {
        await this.add('entity');
        await this.dialog.getByRole('textbox').fill(name);
    }

    async addClass(name: string) {
        await this.tab('Class');
        await this.press('Add');
        const label = this.dialog.getByRole('button', { name, exact: true });
        if (!(await label.isVisible())) {
            await this.dialog.getByRole('button', { name: 'Open', exact: true }).first().click();
        }
        await label.click();
        await this.press('Confirm classification changes');
    }

    async addTerm(type: 'Noun' | 'Verb', word: string) {
        await this.tab('Term');
        await this.dialog.getByLabel(type, { exact: true }).check();
        await this.dialog.getByRole('textbox', { name: 'Term' }).fill(word);
        await this.press('Add');
        if (type === 'Noun') {
            await this.dialog.getByLabel('He', { exact: true }).check();
        }
        await this.press('Add term grammar');
    }

    label(text: string): Locator {
        return this.page.locator('.canvas:visible svg text').getByText(text, { exact: true }).last();
    }

    private async center(text: string) {
        const box = (await this.label(text).boundingBox())!;
        return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    }

    async pointAt(text: string) {
        const { x, y } = await this.center(text);
        await this.page.mouse.move(x, y);
    }

    async doubleClick(text: string) {
        const { x, y } = await this.center(text);
        await this.page.mouse.dblclick(x, y);
    }

    async dragOnto(from: string, to: string) {
        await this.drag(from, await this.center(to));
    }

    async dragBy(from: string, x: number, y: number) {
        const start = await this.center(from);
        await this.drag(from, { x: start.x + x, y: start.y + y });
    }

    private async drag(from: string, end: { x: number; y: number }) {
        const start = await this.center(from);
        await this.page.mouse.move(start.x, start.y);
        await this.page.mouse.down();
        await this.page.mouse.move(start.x + 15, start.y + 15, { steps: 3 });
        await this.page.mouse.move(end.x, end.y, { steps: 8 });
        await this.page.mouse.up();
    }
}

export const sample = (name: string): string => readFileSync(`docs/${name}.A05`, 'utf8');

export const test = base.extend<{ app: App; allowedErrors: RegExp[]; startScreen: boolean }>({
    /** Whether the test begins at the start screen instead of with an empty project. */
    startScreen: [false, { option: true }],
    /** Console errors a test expects. Any other error fails it. */
    allowedErrors: [[], { option: true }],
    app: async ({ page, allowedErrors, startScreen }, use) => {
        const errors: string[] = [];
        page.on('pageerror', (error) => errors.push(String(error)));
        page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
        await page.goto('/');
        if (!startScreen) {
            await page.getByRole('button', { name: 'Start empty' }).click();
        }
        await use(new App(page));
        expect(errors.filter((error) => !allowedErrors.some((allowed) => allowed.test(error)))).toEqual([]);
    },
});

export { expect };
