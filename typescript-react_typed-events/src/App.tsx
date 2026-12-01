import { useState } from "react";
import type { FormEvent, ChangeEvent, MouseEvent } from "react";
import "./styles.css";

// Step 1: Define a type `Signup` with `name` (string) and `level` (only "beginner",
// "intermediate" or "advanced").

type Level = "beginner" | "intermediate" | "advanced";

type Signup = {
  name: string;
  level: Level;
};

export default function App() {
  const [name, setName] = useState("");
  const [level, setLevel] = useState<Level>("beginner");
  const [signups, setSignups] = useState<Signup[]>([]);

  // Step 2: Type the event of the text input. Use `ChangeEvent<HTMLInputElement>`.
  function handleNameChange(event: ChangeEvent<HTMLInputElement>): void {
    setName(event.target.value);
  }

  // Step 3: Type the event of the select element with `ChangeEvent<HTMLSelectElement>`.
  // `event.target.value` is a `string`, but `level` only allows three values.
  // Fix this, for example with a type assertion (`as Signup["level"]`),
  // and think about why this is not completely safe.
  function handleLevelChange(event: ChangeEvent<HTMLSelectElement>) {
    setLevel(event.target.value as Level);
  }

  // Step 4: Type the event of the form with `FormEvent<HTMLFormElement>`.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSignups([...signups, { name, level }]);
    setName("");
  }

  // Step 5: Type the event of the reset button with `MouseEvent<HTMLButtonElement>`
  // and log `event.currentTarget.textContent`.
  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    console.log(event);
    setSignups([]);
  }

  return (
    <main>
      <h1>Sign up</h1>
      <form onSubmit={(event) => handleSubmit(event)}>
        <input
          type="text"
          value={name}
          onChange={(event) => handleNameChange(event)}
          placeholder="Name"
          required
        />{" "}
        <select value={level} onChange={(event) => handleLevelChange(event)}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>{" "}
        <button type="submit">Sign up</button>
      </form>
      <ul>
        {signups.map((signup, index) => (
          <li key={index}>
            {signup.name} ({signup.level})
          </li>
        ))}
      </ul>
      <button type="button" onClick={(event) => handleReset(event)}>
        Reset
      </button>
    </main>
  );
}
