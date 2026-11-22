// A little more about numbers in JavaScript:



// IEEE 754-2008 standard => Standard followed by JavaScript in
// relation to the representation of numbers, both integers and
// decimals.

// IEEE 754-2008 standard => Standard followed by JavaScript in
// relation to the representation of numbers, both integers and
// decimals.

// let num1 = 1;       // number
// let num2 = 2.5;     // number

// console.log(num1 + num2); // 3.5

// console.log(num1.toString() + num2);   // "12.5"

// console.log(typeof num1);              // number
// num1 = num1.toString();                // Type conversion from number
                                          // to string
// console.log(typeof num1);              // string


////////////////////////////////////////////////////////////////////

// let num1 = 1500;       // number
// let num2 = 2.5;        // number

// console.log(num1.toString(2));    // 10111011100

////////////////////////////////////////////////////////////////////


// let num1 = 10;                      // number
// let num2 = 2.5;                     // number

// console.log(num1.toString(2));      // 1010

////////////////////////////////////////////////////////////////////

// let num1 = 10.5789551255547;         // number
// let num2 = 2.5;                      // number

// console.log(num1.toFixed(2));       // 10.58
// console.log(num1.toFixed(4));       // 10.579

////////////////////////////////////////////////////////////////////

// let num1 = 10;                              // number
// let num2 = 2.5;                             // number

// console.log(Number.isInteger(num1));        // true
// console.log(Number.isInteger(num2));        // false

// let temp = num1 * "Hello";
// console.log(temp);                           // NaN
// console.log(Number.isNaN(temp));             // true

// temp = num1 * "5";
// console.log(temp);                           // 50
// console.log(Number.isNaN(temp));             // false

// temp = num1 + "5";
// console.log(temp);                           // 105
// console.log(Number.isNaN(temp));             // false


////////////////////////////////////////////////////////////////////


// let num1 = 0.7;
// let num2 = 0.1;

// // console.log(num1 + num2);         // => 0.7999999999999999

// num1 += num2;    // 0.8
// num1 += num2;    // 0.9
// num1 += num2;    // 1.0

// console.log(num1);                   // => 0.9999999999999999

// num1 = num1.toFixed(2);  // => "1.00"
// console.log(num1);       // => "1.00"
// console.log(Number.isInteger(1.00));  // => true
// console.log(Number.isInteger(num1));  // => false

// num1 = parseFloat(num1);                     // => 1
// console.log(Number.isInteger(num1));         // => true


////////////////////////////////////////////////////////////////////


// let num1 = 0.7;
// let num2 = 0.1;

// // console.log(num1 + num2);         // => 0.7999999999999999

// num1 += num2;    // 0.8
// num1 += num2;    // 0.9
// num1 += num2;    // 1.0
// num1 += num2;    // 1.1
// num1 += num2;    // 1.2
// num1 += num2;    // 1.3
// num1 += num2;    // 1.4
// num1 += num2;    // 1.5
// num1 += num2;    // 1.6
// num1 += num2;    // 1.7
// num1 += num2;    // 1.8
// num1 += num2;    // 1.9
// num1 += num2;    // 2.0

// console.log(num1);                           // => 2.0000000000000004

// // num1 = parseFloat(num1.toFixed(2));
// num1 = Number(num1.toFixed(2));

// console.log(num1);                           // => 2
// console.log(Number.isInteger(2.00));         // => true
// console.log(Number.isInteger(num1));         // => true

// console.log(Number.isInteger(num1));         // => true


////////////////////////////////////////////////////////////////////

let num1 = 0.7;
let num2 = 0.1;

// console.log(num1 + num2);                   // => 0.7999999999999999

num1 = ((num1 * 100) + (num2 * 100)) / 100;   // => 0.8
num1 = ((num1 * 100) + (num2 * 100)) / 100;   // => 0.9
num1 = ((num1 * 100) + (num2 * 100)) / 100;   // => 1.0


console.log(num1);                           // => 0.8
console.log(Number.isInteger(num1));         // => false
