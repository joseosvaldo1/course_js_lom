/**

* # if, else if and else - part II:

The **`if`** and **`else`** statements in JavaScript allow your code to
make decisions and execute different blocks of instructions depending on
whether a condition evaluates to `true` or `false`.

### 1. Basic structure (`if`)

Executes a block of code only if the condition inside the parentheses
is true.


let age = 20;

if (age >= 18) {
  console.log("You are an adult.");
}



### 2. Adding an alternative (`else`)

Defines what happens if the `if` condition is false.


let hour = 15;

if (hour < 12) {
  console.log("Good morning!");
} else {
  console.log("Good afternoon or good evening!");
}



### 3. Multiple conditions (`else if`)

Allows you to test multiple conditions in sequence. JavaScript runs the
first block that evaluates to true and skips the rest.


let score = 75;

if (score >= 90) {
  console.log("Passed with distinction!");
} else if (score >= 60) {
  console.log("Passed.");
} else {
  console.log("Failed.");
}


---

### Key details

* **Comparison operators:** To build conditions, use `===` (equal in value
and type), `!==` (not equal), `>` (greater than), `<` (less than), `>=`
(greater than or equal to), and `<=` (less than or equal to). Avoid using
a single `=` inside an `if`, as it assigns a value instead of comparing.
* **Truthy and Falsy values:** JavaScript evaluates any expression as either
true or false. Values such as `0`, `""` (empty string), `null`, `undefined`,
and `NaN` are considered *falsy*. Everything else is considered *truthy*.
* **Ternary operator:** For simple, single-line checks, you can shorten an
`if/else` using `?` and `:`:


let status = age >= 18 ? "Adult" : "Minor";


///////////////////////////////////////////////////////////////////////

 */

// const number = 10;

// if (number >= 0){
//     console.log(`Yes, the number ${number} is greater than 0.`);
// }


///////////////////////////////////////////////////////////////////////

// const number = 10;

// if (number >= 0 && number <= 5){
//     console.log(`Yes, the number ${number} is between 0 and 5.`);
// } else {
//     console.log(`Yes, the number ${number} isn't between 0 and 5.`);
// }

///////////////////////////////////////////////////////////////////////

const number = 10;

if (number >= 10){
    console.log(`The number ${number} is greater than or equalto 10.`);
}

if (number >= 0 && number <= 5){
    console.log(`The number ${number} is between 0 and 5.`);
} else if (number >= 6 && number <= 8) {
    console.log(`The number ${number} is between 6 and 8.`);
} else if (number >= 9 && number <= 11) {
    console.log(`The number ${number} is between 9 and 11.`);
} else {
    console.log(`The number ${number} is greater than 11.`)
}

console.log("... The rest of the code.");
