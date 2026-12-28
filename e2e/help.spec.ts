import type { Page } from '@playwright/test';
import { expect, test } from './app';

const edit = (page: Page) => page.locator('.edit-button:visible');

test('says what to do in an empty project', async ({ app }) => {
    await expect(app.page.getByRole('button', { name: 'Add columns' })).toBeDisabled();
    await app.page.getByRole('button', { name: 'Add your first table' }).click();
    await expect(app.dialog).toContainText('Tables defined');
    await app.press('Cancel');

    await app.switchTo('Language');
    await expect(app.page.getByText('The words people use to ask about the data')).toBeVisible();
    await app.page.getByRole('button', { name: 'Add your first entity' }).click();
    await app.dialog.getByRole('textbox').fill('singer');
    await app.press('Ok');
    await expect(app.page.getByText('No words yet')).toHaveCount(0);
});

test.describe('with the example', () => {
    test.use({ startScreen: true });
    test.beforeEach(({ app }) => app.page.getByRole('button', { name: 'Try an example' }).click());

    test('hides the tips for good', async ({ app }) => {
        const tips = app.page.getByText('Double-click to edit');
        await expect(tips).toBeVisible();
        await app.page.getByRole('button', { name: 'Hide these tips' }).click();
        await expect(tips).toHaveCount(0);
        await app.page.reload();
        await app.page.getByRole('button', { name: 'Try an example' }).click();
        await expect(app.tables).toHaveCount(4);
        await expect(tips).toHaveCount(0);
    });

    test('edits with the button, and by double-clicking', async ({ app }) => {
        const { page } = app;
        const use: [string, string][] = [
            ['PRODUCTS', 'Tables defined'],
            ['QUANTITY', 'Properties of column'],
        ];
        for (const [name, title] of use) {
            await app.pointAt(name);
            await edit(page).click();
            await expect(app.dialog).toContainText(title);
            await app.press('Cancel');
            await app.pointAt(name);
            await edit(page).dblclick(); // not opened and closed at once
            await expect(app.dialog).toContainText(title);
            await app.press('Cancel');
            await app.doubleClick(name);
            await expect(app.dialog).toContainText(title);
            await app.press('Cancel');
            await expect(page.locator('dialog')).toHaveCount(0);
        }

        await app.switchTo('Language');
        await page.waitForTimeout(1_000); // the layout moves for a moment
        await app.pointAt('city');
        await edit(page).click();
        await expect(app.dialog).toContainText('What is filled in so far?');
        await app.press('Ok');

        // it goes away when it is not needed
        await page.mouse.move(700, 850);
        await expect(edit(page)).toHaveCount(0);
    });

    test('zooms with the buttons', async ({ app }) => {
        const scale = async (group: string) =>
            Number(/scale\(([\d.]+)/.exec((await app.page.locator(group).getAttribute('transform')) ?? '')?.[1] ?? 1);
        for (const [view, group] of [
            ['Database', '#dbContext'],
            ['Language', '#modelLinks'],
        ]) {
            await app.switchTo(view);
            await expect(app.page.getByRole('button', { name: 'Fit', exact: true })).toBeInViewport();
            await expect(app.page.getByText('Double-click to edit')).toBeInViewport();
            const before = await scale(group);
            await app.page.getByRole('button', { name: 'Zoom in' }).click();
            await expect.poll(() => scale(group)).toBeCloseTo(before * 1.3);
            await app.page.getByRole('button', { name: 'Zoom out' }).click();
            await expect.poll(() => scale(group)).toBeCloseTo(before);
        }
    });

    test('keeps showing all tables when the window changes, until the user moves the view', async ({ app }) => {
        const view = () => app.page.locator('#dbContext').getAttribute('transform');
        const first = await view();
        await app.page.setViewportSize({ width: 1000, height: 500 });
        await expect.poll(view).not.toBe(first);
        await expect(app.label('PRODUCTS')).toBeInViewport();

        await app.page.mouse.move(20, 300);
        await app.page.mouse.wheel(0, -200);
        await app.page.waitForTimeout(300);
        const moved = await view();
        await app.page.setViewportSize({ width: 1200, height: 800 });
        await app.page.waitForTimeout(300);
        expect(await view()).toBe(moved);
    });
});
