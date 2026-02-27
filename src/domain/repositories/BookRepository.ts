import { Book } from "../entities/Book";

export interface BookRepository {
  create(book: Book): Book;
  findAll(): Book[];
  findById(id: string): Book | undefined;
  borrow(bookId: string, memberId: string): Book;
  returnBook(bookId: string): Book;
}