// Snippet 1
// let count: number = "3"; // should be 3 not "3"
let count: number = 3;

// Snippet 2
// const names: string[] = ["Anna", "Ben", 42]; // should be "42" not 42
const names: string[] = ["Anna", "Ben", "42"];

// Snippet 3
// const user: { name: string; age: number } = { name: "Max" }; // age is missing
// console.log(user.email); // there is no email in the user object there its undefined.

const user: { name: string; age: number; email: string } = {
  name: "Max",
  age: 23,
  email: "max@email.com",
}; // age is missing
console.log(user.email); // there is no email in the user object there its undefined.

// Snippet 4
// const counter = undefined;
// const next = counter + 1; // cannot add 1 to undefined.
// console.log(next);

const counter = 0;
const next = counter + 1;
console.log(next);

// Question 1: Why would JavaScript not report any of these errors before running the code?

// Javascript would treat the values of variables as defined (let count number = "3"),
// as well as for the array of strings and number, it will run the code for the object
// but then say that user.email is undefined, and for the last one it will return NaN

// Question 2: Which of the errors would be the hardest to find in a large JavaScript project?
// I would say snippet 2, given that it's an array and numbers can be easily overlooked when
// they are supposed to be strings but are given as numbers and vice versa
