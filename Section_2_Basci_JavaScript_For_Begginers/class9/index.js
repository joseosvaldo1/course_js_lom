// Let Versus Var - First Difference:
// Var can be redeclared and updated, while let can only be updated but not redeclared.

// Var Example:
var name = 'Luiz';
console.log(name);   // => Luiz
var name = 'Otávio'; // Redeclaring the variable is allowed
console.log(name);   // => Otávio

// Let Example:
let name2 = 'Luiz';
console.log(name2);  // => Luiz
// let name2 = 'Otávio'; // Redeclaring the variable is not allowed
// console.log(name2);  // => SyntaxError: Identifier 'name2' has already been declared

let name3 = 'Luiz'; // Don´t do this, it will create a global variable
console.log(name3); // => Luiz
