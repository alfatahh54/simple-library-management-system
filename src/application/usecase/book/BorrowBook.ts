import { BookRepository } from "../../../domain/repositories/BookRepository";

export class BorrowBook {
  constructor(private readonly repo: BookRepository) {}

  execute(bookId: string, memberId: string) {
    return this.repo.borrow(bookId, memberId);
  }
}