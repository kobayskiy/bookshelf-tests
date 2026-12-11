const { test, expect } = require('@playwright/test');
const { NewBookPage } = require('../pages/NewBookPage');
const { mockBooksList, mockCreateBookSuccess } = require('../mocks/booksMocks');

test.describe('NewBookPage', () => {
    test('Успешное создание → редирект на /books.html', async ({ page }) => {
        const newBookPage = new NewBookPage(page);
        await mockCreateBookSuccess(page, { id: 3, title: 'DDD', author: 'Eric Evans', year: 2003 });
        await mockBooksList(page, []);
        await newBookPage.goto();

        await newBookPage.fill({ title: 'DDD', author: 'Eric Evans', year: 2003 });
        await newBookPage.submitForm();

        await expect(page).toHaveURL(/\/books\.html$/);
    });

    test('POST уходит с правильным телом, year — число', async ({ page }) => {
        const newBookPage = new NewBookPage(page);
        await mockCreateBookSuccess(page, { id: 3, title: 'DDD', author: 'Eric Evans', year: 2003 });
        await newBookPage.goto();

        const requestPromise = page.waitForRequest(
            (req) => req.url().endsWith('/api/books') && req.method() === 'POST'
        );

        await newBookPage.fill({ title: 'DDD', author: 'Eric Evans', year: 2003 });
        await newBookPage.submitForm();

        const request = await requestPromise;
        const body = request.postDataJSON();

        expect(body).toEqual({ title: 'DDD', author: 'Eric Evans', year: 2003 });
        expect(typeof body.year).toBe('number');
    });
});
