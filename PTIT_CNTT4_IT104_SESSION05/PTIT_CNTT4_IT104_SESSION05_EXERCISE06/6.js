"use strict";

class Book {
    title;
    author;
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    listBooks() {
        console.log(" Library Book List:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getTitle()} by ${book.getAuthor()}`);
        });
    }
}
const book1 = new Book("Cách làm quen em", "byNguyen");
const book2 = new Book("Cách làm quen anh", "byNguyen");
const book3 = new Book("Người tình của tôi", "byNguyen");
const book4 = new Book("Cô gái của tôi", "byNguyen");
const book5 = new Book("Tình yêu của tôi", "byNguyen");
const myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
myLibrary.listBooks();
//# sourceMappingURL=6.js.map