class Book {
  private title: string;
  private author: string;
  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }
  getTitle(): string {
    return this.title;
  }
  getAuthor(): string {
    return this.author;
  }
}
class Library {
  private books: Book[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }
  listBooks(): void {
    console.log(" Library Book List:");
    this.books.forEach((book, index) => {
      console.log(`${index + 1}. ${book.getTitle()} by ${book.getAuthor()}`);
    });
  }
}
const book1 = new Book( "Cách làm quen em","byNguyen");
const book2 = new Book( "Cách làm quen anh","byNguyen");
const book3 = new Book( "Người tình của tôi","byNguyen");
const book4 = new Book("Cô gái của tôi","byNguyen");
const book5 = new Book( "Tình yêu của tôi","byNguyen");
const myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
myLibrary.listBooks();
