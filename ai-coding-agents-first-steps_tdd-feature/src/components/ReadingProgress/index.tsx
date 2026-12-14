import type { Book } from "../../types";
import { countRead } from "../../books";

type ReadingProgressProps = {
  books: Book[];
};

export default function ReadingProgress({ books }: ReadingProgressProps) {
  const total = books.length;

  if (total === 0) {
    return <p className="reading-progress">No books yet.</p>;
  }

  const read = countRead(books);
  const percent = Math.round((read / total) * 100);
  const noun = total === 1 ? "book" : "books";

  return (
    <p className="reading-progress">
      {`${read} of ${total} ${noun} read (${percent} %)`}
    </p>
  );
}
