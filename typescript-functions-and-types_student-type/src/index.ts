// Step 1: Create a type and a student
// a) Define a type `Student` with these properties:
//    - `firstName`
//    - `lastName`
//    - `age`
//    - `grades` (a list of numbers, e.g. [1, 4, 3])
// b) Create a student of type `Student` with some example data.

// type Student = {
//   firstName: string;
//   lastName: string;
//   age: number;
//   grades: number[];
// };
// 1, 2, 3, 1, 1, 2, 3, 2, 1
// Step 2: Print the student
// a) Write a function `printStudent(student: Student): void`.
// b) It should print the student exactly like this:
//
//    Anton Meier (17)
//    ==============================
//    Grades: 1,4,3,1,3,2,1,2
//
//    The second line always has exactly 30 "=" characters.
//    Tip: You don't have to type all 30 "=" by hand. Look up the string method `repeat()`.
// c) Call `printStudent(student)` to check your output.

// const printStudent = function (student: Student): void {
//   console.log(`${student.firstName}(${student.age})
// ${"=".repeat(30)}
// Grades: ${student.grades.map((grade) => grade)}`);
// };

// const anton: Student = {
//   firstName: "Anton",
//   lastName: "Meier",
//   age: 17,
//   grades: [1, 2, 3, 1, 1, 2, 3, 2, 1],
// };

// printStudent(anton);

// Step 3: Some students were absent, so a grade can be missing.
// a) Change the `grades` type so that a grade can also be `undefined`.
// b) Add some `undefined` grades to the student.
// c) Update `printStudent` so that missing grades are printed as "*":
//
//    Grades: 1,2,*,3,1,4,*,5
//
//    Tip: Check your output carefully. TypeScript won't tell you if it looks wrong.

type Student = {
  firstName: string;
  lastName: string;
  age: number;
  grades: (number | undefined)[];
};

const printStudent = function (student: Student): void {
  console.log(`${student.firstName}(${student.age})
${"=".repeat(30)}
Grades: ${student.grades.map((grade) => (grade ? grade : "*"))}`);
};

const anton: Student = {
  firstName: "Anton",
  lastName: "Meier",
  age: 17,
  grades: [1, 2, undefined, 1, 1, undefined, undefined, 2, 1],
};

// printStudent(anton);

// Step 4: Print several students
// a) Create two more students.
// b) Write a function `printAllStudents(students: Student[]): void`
//    that prints every student in the list. Reuse `printStudent` for this.
// c) Call `printAllStudents` with all three students.

const aimee: Student = {
  firstName: "Aimee",
  lastName: "Smod",
  age: 16,
  grades: [1, 2, 1, 1, 1, undefined, undefined, 2, 1],
};

// printStudent(aimee);

const jane: Student = {
  firstName: "Jane",
  lastName: "Ellie",
  age: 19,
  grades: [1, undefined, 1, 1, 1, undefined, undefined, 2, 1],
};

// printStudent(jane);

const printAllStudents = function (students: Student[]): void {
  students.map((student) => printStudent(student));
};

printAllStudents([jane, aimee, anton]);
