import type { Book, Genre, GenreFilter, NewBook } from "./types";

const GENRES: Genre[] = ["fantasy", "sci-fi", "mystery", "non-fiction"];

type Filter = {
  genre: GenreFilter;
  query: string;
};

export function filterBooks(books: Book[], { genre, query }: Filter): Book[] {
  const normalizedQuery = query.trim().toLowerCase();
  return books.filter(
    (book) =>
      (genre === "all" || book.genre === genre) &&
      book.title.toLowerCase().includes(normalizedQuery)
  );
}

export function toggleRead(books: Book[], id: string): Book[] {
  return books.map((book) =>
    book.id === id ? { ...book, isRead: !book.isRead } : book
  );
}

export function removeBook(books: Book[], id: string): Book[] {
  return books.filter((book) => book.id !== id);
}

export function countRead(books: Book[]): number {
  return books.filter((book) => book.isRead).length;
}

/** Average of all rated books, rounded to one decimal. `null` if no book is rated. */
export function averageRating(books: Book[]): number | null {
  const rated = books.filter((book) => book.rating > 0);
  if (rated.length === 0) {
    return null;
  }
  const sum = rated.reduce((total, book) => total + book.rating, 0);
  return Math.round((sum / rated.length) * 10) / 10;
}

function sameText(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

/** Returns an error message for the reader, or `null` if the book can be added. */
export function validateNewBook(books: Book[], draft: NewBook): string | null {
  if (draft.title.trim() === "") {
    return "Title is required.";
  }
  if (draft.author.trim() === "") {
    return "Author is required.";
  }
  const isDuplicate = books.some(
    (book) =>
      sameText(book.title, draft.title) && sameText(book.author, draft.author)
  );
  return isDuplicate ? "This book is already on your shelf." : null;
}

/** Appends a new, unread book with trimmed title and author. */
export function addBook(books: Book[], draft: NewBook, id: string): Book[] {
  return [
    ...books,
    {
      id,
      title: draft.title.trim(),
      author: draft.author.trim(),
      genre: draft.genre,
      rating: draft.rating,
      isRead: false,
    },
  ];
}

function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const book = value as Record<string, unknown>;
  return (
    typeof book.id === "string" &&
    typeof book.title === "string" &&
    typeof book.author === "string" &&
    GENRES.includes(book.genre as Genre) &&
    Number.isInteger(book.rating) &&
    (book.rating as number) >= 0 &&
    (book.rating as number) <= 5 &&
    typeof book.isRead === "boolean"
  );
}

/** Parses the saved shelf. `null` if nothing is saved or the data is not valid. */
export function parseSavedBooks(raw: string | null): Book[] | null {
  if (raw === null) {
    return null;
  }
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  return Array.isArray(data) && data.every(isBook) ? data : null;
}
