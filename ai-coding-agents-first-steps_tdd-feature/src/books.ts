import type { Book, GenreFilter } from "./types";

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

export type SortKey = "title" | "author" | "rating";
export type SortDirection = "asc" | "desc";

/**
 * Returns a new, sorted array (the original is not changed).
 * Title and author ignore upper and lower case. Unrated books (0) always come
 * last when sorting by rating. Equal books keep their original order.
 */
export function sortBooks(
  books: Book[],
  key: SortKey,
  direction: SortDirection = "asc"
): Book[] {
  const sign = direction === "asc" ? 1 : -1;

  return books.toSorted((a, b) => {
    if (key === "rating") {
      const aUnrated = a.rating === 0;
      const bUnrated = b.rating === 0;
      if (aUnrated || bUnrated) {
        return Number(aUnrated) - Number(bUnrated);
      }
      return sign * (a.rating - b.rating);
    }
    return sign * a[key].toLowerCase().localeCompare(b[key].toLowerCase());
  });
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
