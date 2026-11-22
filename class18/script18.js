// Functions (basics):


// function greeting(){
//     console.log("Good morning!");
// }

// greeting();  // => Good morning!


///////////////////////////////////////////////////////////////////

// function greeting(name){
//     console.log(`Good morning, ${name}!`);
// }

// greeting('Luiz');  // => Good morning, Luiz!
// greeting('Maria');  // => Good morning, Maria!
// greeting('Felipe');  // => Good morning, Felipe!

// const bar = greeting('Luiz');
// console.log(bar);  // => undefined


///////////////////////////////////////////////////////////////////

// function greeting(name){
//     console.log(`Good morning, ${name}!`);
//     return 123456;
// }

// const bar = greeting('Luiz');
// console.log(bar);  // => 123456

///////////////////////////////////////////////////////////////////

// function greeting(name){
//     return `Good morning, ${name}!`;
// }

// const bar = greeting('Luiz');
// console.log(bar);  // => Good morning, Luiz!

///////////////////////////////////////////////////////////////////

// function sum(x, y){
//     const result = x + y;
//     return result;
// }

// console.log(sum(2, 2));  // => 4
// console.log(sum(3, 1));  // => 4
// console.log(sum(5, 10));  // => 15


///////////////////////////////////////////////////////////////////

// function sum(x, y){
//     const result = x + y;
//     return result;
// }

// console.log(sum(2, 2));  // => 4
// console.log(result);  // => ReferenceError: result is not defined

// const result = sum(2, 2);
// console.log(result);  // => 4

// Notes:
//1) Explanation: The variable `result` is
// defined inside the function `sum`, so it is not accessible outside
// of that function. When we try to log `result` directly, it throws a
// ReferenceError because `result` is not defined in the global scope.
//  However, when we call `sum(2, 2)` and assign its return value to a
// new variable `result` in the global scope, we can then log that
// variable successfully.
// 2) The `return` statement in the `sum` function allows us to get
// the result of the addition and use it outside of the function. After
// return is executed, the function stops executing and returns the
// value to the caller. No


// const result = sum();
// console.log(result);  // => NaN

// const result = sum(5);
// console.log(result);  // => NaN

// const result = sum(5, 10);
// console.log(result);  // => 15

// const result = sum('Luiz', ' Otávio');
// console.log(result);  // => Luiz Otávio

///////////////////////////////////////////////////////////////////


// function sum(x = 1, y = 1){
//     const result = x + y;
//     return result;
// }

// // const result = sum();
// // console.log(result);  // => 2

// // const result = sum(4);
// // console.log(result);  // => 5

// const result = sum(4, 2);
// console.log(result);  // => 6


///////////////////////////////////////////////////////////////////

// const root = function(n) {
//     // return Math.sqrt(n);
//     return n ** 0.5;
// };


// const root = (n) => {
//     // return Math.sqrt(n);
//     return n ** 0.5;
// };

const root = n => n ** 0.5;

console.log(root(9));   // => 3
console.log(root(16));  // => 4
console.log(root(25));  // => 5

