import { BookRepository } from "../../../domain/repositories/BookRepository";

export class ReturnBook {
  constructor(private readonly repo: BookRepository) {}

  execute(bookId: string) {
    return this.repo.returnBook(bookId);
  }
}