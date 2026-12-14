import { describe, expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  test("renders all books", () => {
    render(<App />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(5);
  });

  test("shows only the books of the selected genre", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText("Genre"), "sci-fi");
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
  });

  test("marks a book as read", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", { name: "Mark Gone Girl as read" })
    );
    expect(
      screen.getByRole("button", { name: "Mark Gone Girl as unread" })
    ).toBeInTheDocument();
    expect(screen.getByText(/3 of 5 read/)).toBeInTheDocument();
  });

  test("removes the right book while a genre filter is active", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText("Genre"), "sci-fi");
    await user.click(
      screen.getByRole("button", { name: "Remove Neuromancer" })
    );
    await user.selectOptions(screen.getByLabelText("Genre"), "all");
    const titles = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(titles).toEqual(["Dune", "The Hobbit", "Gone Girl", "Sapiens"]);
  });

  test("shows 'Average rating: 4' for the sample books", () => {
    render(<App />);
    const stats = screen.getByText(/Average rating/);
    expect(within(stats).queryByText("NaN")).toBeNull();
    expect(stats).toHaveTextContent("Average rating: 4");
  });
});

function visibleTitles() {
  return screen
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
}

describe("App: Sort by", () => {
  test("shows the books in their original order by default", () => {
    render(<App />);
    expect(screen.getByLabelText("Sort by")).toHaveValue("none");
    expect(visibleTitles()).toEqual([
      "Dune",
      "The Hobbit",
      "Gone Girl",
      "Neuromancer",
      "Sapiens",
    ]);
  });

  test("sorts by title", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText("Sort by"), "title");
    expect(visibleTitles()).toEqual([
      "Dune",
      "Gone Girl",
      "Neuromancer",
      "Sapiens",
      "The Hobbit",
    ]);
  });

  test("sorts by author", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText("Sort by"), "author");
    // Frank Herbert, Gillian Flynn, J. R. R. Tolkien, William Gibson, Yuval Noah Harari
    expect(visibleTitles()).toEqual([
      "Dune",
      "Gone Girl",
      "The Hobbit",
      "Neuromancer",
      "Sapiens",
    ]);
  });

  test("sorts by rating with the unrated books last", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText("Sort by"), "rating");
    // 3, 4 and 5 stars, then Gone Girl and Sapiens (unrated) in their original order
    expect(visibleTitles()).toEqual([
      "Neuromancer",
      "The Hobbit",
      "Dune",
      "Gone Girl",
      "Sapiens",
    ]);
  });

  test("goes back to the original order", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText("Sort by"), "title");
    await user.selectOptions(screen.getByLabelText("Sort by"), "none");
    expect(visibleTitles()).toEqual([
      "Dune",
      "The Hobbit",
      "Gone Girl",
      "Neuromancer",
      "Sapiens",
    ]);
  });

  test("sorts only the books of the selected genre", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText("Genre"), "sci-fi");
    await user.selectOptions(screen.getByLabelText("Sort by"), "rating");
    expect(visibleTitles()).toEqual(["Neuromancer", "Dune"]);
  });
});

describe("App: ReadingProgress", () => {
  test("shows the reading progress of the sample books", () => {
    render(<App />);
    expect(screen.getByText("2 of 5 books read (40 %)")).toBeInTheDocument();
  });

  test("updates when a book is marked as read", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", { name: "Mark Gone Girl as read" })
    );
    expect(screen.getByText("3 of 5 books read (60 %)")).toBeInTheDocument();
  });

  test("updates when a book is removed", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Remove Sapiens" }));
    expect(screen.getByText("2 of 4 books read (50 %)")).toBeInTheDocument();
  });
});
