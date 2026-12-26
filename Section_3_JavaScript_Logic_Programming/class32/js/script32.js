/*
# More differences between var, let, and const:




*/


// let name = 'Luiz';
// var name2 = 'Luiz';

// Let don´t allow redeclaration of the same variable in the same scope,
// while var does. For example:

// var name2 = 'Otavio'; // This is valid because 'name2' was declared with var

// let name = 'Otavio'; // This will throw an error because 'name' has already
//  been declared with let.
// SyntaxError: Identifier 'name' has already been declared

// console.log(name2); // =>  Otavio


////////////////////////////////////////////////////////////////////////

// let name = 'Luiz';
// var name2 = 'Luiz';

// const flag = true;

// // Let and const have block scope, while var has function scope. For example:
// if (flag) {
//     let name = 'Otavio'; // This is valid because 'name' is declared
//                          // in a different block scope
//     // var name2 = 'Otavio'; // This is valid because 'name2' is declared
//                             // with var, which has function scope
//     // console.log(name, name2 );  // => Otavio, Luiz
//     if(flag){
//         let name = 'Other';
//         console.log(name, name2); // => Other, Luiz
//     };
// };


////////////////////////////////////////////////////////////////////////

// let name = 'Luiz';
// var name2 = 'Luiz';

// // var name2 = 'Otavio'; // This is valid because 'name2' was declared with var
// // and var

// //  console.log(name, name2); // => Luiz Otavio

// const flag = true;

// // Let and const have block scope, while var has function scope. For example:
// if (flag) {
//     let name = 'Otavio';
//     // var name2 = 'Otavio';  // name2 is redeclared with var, which has function scope
//     // console.log(name, name2);

//     if(flag){
//         let name = 'Other';
//         var name2 = 'Otavio';  // name2 is redeclared with var, which has function scope
//         console.log(name, name2); // => Other Otavio
//     };
// };


////////////////////////////////////////////////////////////////////////

// let name = 'Luiz';
// var name2 = 'Luiz';


// const flag = true;


// if (flag) {
//     let name = 'Otavio';
//     var name2 = 'Rogerio';  // name2 is redeclared with var, which has function scope

//     if(flag){
//         let name = 'Other';
//         var name2 = 'Ronaldo'; // name2 is redeclared with var, which has function scope
//     };
// };

// console.log(name, name2); // => Luiz Ronaldo


////////////////////////////////////////////////////////////////////////

// var lastName = 'Miranda';

// function sayHi() {
//     console.log('Hi, ', lastName, '!');
// }

// sayHi(); // => Hi, Miranda!


////////////////////////////////////////////////////////////////////////


// function sayHi() {
//     var lastName = 'Miranda';
//     console.log('Hi, ', lastName, '!');
// }

// // console.log(lastName); // => ReferenceError: lastName is not defined

// sayHi(); // => Hi, Miranda!

////////////////////////////////////////////////////////////////////////

// const flag = true;

// function sayHi() {
//     var lastName = 'Miranda';
//     if(flag){
//         let name = 'Luiz';
//         // console.log('Hi, ', lastName, '!'); // => Hi, Miranda!
//         console.log('Hi, ', name, '!'); // => Hi, Luiz!
//     }
//     // console.log('Hi, ', name, '!'); // => ReferenceError: name is not defined
// }


// sayHi(); // => Hi, Luiz!


////////////////////////////////////////////////////////////////////////

// const flag = true;

// function sayHi() {
//     var lastName = 'Otávio';
//     if(flag){
//         let name = 'Luiz';
//         var lastName = 'Miranda'; // This is valid because 'lastName' was
//                                   // declared with var, which has function scope
//     }
//     console.log('Hi, ', lastName, '!'); // => Hi, Miranda!
// }


// sayHi(); // => Hi, Miranda!

////////////////////////////////////////////////////////////////////////


// console.log(surname); // => ReferenceError: surname is not defined


////////////////////////////////////////////////////////////////////////

// console.log(surname); // => undefined
// var surname = 'Miranda'; // This is valid because 'surname' was declared
//                          // with var, which has function scope


console.log(surname); // => undefined
let surname = 'Miranda'; // This will throw an error because 'surname'
// was declared with let, which has block scope and is not hoisted like var.
// ReferenceError: Cannot access 'surname' before initialization
