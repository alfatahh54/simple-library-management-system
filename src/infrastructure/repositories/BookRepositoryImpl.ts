import { BookRepository } from "../../domain/repositories/BookRepository";
import { Book } from "../../domain/entities/Book";
import { db } from "../database/sqlite";

export class BookRepositoryImpl implements BookRepository {
  create(book: Book): Book {
    db.prepare(
      "INSERT INTO books VALUES (?, ?, ?, ?, ?)"
    ).run(book.id, book.title, book.author, 1, null);
    return book;
  }

  findAll(): Book[] {
    return db.prepare("SELECT * FROM books").all() as Book[];
  }

  findById(id: string) : Book | undefined {
    return db.prepare("SELECT * FROM books WHERE id=?").get(id) as Book | undefined;
  }

  borrow(bookId: string, memberId: string): Book {
    db.prepare(
      "UPDATE books SET available=0, borrowedBy=? WHERE id=?"
    ).run(memberId, bookId);
    return this.findById(bookId)!;
  }

  returnBook(bookId: string) : Book {
    db.prepare(
      "UPDATE books SET available=1, borrowedBy=NULL WHERE id=?"
    ).run(bookId);
    return this.findById(bookId)!;
  }
}