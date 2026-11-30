// Step 1: Predict the type of each variable below. Write your prediction into the comment,
// THEN hover over the variable in your editor and compare. Mark every wrong prediction with ❌ and think about why.

let city = "Berlin"; // Prediction: string
let population = 3_700_000; // Prediction: bigINT ❌ correct: number
let isCapital = true; // Prediction: boolean
const hobbies = ["climbing", "reading"]; // Prediction: string[]
const grades = [1, 3, 2]; // Prediction: number[]
const student = { name: "Max", age: 22 }; // Prediction: {}

// Step 2: TypeScript also infers types for values that are calculated from other variables. Predict these as well.

const firstHobby = hobbies[0]; // Prediction: string
const gradeCount = grades.length; // Prediction: number
const shout = city.toUpperCase(); // Prediction: string

// Step 3: These two lines look almost the same. Predict their types, then hover. Why are they different?

const language = "TypeScript"; // Prediction: string
let framework = "React"; // Prediction: string

// Step 4: This array may surprise you. Predict its type, then hover.
// Don't worry about the `|` yet: you will learn its name in the next session.

const mixed = [1, "two", 3]; // Prediction: (string | number)[]

// Step 5: Which of these lines cause an error? Write "error" or "ok" behind each line.
// Then remove the `//` of one line after the other and check your prediction. Read every error message.
// Comment the line out again afterwards.

// city = 42; // Prediction: error
// city = "Hamburg"; // Prediction: ok
// hobbies.push(3); // Prediction: error
// grades[0] = "A"; // Prediction: error
// student.age = "23"; // Prediction: error
// student.email = "max@example.com"; // Prediction: ok ❌ error
// language = "JavaScript"; // Prediction: ok ❌ error because it's assigning to a constant
// framework = "Vue"; // Prediction: ok
// mixed.push(true); // Prediction: ok ❌ boolean not assignable to string | number

// Step 6: Create an empty array `tags` that may only hold strings.
let tags: string[] = [];
// Make sure that `tags.push(1)` is an error. Remove the line again afterwards.
// tags.push(1);
// Question: Compared to `hobbies`, which part of the code did you have to add for `tags`? Why can't TypeScript infer it here?
// Answer: For tags I had to add string[]. TypeScript infers types by looking at the values. In hobbies there were strings inside, but tags starts as empty array, so there's nothing to look at

// Question: When can you leave out a type annotation, and when do you need one?
// Answer: I need one when there's no value yet, or the value doesn't show what type it should hold (like an empty array)
