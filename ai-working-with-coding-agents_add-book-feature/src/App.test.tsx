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

async function addBookViaForm(
  user: ReturnType<typeof userEvent.setup>,
  title: string,
  author: string
) {
  const form = screen.getByRole("form", { name: "Add a book" });
  if (title) await user.type(within(form).getByLabelText("Title"), title);
  if (author) await user.type(within(form).getByLabelText("Author"), author);
  await user.click(within(form).getByRole("button", { name: "Add book" }));
}

describe("App: add a book", () => {
  test("adds an unread book to the list and counts it", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addBookViaForm(user, "  Rebecca ", " Daphne du Maurier ");

    expect(
      screen.getByRole("heading", { level: 3, name: "Rebecca" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Mark Rebecca as read" })
    ).toBeInTheDocument();
    expect(screen.getByText(/2 of 6 read/)).toBeInTheDocument();
    expect(screen.getByLabelText("Title")).toHaveValue("");
  });

  test("does not add a book without a title", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addBookViaForm(user, "   ", "Daphne du Maurier");

    expect(screen.getByRole("alert")).toHaveTextContent("Title is required.");
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(5);
  });

  test("does not add a book without an author", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addBookViaForm(user, "Rebecca", "");

    expect(screen.getByRole("alert")).toHaveTextContent("Author is required.");
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(5);
  });

  test("rejects a book that is already on the shelf, ignoring case", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addBookViaForm(user, "DUNE", "frank herbert");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "This book is already on your shelf."
    );
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(5);
  });

  test("accepts the same title by another author", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addBookViaForm(user, "Dune", "Someone Else");

    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getAllByRole("heading", { level: 3, name: "Dune" })).toHaveLength(2);
  });
});

describe("App: keep my books", () => {
  test("keeps an added book after the app starts again", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await addBookViaForm(user, "Rebecca", "Daphne du Maurier");
    unmount();

    render(<App />);
    expect(
      screen.getByRole("heading", { level: 3, name: "Rebecca" })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
  });

  test("loads the books saved under 'bookshelf:books'", () => {
    localStorage.setItem(
      "bookshelf:books",
      JSON.stringify([
        {
          id: "x1",
          title: "Rebecca",
          author: "Daphne du Maurier",
          genre: "mystery",
          rating: 4,
          isRead: true,
        },
      ])
    );
    render(<App />);

    const titles = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(titles).toEqual(["Rebecca"]);
    expect(screen.getByText(/1 of 1 read/)).toBeInTheDocument();
  });

  test.each(["not json", "{}", '[{"title":"Broken"}]'])(
    "shows the sample books when the saved data is not valid (%s)",
    (saved) => {
      localStorage.setItem("bookshelf:books", saved);
      render(<App />);
      expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(5);
    }
  );

  test("keeps an empty shelf empty", () => {
    localStorage.setItem("bookshelf:books", "[]");
    render(<App />);
    expect(screen.getByText("No books found.")).toBeInTheDocument();
  });
});
