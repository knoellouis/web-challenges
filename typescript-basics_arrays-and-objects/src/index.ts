// Step 1: Create a `string[]` called `hobbies` with at least three entries.
let hobbies: string[] = ["tennis", "dancing", "baking"];

// Step 2: Create a `number[]` called `grades`. Add another grade with `push`.
let grades: number[] = [98, 88, 76, 99];
grades.push(100);

// Step 3: Try to push a string into `grades`. Read the error message, then remove the line again.
// grades.push("sixty"); //Argument of type 'string' is not assignable to parameter of type 'number'.

// Step 4: Create an object `student` with the typed properties
// `name: string`, `age: number`, `isStudent: boolean` and `grades: number[]`.
let student: {
  name: string;
  age: number;
  isStudent: boolean;
  grades: number[];
} = {
  name: "Jessica",
  age: 24,
  isStudent: true,
  grades: [100, 92, 86, 99],
};

// Step 5: Print the `name` and the `grades` of `student`.
console.log(student.name, student.grades);

// Step 6: Create an array `students` that holds at least two such student objects.
// How would you type it? Which part is annoying to write twice?
let students: {
  name: string;
  age: number;
  isStudent: boolean;
  grades: number[];
}[] = [
  {
    name: "Jill",
    age: 26,
    isStudent: true,
    grades: [100, 92, 86, 99],
  },
  {
    name: "Thomas",
    age: 29,
    isStudent: true,
    grades: [100, 92, 86, 99],
  },
];

console.log(students[0].name);
