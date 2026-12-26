// Primitive types in JavaScript:

// Primitives are the most basic data types in JavaScript. They include:
// string, number, boolean, undefined, null, and symbol.

const name = 'Luiz';       // => string
// const name = "Luiz";       // => string
// const name = `Luiz`;       // => string

const num1 = 10;            // => number
const num2 = 10.52;         // => number

let studentName;            // undefined => doesn't point to any value
                            // in memory.
console.log(studentName);   // => undefined

const surnameStudent = null;  // => nulo => doesn't point to any value
// let surnameStudent = null;

// const isApproved = true;  // => Booolean => true or false
const isApproved = false;    // => Boolean => true or false (logical value)

console.log(typeof name, name);                      // => string, Luiz
console.log(typeof num1, num1);                      // => number, 10
console.log(typeof num2, num2);                      // => number, 10.52
console.log(typeof surnameStudent, surnameStudent);  // => object, null
console.log(typeof isApproved, isApproved);          // => boolean, false
console.log(typeof studentName, studentName);        // => undefined, undefined

// const a = [1, 2]; // => object
// const b = a;
// console.log(a, b); // => [1, 2], [1, 2]

// b.push(3);
// console.log(a, b); // => [1, 2, 3], [1, 2, 3]

let a = 2;
const b = a;
console.log(a, b); // => 2, 2

a = 3;
console.log(a, b); // => 3, 2

/*

# In English:
Difference between null and undefined:

In JavaScript, null and undefined both represent the absence of a
value, but they are used in different situations:

- undefined usually means that a value has not been assigned. For
example, a variable declared without a value or a property that does
not exist:

  let name;
  console.log(name); // undefined

  console.log({}.age); // undefined

- null is a value assigned explicitly to mean "no value":

  let user = null;

One practical difference is how typeof treats them:

  typeof undefined; // "undefined"
  typeof null;      // "object" (a historical JavaScript behavior)

To check whether a value is specifically null, use value === null. To
distinguish undefined from null, use value === undefined.



# Em português:

Diferença entre null e undefined::

Em JavaScript, null e undefined representam a ausência de um valor, mas
são usados em situações diferentes:

- undefined geralmente significa que um valor ainda não foi definido.
Por exemplo, uma variável declarada sem valor ou uma propriedade que não
existe:

  let nome;
  console.log(nome); // undefined

  console.log({}.idade); // undefined

- null é um valor atribuído explicitamente para indicar "nenhum valor":

  let usuario = null;

Uma diferença prática está na forma como typeof trata esses valores:

  typeof undefined; // "undefined"
  typeof null;      // "object" (um comportamento histórico do JavaScript)

Para verificar se um valor é especificamente null, use valor === null.
Para distinguir undefined de null, use valor === undefined.

*/
