// Step 1: Write a function `greet` with the `function` keyword.
// It takes a `name` (string) and returns a greeting (string), for example "Hello, Anna!".
// Type the parameter and the return value. Call the function and log the result.
const greet = function (name: string): string {
  return `Hello ${name}`;
};
console.log(greet("Keitha"));
// const greet = function (name: number): number {
//   return name;
// };
// console.log(greet("Keitha"));

// Step 2: Write a function `isAdult` that takes an `age` (number) and returns a boolean:
// `true` if the age is 18 or more. Type the parameter and the return value.
// Call it with 17 and with 18 and log both results.

const isAdult = function (age: number): boolean {
  if (age >= 18) {
    return true;
  } else {
    return false;
  }
};

console.log(isAdult(17));
console.log(isAdult(18));

// Step 3: Write a function `printFullName` that takes a `firstName` and a `lastName` (both strings)
// and prints them to the console, for example "Anna Meier". The function doesn't return anything.
// Type both parameters. Which return type do you have to write? Hover over the function name to check.

const printFullName = function (firstName: string, lastName: string): void {
  console.log(`${firstName} ${lastName}`);
};

printFullName("Keitha", "Noel-Louis");

// Step 4: Write a function `double` as an arrow function and store it in a constant.
// It takes a number and returns it multiplied by two.
// Type the parameter and the return value. Call it and log the result.

const double = (number: number) => number * 2;
console.log(double(12));

// Step 5: Break it on purpose. Try each of the following one after the other.
// Read every error message completely and undo the change afterwards.
// a) Call `double("5")`.
// b) Call `printFullName("Anna")`.
// c) Call `greet("Anna", "Ben")`.
// d) Change `greet` so that it returns the number 42 instead of a string.

// a) double("5"); // Argument of type 'string' is not assignable to parameter of type 'number'.
// b) printFullName("Anna"); // Expected 2 arguments, but got 1.
// c) greet("Anna", "Ben"); // Expected 1 arguments, but got 2.
// d) console.log(greet(42));

// Step 6: TypeScript can guess some types on its own.
// a) Remove the return type from `isAdult`. Hover over the function name: Which return type does TypeScript infer? // Boolean
// const isAdult = function (age: number) {
//   if (age >= 18) {
//     return true;
//   } else {
//     return false;
//   }
// };
// b) Put the return type back. Now remove the type from the parameter `age`. What does TypeScript say? // Parameter 'age' implicitly has an 'any' type.
// const isAdult = function (age): boolean {
//   if (age >= 18) {
//     return true;
//   } else {
//     return false;
//   }
// };
// c) Put the parameter type back.
// const isAdult = function (age: number): boolean {
//   if (age >= 18) {
//     return true;
//   } else {
//     return false;
//   }
// };
//
// Question: Which types does TypeScript guess for you, and which types do you always have to write yourself?
// Answer: variables with an initial value, Function return types,
