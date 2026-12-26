// Arithmetic operators in JavaScript:

/**
*   + (addition) => Note: It can also be used to concatenate strings.
*   - (subtraction)
*   * (multiplication)
*   / (division)
*   % (modulus)
*   ** (exponentiation)

    ++ (increment) => It increases the value of a variable by 1.
    -- (decrement) => It decreases the value of a variable by 1.

# Precedence of arithmetic operators in JavaScript:

1. Parentheses ()
2. Exponentiation **
3. Multiplication *, Division /, and Modulus %
4. Addition + and Subtraction -


*/

// const num1 = 5;
// const num2 = 10;

// console.log(num1 + num2);  // => 15
// console.log(num1 - num2);  // => -5
// console.log(num1 * num2);  // => 50
// console.log(num1 / num2);  // => 0.5


//////////////////////////////////////////
// const num1 = 10;
// const num2 = 3;

// console.log(num1 + num2);  // => 13
// console.log(num1 - num2);  // => 7
// console.log(num1 * num2);  // => 30
// console.log(num1 / num2);  // => 3.333...
// console.log(num1 % num2);  // => 1
// console.log(num1 ** num2); // => 1000 (10 * 10 * 10)

//////////////////////////////////////////

// const num1 = 10;
// const num2 = 5;

// console.log(num1 + num2 + num1 + num2);  // => 30


//////////////////////////////////////////

// const num1 = 5;
// const num2 = 2;
// const num3 = 10;

// console.log(num1 + num2 * num3);    // => 25
// console.log((num1 + num2) * num3);  // => 70
// console.log(num1*num2/num3);        // => 1


///////////////////////////////////////////

// let counter = 1;
// Postfix increment operator (counter++) => It increases the value of
// counter by 1, but returns the original value before incrementing:

// counter++;  // => 2
// counter++;  // => 3
// counter++;  // => 4
// counter++;  // => 5

// Prefix increment operator (++counter) => It increases the value of
// counter by 1, and returns the new value after incrementing:
// ++counter;  // => 2
// ++counter;  // => 3
// ++counter;  // => 4
// ++counter;  // => 5
// console.log(counter); // => 5

//////////////////////////////////////////////////////////////////

// let counter = 1;

// Postfix increment operator (counter++) => It increases the value of
// counter by 1, but returns the original value before incrementing:
// console.log(counter++); // => 1
// console.log(counter);   // => 2

// Prefix increment operator (++counter) => It increases the value of
// counter by 1, and returns the new value after incrementing:
// console.log(++counter); // => 2
// console.log(counter);   // => 2

//////////////////////////////////////////////////////////////////

// let counter = 10;
// console.log(--counter);   // => 9
// console.log(--counter);   // => 8
// console.log(counter);     // => 8

//////////////////////////////////////////////////////////////////

// let counter = 0;
// const step = 2;
// counter = counter + step;
// console.log(counter);  // => 2

// counter = counter + step;
// console.log(counter);  // => 4

// counter = counter + step;
// console.log(counter);  // => 6

// let counter = 0;
// const step = 2;
// counter += step;        // <=> counter = counter + step
// console.log(counter);   // => 2

// counter += step;        //  <=> counter = counter + step
// console.log(counter);   // => 4

// counter += step;        // <=> counter = counter + step
// console.log(counter);   // => 6

/////////////////////////////////////////////////////////////

// let counter = 2;
// counter *= 2;           // <=> counter = counter * 2
// counter *= 2;           // <=> counter = counter * 2
// counter *= 2;           // <=> counter = counter * 2
// console.log(counter);   // => 16


/////////////////////////////////////////////////////////////

// let counter = 2;
// counter **= 10;
// console.log(counter);  // => 1024

/////////////////////////////////////////////////////////////

// const num1 = 10;
// const num2 = 'Luiz';
// console.log(num1 * num2); // NaN => Not a Number

// const num1 = 10;
// const num2 = '5';
// console.log(num1 * num2);  // => 50 =>
// // Note: An implicit conversion of num2 to the number type was done

// console.log(num + num2); // => 105
// // Note: There was an implicit conversion of num1 to a string and,
// // after that, two strings were concatenated
// console.log(typeof num2)   // => string

//////////////////////////////////////////////////////////////////

// const num1 = 10;
// // const num2 = parseInt('5');
// const num2 = parseInt('5.2');

// console.log(num1 + num2); // => 15
// console.log(typeof num2); // => number
// // Note: An explicit conversion of num2 to a number (integer)
// was done using parseInt().


////////////////////////////////////////////////////////////////////

const num1 = 10;
// const num2 = parseInt('5');
// const num2 = parseFloat('5.2');
const num2 = Number('5.2');

console.log(num1 + num2); // => 15.2
console.log(typeof num2); // => number
// Note: An explicit conversion of num2 to a number (float) was done
// using parseFloat() or Number().


