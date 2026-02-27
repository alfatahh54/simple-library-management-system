import { MemberRepositoryImpl } from "../../infrastructure/repositories/MemberRepositoryImpl";
import { BookRepositoryImpl } from "../../infrastructure/repositories/BookRepositoryImpl";
import { RegisterMember } from "../../application/usecase/member/RegisterMember";
import { LoginMember } from "../../application/usecase/member/LoginMember";
import { CreateBook } from "../../application/usecase/book/CreateBook";
import { BorrowBook } from "../../application/usecase/book/BorrowBook";
import { ReturnBook } from "../../application/usecase/book/ReturnBook";
import { requireAuth, requireRole } from "./auth";

const memberRepo = new MemberRepositoryImpl();
const bookRepo = new BookRepositoryImpl();

export const resolvers = {
  Query: {
    books: (_: any, __: any, context: any) => {
      requireAuth(context);
      return bookRepo.findAll();
    }
  },

  Mutation: {
    register: async (_: any, { input }: any) => {
      return new RegisterMember(memberRepo).execute(input);
    },

    login: async (_: any, { input }: any) => {
      const token = await new LoginMember(memberRepo).execute(input);
      return { token };
    },

    createBook: (_: any, { input }: any, context: any) => {
      requireRole(context, "ADMIN");
      return new CreateBook(bookRepo).execute(input);
    },

    borrowBook: (_: any, { id }: any, context: any) => {
      requireRole(context, "MEMBER");
      return new BorrowBook(bookRepo).execute(id, context.user.id);
    },

    returnBook: (_: any, { id }: any, context: any) => {
      requireRole(context, "MEMBER");
      return new ReturnBook(bookRepo).execute(id);
    }
  }
};