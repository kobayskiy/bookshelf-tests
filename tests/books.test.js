const { test, expect } = require('@playwright/test');
const { BooksPage } = require('../pages/BooksPage');
const { mockBooksList, mockBooksListError, mockBook } = require('../mocks/booksMocks');

test.describe('BooksPage', () => {
    test('Пустой список → заглушка', async ({ page }) => {
        const booksPage = new BooksPage(page);
        await mockBooksList(page, []);
        await booksPage.goto();

        await expect(booksPage.empty).toBeVisible();
        await expect(booksPage.items).toHaveCount(0);
        await expect(booksPage.error).toBeHidden();
        await expect(booksPage.loading).toBeHidden();
    });

    test('Две книги → правильные данные в карточках', async ({ page }) => {
        const booksPage = new BooksPage(page);
        await mockBooksList(page, [
            { id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 },
            { id: 2, title: 'DDD', author: 'Eric Evans', year: 2003 },
        ]);
        await booksPage.goto();

        await expect(booksPage.items).toHaveCount(2);

        const cleanCode = booksPage.itemByTitle('Clean Code');
        await expect(cleanCode).toContainText('Robert Martin');
        await expect(cleanCode).toContainText('2008');

        const ddd = booksPage.itemByTitle('DDD');
        await expect(ddd.getByTestId('book-link')).toHaveAttribute('href', '/book.html?id=2');
    });

    test('500 → сообщение об ошибке', async ({ page }) => {
        const booksPage = new BooksPage(page);
        await mockBooksListError(page, 500);
        await booksPage.goto();

        await expect(booksPage.error).toBeVisible();
        await expect(booksPage.error).toHaveText('Не удалось загрузить книги');
        await expect(booksPage.items).toHaveCount(0);
        await expect(booksPage.loading).toBeHidden();
    });

    test('Клик на книгу → переход на /book.html?id=X', async ({ page }) => {
        const booksPage = new BooksPage(page);
        const book = { id: 42, title: 'DDD', author: 'Eric Evans', year: 2003 };
        await mockBooksList(page, [book]);
        await mockBook(page, book);
        await booksPage.goto();

        await booksPage.openBook('DDD');
        await expect(page).toHaveURL(/\/book\.html\?id=42$/);
    });
});
