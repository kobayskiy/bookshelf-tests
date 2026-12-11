const { test, expect } = require('@playwright/test');
const { BookPage } = require('../pages/BookPage');
const { mockBook, mockBooksList } = require('../mocks/booksMocks');

test.describe('BookPage', () => {
    test('Книга отображается полностью', async ({ page }) => {
        const bookPage = new BookPage(page);
        await mockBook(page, { id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 });
        await bookPage.goto(1);

        await expect(bookPage.title).toHaveText('Clean Code');
        await expect(bookPage.author).toHaveText('Robert Martin');
        await expect(bookPage.year).toHaveText('2008');
        await expect(bookPage.content).toBeVisible();
        await expect(bookPage.loading).toBeHidden();
        await expect(bookPage.error).toBeHidden();
    });

    test('Год отсутствует → показываем "—"', async ({ page }) => {
        const bookPage = new BookPage(page);
        await mockBook(page, { id: 1, title: 'Clean Code', author: 'Robert Martin', year: null });
        await bookPage.goto(1);

        await expect(bookPage.year).toHaveText('—');
    });

    test('Ссылка "← К списку" ведёт на /books.html', async ({ page }) => {
        const bookPage = new BookPage(page);
        await mockBook(page, { id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 });
        await mockBooksList(page, []);
        await bookPage.goto(1);

        await bookPage.backLink.click();
        await expect(page).toHaveURL(/\/books\.html$/);
    });
});
