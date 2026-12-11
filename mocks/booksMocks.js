const API = '**/api';

async function mockBooksList(page, books) {
    await page.route(`${API}/books`, (route) => {
        if (route.request().method() !== 'GET') return route.continue();
        return route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(books),
        });
    });
}

async function mockBooksListError(page, status = 500) {
    await page.route(`${API}/books`, (route) => {
        if (route.request().method() !== 'GET') return route.continue();
        return route.fulfill({
            status,
            contentType: 'application/json',
            body: JSON.stringify({ error: 'Server error' }),
        });
    });
}

async function mockBook(page, book) {
    await page.route(`${API}/books/*`, (route) => {
        if (route.request().method() !== 'GET') return route.continue();
        return route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(book),
        });
    });
}

async function mockCreateBookSuccess(page, book) {
    await page.route(`${API}/books`, (route) => {
        if (route.request().method() !== 'POST') return route.continue();
        return route.fulfill({
            status: 201,
            contentType: 'application/json',
            body: JSON.stringify(book),
        });
    });
}

module.exports = { mockBooksList, mockBooksListError, mockBook, mockCreateBookSuccess };
