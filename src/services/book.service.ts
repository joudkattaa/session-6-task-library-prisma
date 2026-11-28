
import { prisma } from "../lib/prisma.js";
import type { Book } from "../models/book.js";
import type {
  CreateBookInput,
  UpdateBookInput
} from "../schemas/book.schema.js";
import { HttpError } from "../errors/http-error.js";

export async function getBooks(): Promise<Book[]> {
  return prisma.book.findMany();
}

export async function getBookById(id: string): Promise<Book> {
  const book = await prisma.book.findUnique({
    where: { id }
  });

  if (!book) {
    throw new HttpError(404, "Book not found");
  }

  return book;
}

export async function createBook(
  data: CreateBookInput
): Promise<Book> {
  return prisma.book.create({
    data
  });
}

export async function updateBook(
  id: string,
  data: UpdateBookInput
): Promise<Book> {
  await getBookById(id);

  return prisma.book.update({
    where: { id },
    data
  });
}

export async function deleteBook(id: string): Promise<void> {
  await getBookById(id);

  await prisma.book.delete({
    where: { id }
  });
}
