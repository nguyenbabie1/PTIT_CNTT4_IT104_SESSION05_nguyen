class Book {
    id: number;
    title: string;
    author: string;
    year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    // 1. Xóa sách theo ID
    deleteBookById(id: number): void {
        const index = this.books.findIndex(book => book.id === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log(`✅ Đã xóa sách có ID ${id}`);
        } else {
            console.log(`❌ Không tìm thấy sách có ID ${id}`);
        }
    }

    // 2. Cập nhật thông tin sách theo ID
    updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
        const book = this.books.find(book => book.id === id);
        if (book) {
            book.title = newTitle;
            book.author = newAuthor;
            book.year = newYear;
            console.log(`✅ Đã cập nhật sách có ID ${id}`);
        } else {
            console.log(`❌ Không tìm thấy sách có ID ${id}`);
        }
    }

    // Xem toàn bộ sách
    displayBooks(): void {
        console.log("📚 Danh sách sách trong thư viện:");
        this.books.forEach(book => {
            console.log(`ID: ${book.id} | ${book.title} - ${book.author} (${book.year})`);
        });
    }
}

// Ví dụ sử dụng
const myLibrary = new Library();
myLibrary.addBook(new Book(1, "Lập trình C", "Nguyễn Văn A", 2020));
myLibrary.addBook(new Book(2, "Java cơ bản", "Trần Văn B", 2021));
myLibrary.displayBooks();

myLibrary.updateBookById(1, "Lập trình C++", "Nguyễn Văn A", 2022);
myLibrary.deleteBookById(2);
myLibrary.displayBooks();
