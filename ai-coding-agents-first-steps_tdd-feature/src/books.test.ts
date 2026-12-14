import { describe, expect, test } from "vitest";
import {
  averageRating,
  countRead,
  filterBooks,
  removeBook,
  sortBooks,
  toggleRead,
} from "./books";
import { initialBooks } from "./data";
import type { Book } from "./types";

function makeBook(overrides: Partial<Book> & { id: string }): Book {
  return {
    title: "Untitled",
    author: "Unknown",
    genre: "fantasy",
    rating: 0,
    isRead: false,
    ...overrides,
  };
}

const ids = (books: Book[]) => books.map((book) => book.id);

describe("sortBooks", () => {
  describe("general behavior", () => {
    test("sorts ascending by default", () => {
      const books = [
        makeBook({ id: "c", title: "Cherry" }),
        makeBook({ id: "a", title: "Apple" }),
        makeBook({ id: "b", title: "Banana" }),
      ];
      expect(ids(sortBooks(books, "title"))).toEqual(["a", "b", "c"]);
    });

    test("returns a new array", () => {
      const books = [
        makeBook({ id: "a", title: "Apple" }),
        makeBook({ id: "b", title: "Banana" }),
      ];
      const result = sortBooks(books, "title");
      expect(result).not.toBe(books);
      expect(ids(result)).toEqual(["a", "b"]);
    });

    test("does not change the original array", () => {
      const books = [
        makeBook({ id: "c", title: "Cherry", rating: 2 }),
        makeBook({ id: "a", title: "Apple", rating: 0 }),
        makeBook({ id: "b", title: "Banana", rating: 5 }),
      ];
      const snapshot = structuredClone(books);
      sortBooks(books, "title", "asc");
      sortBooks(books, "rating", "desc");
      expect(books).toEqual(snapshot);
    });

    test("returns an empty array for an empty list", () => {
      const books: Book[] = [];
      const result = sortBooks(books, "title");
      expect(result).toEqual([]);
      expect(result).not.toBe(books);
    });

    test("keeps a single book", () => {
      const books = [makeBook({ id: "a" })];
      expect(ids(sortBooks(books, "rating", "desc"))).toEqual(["a"]);
    });
  });

  describe("by title", () => {
    test("sorts ascending, regardless of upper and lower case", () => {
      const books = [
        makeBook({ id: "B", title: "Banana" }),
        makeBook({ id: "c", title: "cherry" }),
        makeBook({ id: "a", title: "apple" }),
      ];
      expect(ids(sortBooks(books, "title", "asc"))).toEqual(["a", "B", "c"]);
    });

    test("sorts descending, regardless of upper and lower case", () => {
      const books = [
        makeBook({ id: "a", title: "apple" }),
        makeBook({ id: "B", title: "Banana" }),
        makeBook({ id: "c", title: "cherry" }),
      ];
      expect(ids(sortBooks(books, "title", "desc"))).toEqual(["c", "B", "a"]);
    });

    test("keeps the original order of titles that differ only in case", () => {
      const books = [
        makeBook({ id: "first", title: "dune" }),
        makeBook({ id: "second", title: "Dune" }),
        makeBook({ id: "third", title: "DUNE" }),
      ];
      expect(ids(sortBooks(books, "title", "asc"))).toEqual([
        "first",
        "second",
        "third",
      ]);
      expect(ids(sortBooks(books, "title", "desc"))).toEqual([
        "first",
        "second",
        "third",
      ]);
    });
  });

  describe("by author", () => {
    test("sorts ascending, regardless of upper and lower case", () => {
      const books = [
        makeBook({ id: "z", author: "Zadie Smith" }),
        makeBook({ id: "a", author: "agatha Christie" }),
        makeBook({ id: "f", author: "Frank Herbert" }),
      ];
      expect(ids(sortBooks(books, "author"))).toEqual(["a", "f", "z"]);
    });

    test("sorts descending, regardless of upper and lower case", () => {
      const books = [
        makeBook({ id: "a", author: "agatha Christie" }),
        makeBook({ id: "z", author: "Zadie Smith" }),
        makeBook({ id: "f", author: "Frank Herbert" }),
      ];
      expect(ids(sortBooks(books, "author", "desc"))).toEqual(["z", "f", "a"]);
    });

    test("keeps the original order of books by the same author", () => {
      const books = [
        makeBook({ id: "t2", author: "Tolkien", title: "Two Towers" }),
        makeBook({ id: "a", author: "Asimov" }),
        makeBook({ id: "t1", author: "Tolkien", title: "Fellowship" }),
      ];
      expect(ids(sortBooks(books, "author"))).toEqual(["a", "t2", "t1"]);
      expect(ids(sortBooks(books, "author", "desc"))).toEqual([
        "t2",
        "t1",
        "a",
      ]);
    });
  });

  describe("by rating", () => {
    test("sorts ascending by the number of stars", () => {
      const books = [
        makeBook({ id: "r5", rating: 5 }),
        makeBook({ id: "r1", rating: 1 }),
        makeBook({ id: "r3", rating: 3 }),
      ];
      expect(ids(sortBooks(books, "rating"))).toEqual(["r1", "r3", "r5"]);
    });

    test("sorts descending by the number of stars", () => {
      const books = [
        makeBook({ id: "r1", rating: 1 }),
        makeBook({ id: "r5", rating: 5 }),
        makeBook({ id: "r3", rating: 3 }),
      ];
      expect(ids(sortBooks(books, "rating", "desc"))).toEqual([
        "r5",
        "r3",
        "r1",
      ]);
    });

    test("puts unrated books last when sorting ascending", () => {
      const books = [
        makeBook({ id: "r0", rating: 0 }),
        makeBook({ id: "r4", rating: 4 }),
        makeBook({ id: "r2", rating: 2 }),
      ];
      expect(ids(sortBooks(books, "rating", "asc"))).toEqual([
        "r2",
        "r4",
        "r0",
      ]);
    });

    test("puts unrated books last when sorting descending", () => {
      const books = [
        makeBook({ id: "r2", rating: 2 }),
        makeBook({ id: "r0", rating: 0 }),
        makeBook({ id: "r4", rating: 4 }),
      ];
      expect(ids(sortBooks(books, "rating", "desc"))).toEqual([
        "r4",
        "r2",
        "r0",
      ]);
    });

    test("keeps the original order of several unrated books in both directions", () => {
      const books = [
        makeBook({ id: "u1", rating: 0 }),
        makeBook({ id: "r3", rating: 3 }),
        makeBook({ id: "u2", rating: 0 }),
        makeBook({ id: "r5", rating: 5 }),
        makeBook({ id: "u3", rating: 0 }),
      ];
      expect(ids(sortBooks(books, "rating", "asc"))).toEqual([
        "r3",
        "r5",
        "u1",
        "u2",
        "u3",
      ]);
      expect(ids(sortBooks(books, "rating", "desc"))).toEqual([
        "r5",
        "r3",
        "u1",
        "u2",
        "u3",
      ]);
    });

    test("keeps the original order of books with the same rating in both directions", () => {
      const books = [
        makeBook({ id: "a4", rating: 4 }),
        makeBook({ id: "r2", rating: 2 }),
        makeBook({ id: "b4", rating: 4 }),
        makeBook({ id: "c4", rating: 4 }),
      ];
      expect(ids(sortBooks(books, "rating", "asc"))).toEqual([
        "r2",
        "a4",
        "b4",
        "c4",
      ]);
      expect(ids(sortBooks(books, "rating", "desc"))).toEqual([
        "a4",
        "b4",
        "c4",
        "r2",
      ]);
    });

    test("keeps the order when all books are unrated", () => {
      const books = [
        makeBook({ id: "u1", rating: 0 }),
        makeBook({ id: "u2", rating: 0 }),
      ];
      expect(ids(sortBooks(books, "rating", "asc"))).toEqual(["u1", "u2"]);
      expect(ids(sortBooks(books, "rating", "desc"))).toEqual(["u1", "u2"]);
    });
  });
});

describe("filterBooks", () => {
  test("filters by genre", () => {
    const result = filterBooks(initialBooks, { genre: "sci-fi", query: "" });
    expect(result.map((book) => book.title)).toEqual(["Dune", "Neuromancer"]);
  });

  test("returns all books for the genre 'all'", () => {
    expect(filterBooks(initialBooks, { genre: "all", query: "" })).toHaveLength(
      5
    );
  });

  test("finds a title regardless of upper and lower case", () => {
    const result = filterBooks(initialBooks, { genre: "all", query: "dune" });
    expect(result.map((book) => book.title)).toEqual(["Dune"]);
  });

  test("ignores spaces around the search text", () => {
    const result = filterBooks(initialBooks, { genre: "all", query: " Dune " });
    expect(result).toHaveLength(1);
  });
});

describe("toggleRead", () => {
  test("toggles the read status of one book", () => {
    const result = toggleRead(structuredClone(initialBooks), "b3");
    expect(result.find((book) => book.id === "b3")?.isRead).toBe(true);
    expect(result.find((book) => book.id === "b1")?.isRead).toBe(true);
  });

  test("does not change the original list", () => {
    const books = structuredClone(initialBooks);
    const result = toggleRead(books, "b3");
    expect(books.find((book) => book.id === "b3")?.isRead).toBe(false);
    expect(result).not.toBe(books);
  });
});

describe("removeBook", () => {
  test("removes the book with the given id", () => {
    const result = removeBook(initialBooks, "b2");
    expect(result.map((book) => book.id)).toEqual(["b1", "b3", "b4", "b5"]);
  });
});

describe("countRead", () => {
  test("counts the read books", () => {
    expect(countRead(initialBooks)).toBe(2);
  });
});

describe("averageRating", () => {
  test("averages only the rated books", () => {
    expect(averageRating(initialBooks)).toBe(4);
  });

  test("returns null when no book is rated", () => {
    expect(averageRating([initialBooks[2], initialBooks[4]])).toBeNull();
  });

  test("returns null for an empty list", () => {
    expect(averageRating([])).toBeNull();
  });
});
