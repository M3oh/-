import * as bookService from "../services/book.service.js";
import { asyncHandler } from "../utils/async-handler.js";

export const getBooks = asyncHandler(async (_req, res) => {
  const books = await bookService.getBooks();

  res.status(200).json({
    data: books,
  });
});

export const getBookById = asyncHandler(async (req, res) => {
  const book = await bookService.getBookById(req.params.id as string);

  res.status(200).json({
    data: book,
  });
});

export const createBook = asyncHandler(async (req, res) => {
  const book = await bookService.createBook(req.body);

  res.status(201).json({
    message: "Book created successfully",
    data: book,
  });
});

export const updateBook = asyncHandler(async (req, res) => {
  const book = await bookService.updateBook(req.params.id as string, req.body);

  res.status(200).json({
    message: "Book updated successfully",
    data: book,
  });
});

export const deleteBook = asyncHandler(async (req, res) => {
  await bookService.deleteBook(req.params.id as string);

  res.status(200).json({
    message: "Book deleted successfully",
  });
});
