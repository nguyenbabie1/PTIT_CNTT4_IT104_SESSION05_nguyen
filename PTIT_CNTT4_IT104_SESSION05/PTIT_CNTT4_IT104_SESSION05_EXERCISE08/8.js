"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// Thêm vào bên trong class Library
searchBooksByTitle(keyword);
{
    console.log(`Searching for books with title containing: "${keyword}"`);
    const foundBooks = this.books.filter((book) => book.getTitle().toLowerCase().includes(keyword.toLowerCase()));
    if (foundBooks.length > 0) {
        foundBooks.forEach((book) => {
            console.log(`ID: ${book.getId()} | ${book.getTitle()} by ${book.getAuthor()}`);
        });
    }
    else {
        console.log("No books found.");
    }
}
//# sourceMappingURL=8.js.map