import { describe, expect, test } from "vitest";
import { render } from "@testing-library/react";
import ReadingProgress from ".";
import type { Book } from "../../types";

let nextId = 0;
function makeBooks(read: number, total: number): Book[] {
  return Array.from({ length: total }, (_, index) => ({
    id: `book-${nextId++}`,
    title: `Book ${index}`,
    author: "Someone",
    genre: "fantasy",
    rating: 0,
    isRead: index < read,
  }));
}

/** The whole rendered text, so extra or missing words make the test fail. */
function renderedText(books: Book[]): string | null {
  const { container } = render(<ReadingProgress books={books} />);
  return container.textContent;
}

describe("ReadingProgress", () => {
  describe("without books", () => {
    test("says that there are no books yet", () => {
      expect(renderedText([])).toBe("No books yet.");
    });
  });

  describe("with several books", () => {
    test("shows read, total and percent", () => {
      expect(renderedText(makeBooks(3, 5))).toBe("3 of 5 books read (60 %)");
    });

    test("shows 0 % when no book is read", () => {
      expect(renderedText(makeBooks(0, 4))).toBe("0 of 4 books read (0 %)");
    });

    test("shows 100 % when all books are read", () => {
      expect(renderedText(makeBooks(2, 2))).toBe("2 of 2 books read (100 %)");
    });

    test("uses 'books' when only one of several books is read", () => {
      expect(renderedText(makeBooks(1, 2))).toBe("1 of 2 books read (50 %)");
    });

    test("counts only the read books, wherever they are in the list", () => {
      const books = makeBooks(0, 4).map((book, index) => ({
        ...book,
        isRead: index === 1 || index === 3,
      }));
      expect(renderedText(books)).toBe("2 of 4 books read (50 %)");
    });
  });

  describe("with exactly one book", () => {
    test("says 'book' when the book is read", () => {
      expect(renderedText(makeBooks(1, 1))).toBe("1 of 1 book read (100 %)");
    });

    test("says 'book' when the book is not read", () => {
      expect(renderedText(makeBooks(0, 1))).toBe("0 of 1 book read (0 %)");
    });
  });

  describe("rounding", () => {
    test("rounds the percent down to a whole number (1 of 3 is 33 %)", () => {
      expect(renderedText(makeBooks(1, 3))).toBe("1 of 3 books read (33 %)");
    });

    test("rounds the percent up to a whole number (2 of 3 is 67 %)", () => {
      expect(renderedText(makeBooks(2, 3))).toBe("2 of 3 books read (67 %)");
    });

    test("rounds 1 of 6 to 17 %", () => {
      expect(renderedText(makeBooks(1, 6))).toBe("1 of 6 books read (17 %)");
    });
  });
});
