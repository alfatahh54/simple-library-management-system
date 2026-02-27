import { gql } from "apollo-server";

export const typeDefs = gql`
  type Member {
    id: ID!
    name: String!
    email: String!
  }

  type Book {
    id: ID!
    title: String!
    author: String!
    available: Boolean!
    borrowedBy: ID
  }

  type AuthPayload {
    token: String!
  }

  input RegisterInput {
    name: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input CreateBookInput {
    title: String!
    author: String!
  }

  type Query {
    books: [Book!]!
  }

  type Mutation {
    register(input: RegisterInput!): Member!
    login(input: LoginInput!): AuthPayload!
    createBook(input: CreateBookInput!): Book!
    borrowBook(id: ID!): Book!
    returnBook(id: ID!): Book!
  }
`;