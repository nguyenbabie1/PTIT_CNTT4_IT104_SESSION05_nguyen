"use strict";

class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    setTitle(title) {
        this.title = title;
    }
    setAuthor(author) {
        this.author = author;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    listBooks() {
        console.log("Library Book List:");
        this.books.forEach((book) => {
            console.log(`ID: ${book.getId()} | ${book.getTitle()} by ${book.getAuthor()}`);
        });
    }
    updateBookById(id, newTitle, newAuthor) {
        const book = this.books.find((b) => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
            console.log(`Book with ID ${id} updated.`);
        }
        else {
            console.log(`Book with ID ${id} not found.`);
        }
    }
}
const book1 = new Book(1, "Cách làm quen em", "byNguyen");
const book2 = new Book(2, "Cách làm quen anh", "byNguyen");
const book3 = new Book(3, "Người tình của tôi", "byNguyen");
const myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.updateBookById(2, "To Kill a Mockingbird (Updated)", "Harper Lee");
myLibrary.listBooks();
//# sourceMappingURL=7.js.map