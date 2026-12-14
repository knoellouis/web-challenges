import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddBookForm from ".";

describe("AddBookForm", () => {
  test("calls onAdd with the entered book", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn(() => null);
    render(<AddBookForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText("Title"), "Rebecca");
    await user.type(screen.getByLabelText("Author"), "Daphne du Maurier");
    await user.selectOptions(screen.getByLabelText("Book genre"), "mystery");
    await user.selectOptions(screen.getByLabelText("Rating"), "4");
    await user.click(screen.getByRole("button", { name: "Add book" }));

    expect(onAdd).toHaveBeenCalledWith({
      title: "Rebecca",
      author: "Daphne du Maurier",
      genre: "mystery",
      rating: 4,
    });
  });

  test("offers the four genres and the ratings 'not rated' to 5", () => {
    render(<AddBookForm onAdd={() => null} />);
    expect(
      screen.getAllByRole("option", { name: /Fantasy|Sci-Fi|Mystery|Non-fiction/ })
    ).toHaveLength(4);
    expect(screen.getByLabelText("Rating")).toHaveDisplayValue("Not rated");
    expect(
      screen.getByRole("option", { name: "5" })
    ).toBeInTheDocument();
  });

  test("shows the error from onAdd and keeps the entered values", async () => {
    const user = userEvent.setup();
    render(<AddBookForm onAdd={() => "Author is required."} />);

    await user.type(screen.getByLabelText("Title"), "Rebecca");
    await user.click(screen.getByRole("button", { name: "Add book" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Author is required.");
    expect(screen.getByLabelText("Title")).toHaveValue("Rebecca");
  });

  test("clears the form and the error after a book was added", async () => {
    const user = userEvent.setup();
    const onAdd = vi
      .fn<() => string | null>()
      .mockReturnValueOnce("Title is required.")
      .mockReturnValueOnce(null);
    render(<AddBookForm onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: "Add book" }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Title"), "Rebecca");
    await user.type(screen.getByLabelText("Author"), "Daphne du Maurier");
    await user.selectOptions(screen.getByLabelText("Book genre"), "mystery");
    await user.selectOptions(screen.getByLabelText("Rating"), "4");
    await user.click(screen.getByRole("button", { name: "Add book" }));

    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByLabelText("Title")).toHaveValue("");
    expect(screen.getByLabelText("Author")).toHaveValue("");
    expect(screen.getByLabelText("Book genre")).toHaveValue("fantasy");
    expect(screen.getByLabelText("Rating")).toHaveValue("0");
  });
});
