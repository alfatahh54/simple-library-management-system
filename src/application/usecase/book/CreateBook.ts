import { v4 as uuid } from "uuid";
import { BookRepository } from "../../../domain/repositories/BookRepository";
import { Book } from "../../../domain/entities/Book";

export class CreateBook {
  constructor(private readonly repo: BookRepository) {}

  execute(dto: any) {
    const book = new Book(uuid(), dto.title, dto.author);
    return this.repo.create(book);
  }
}