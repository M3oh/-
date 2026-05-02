import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { ApiError } from "../utils/api-error.js";
import type { CreateBookInput, UpdateBookInput } from "../validations/book.validation.js";

const bookSelect = {
  id: true,
  title: true,
  description: true,
  price: true,
  image: true,
  condition: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.BookSelect;

type BookRecord = Prisma.BookGetPayload<{ select: typeof bookSelect }>;

function serializeBook(book: BookRecord) {
  return {
    ...book,
    price: Number(book.price),
    condition: book.condition.toLowerCase(),
  };
}

export async function getBooks() {
  const books = await prisma.book.findMany({
    orderBy: { createdAt: "desc" },
    select: bookSelect,
  });

  return books.map(serializeBook);
}

export async function getBookById(id: string) {
  const book = await prisma.book.findUnique({
    where: { id },
    select: bookSelect,
  });

  if (!book) {
    throw new ApiError(404, "Book not found");
  }

  return serializeBook(book);
}

export async function createBook(input: CreateBookInput) {
  const book = await prisma.book.create({
    data: input,
    select: bookSelect,
  });

  return serializeBook(book);
}

export async function updateBook(id: string, input: UpdateBookInput) {
  const book = await prisma.book.update({
    where: { id },
    data: input,
    select: bookSelect,
  });

  return serializeBook(book);
}

export async function deleteBook(id: string) {
  await prisma.book.delete({
    where: { id },
  });
}
