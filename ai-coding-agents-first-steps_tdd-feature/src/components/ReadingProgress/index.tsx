import type { Book } from "../../types";

type ReadingProgressProps = {
  books: Book[];
};

// Stub: not implemented yet (TDD red step).
export default function ReadingProgress(_props: ReadingProgressProps) {
  return <p className="reading-progress"></p>;
}
