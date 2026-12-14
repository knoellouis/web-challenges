import { describe, expect, test } from "vitest";
import {
  addBook,
  averageRating,
  countRead,
  filterBooks,
  parseSavedBooks,
  removeBook,
  toggleRead,
  validateNewBook,
} from "./books";
import { initialBooks } from "./data";
import type { NewBook } from "./types";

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

const draft: NewBook = {
  title: "Rebecca",
  author: "Daphne du Maurier",
  genre: "mystery",
  rating: 4,
};

describe("validateNewBook", () => {
  test("requires a title", () => {
    expect(validateNewBook(initialBooks, { ...draft, title: "" })).toBe(
      "Title is required."
    );
  });

  test("treats a title of only spaces as missing", () => {
    expect(validateNewBook(initialBooks, { ...draft, title: "   " })).toBe(
      "Title is required."
    );
  });

  test("requires an author", () => {
    expect(validateNewBook(initialBooks, { ...draft, author: " " })).toBe(
      "Author is required."
    );
  });

  test("rejects the same title and author regardless of upper and lower case", () => {
    expect(
      validateNewBook(initialBooks, {
        ...draft,
        title: "dune",
        author: "FRANK HERBERT",
      })
    ).toBe("This book is already on your shelf.");
  });

  test("rejects a duplicate with spaces around title and author", () => {
    expect(
      validateNewBook(initialBooks, {
        ...draft,
        title: "  Dune ",
        author: " Frank Herbert  ",
      })
    ).toBe("This book is already on your shelf.");
  });

  test("accepts the same title by another author", () => {
    expect(
      validateNewBook(initialBooks, {
        ...draft,
        title: "Dune",
        author: "Someone Else",
      })
    ).toBeNull();
  });

  test("accepts a new book", () => {
    expect(validateNewBook(initialBooks, draft)).toBeNull();
  });
});

describe("addBook", () => {
  test("appends an unread book with the given id", () => {
    const result = addBook(initialBooks, draft, "new-1");
    expect(result).toHaveLength(6);
    expect(result[5]).toEqual({
      id: "new-1",
      title: "Rebecca",
      author: "Daphne du Maurier",
      genre: "mystery",
      rating: 4,
      isRead: false,
    });
  });

  test("trims title and author", () => {
    const result = addBook(
      [],
      { ...draft, title: "  Rebecca ", author: " Daphne du Maurier  " },
      "new-1"
    );
    expect(result[0].title).toBe("Rebecca");
    expect(result[0].author).toBe("Daphne du Maurier");
  });

  test("does not change the original list", () => {
    const books = structuredClone(initialBooks);
    const result = addBook(books, draft, "new-1");
    expect(books).toHaveLength(5);
    expect(result).not.toBe(books);
  });
});

describe("parseSavedBooks", () => {
  test("returns null when nothing is saved", () => {
    expect(parseSavedBooks(null)).toBeNull();
  });

  test("returns null for invalid JSON", () => {
    expect(parseSavedBooks("not json")).toBeNull();
  });

  test("returns null when the data is not an array", () => {
    expect(parseSavedBooks("{}")).toBeNull();
  });

  test("returns null when a book has an unknown genre", () => {
    const books = [{ ...initialBooks[0], genre: "romance" }];
    expect(parseSavedBooks(JSON.stringify(books))).toBeNull();
  });

  test("returns null when a book is missing a field", () => {
    const { author: _author, ...withoutAuthor } = initialBooks[0];
    expect(parseSavedBooks(JSON.stringify([withoutAuthor]))).toBeNull();
  });

  test("returns null when a rating is outside 0 to 5", () => {
    const books = [{ ...initialBooks[0], rating: 6 }];
    expect(parseSavedBooks(JSON.stringify(books))).toBeNull();
  });

  test("returns the saved books", () => {
    expect(parseSavedBooks(JSON.stringify(initialBooks))).toEqual(initialBooks);
  });

  test("keeps an empty shelf empty", () => {
    expect(parseSavedBooks("[]")).toEqual([]);
  });
});
