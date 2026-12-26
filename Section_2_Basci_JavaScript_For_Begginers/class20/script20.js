/*
# Primitive Values and Reference Values in JavaScript:

* Primitive Values:
In JavaScript, a **primitive type** (or primitive data type) is data that
is not an object and has no methods or properties of its own. Primitives
are the most fundamental building blocks of data in JavaScript.

All primitives are **immutable**—meaning their values cannot be altered
once they are created. While a variable holding a primitive can be reassigned
to a new value, the original value itself cannot be changed.

---

### The 7 Primitive Types in JavaScript

JavaScript has seven primitive data types:

1. **`string`**
* Represents textual data, enclosed in single quotes (`''`), double quotes
(`""`), or backticks (` `).
* *Example:* `"Hello, World!"`, `'JavaScript'`


2. **`number`**
* Represents both integer and floating-point (decimal) numbers. It also
includes special numeric values like `Infinity`, `-Infinity`, and `NaN`
(Not-a-Number).
* *Example:* `42`, `3.14`, `-100`


3. **`bigint`**
* Used for representing integers with arbitrary precision, allowing you
to work with numbers larger than the maximum safe integer limit (`2^53 - 1`)
supported by the standard `number` type. Denoted by appending an `n` to
the end of an integer.
* *Example:* `900719925474099199n`


4. **`boolean`**
* Represents a logical entity with only two possible values: `true` or `false`.
* *Example:* `let isLoggedIn = true;`


5. **`undefined`**
* A variable that has been declared but has not yet been assigned a value
automatically holds the value `undefined`.
* *Example:* `let x;` (x is `undefined`)


6. **`null`**
* Represents the intentional absence of any object value. Unlike `undefined`,
it must be assigned explicitly.
* *Example:* `let user = null;`
* *Note:* Due to a long-standing historical bug in JavaScript, `typeof null`
returns `"object"`, but `null` is a primitive type.


7. **`symbol`**
* Introduced in ES6, a symbol is a unique and immutable primitive value often
used as object property keys to avoid naming collisions.
* *Example:* `const id = Symbol('id');`



---

### Key Characteristics of Primitives

* **Passed by Value:** When you assign a primitive variable to another
variable or pass it into a function, JavaScript copies the *actual value*.
Changing one does not affect the other.
```javascript
let a = 10;
let b = a; // b gets a copy of the value 10
b = 20;

console.log(a); // 10 (remains unchanged)

```


* **Primitive vs. Objects:** Unlike objects (which are mutable and passed
by reference), primitives do not have methods. However, JavaScript has
"wrapper objects" (like `String` or `Number`) that temporarily wrap primitives
behind the scenes when you call methods on them (such as `"hello".toUpperCase()`).


//////////////////////////////////////////////////////////////////////




In JavaScript, **reference types** (also commonly called **objects** or
**non-primitive types**) are data structures that store collections of
data or more complex entities than single primitive values. Instead of
storing the actual value directly inside a variable, the variable holds
a **reference** (a memory address/pointer) to where the data lives in
the heap.

Building on the previous explanation of primitives, reference types behave
quite differently when copied, compared, or modified.

---

### Common Reference Types in JavaScript

Everything that isn't one of the seven primitives (`string`, `number`,
`bigint`, `boolean`, `undefined`, `null`, `symbol`) is an object/reference
type. The most common ones include:

1. **Plain Objects (`Object`)**
* Key-value pairs used to represent structured data.
* *Example:* `const user = { name: "Ana", role: "Developer" };`


2. **Arrays (`Array`)**
* Ordered, index-based lists of values (which can themselves be primitives
or other reference types). Under the hood, arrays are specialized objects.
* *Example:* `const scores = [85, 92, 78];`


3. **Functions (`Function`)**
* Reusable blocks of code that are also first-class objects in JavaScript—meaning
they can have properties and be passed around like values.
* *Example:* `function greet(name) { return `Hi, ${name}`; }`


4. **Built-in & Custom Instances (`Date`, `Map`, `Set`, `RegExp`, Class instances)**
* Specialized objects created via constructors or literals for dates,
collections, regular expressions, or custom classes.
* *Example:* `const today = new Date();`



---

### Key Characteristics of Reference Types

* **Mutable:** Unlike primitives, reference types can be changed in place
after creation. Adding, modifying, or deleting properties on an object or
elements in an array mutates the underlying object in memory—even if the
variable was declared with `const` (because `const` prevents reassigning
the *reference*, not mutating the *object itself*).

const person = { name: "Lucas" };
person.name = "Mariana"; // Allowed! Mutates the object in memory



* **Copied by Reference (Shared Reference):** Assigning a reference variable
to another variable copies the *memory address*, not a deep clone of the data.
Both variables point to the exact same object, so mutating through one is visible
through the other.


const original = { count: 1 };
const alias = original; // Both point to the same object in memory

alias.count = 5;
console.log(original.count); // 5




* **Compared by Reference (`===`):** Two distinct object literals with
identical contents are not considered equal because they occupy different
places in memory.

console.log({ x: 1 } === { x: 1 }); // false (two separate objects)

const a = { x: 1 };
const b = a;
console.log(a === b); // true (same reference)





---

### Primitive vs. Reference Types at a Glance

| Feature | Primitive Types | Reference Types |
| --- | --- | --- |
| **Mutability** | Immutable | Mutable |
| **What variable holds** | The value itself | A reference (address) to the object |
| **Assignment / Passing** | Copies value | Copies reference |
| **Equality (`===`)** | Compares value (and type) | Compares whether they
reference the same object |
| **`typeof` behavior** | `"string"`, `"number"`, `"boolean"`, `"undefined"`,
`"symbol"`, `"bigint"`, and `"object"` (for `null`) | `"object"` (for plain
objects, arrays, `null` quirk, etc.) or `"function"` (for functions) |

---

### Practical Tip: Avoiding Unintended Mutations

Because reference types share references when assigned or passed into functions,
mutating them unexpectedly is a common source of bugs. To make a copy without
affecting the original:

* **Shallow copy** (copies top-level properties/elements, while nested objects
still share references):

const copyObj = { ...original };
const copyArr = [...scores];


* **Deep copy** (clones nested structures as well):

const deepCopy = structuredClone(nestedObj);




////////////////////////////////////////////////////////////////////////

*/

////////////////////////////////////////////////////////////////////////

// const name = 'Luiz';
// name[0] = 'R';              // => String are immutable
// console.log(name[0], name)  // =. L Luiz

////////////////////////////////////////////////////////////////////////


// Primitivos (imutáveis) - string, number, boolean, undefined,
// null (bigint, symbol) - Valores copiados

// Referência (mutável) - array, object, function - Passados por
// referência

// Primitive type:
// let a = 'A';
// let b= a;  // => Copy
// console.log(a, b);     // => A A

// a = 'Other';
// console.log(a, b);     // => Other A

// Reference type:
// let a = [1, 2, 3];
// let b = a;
// // let b = [...a];

// let c = b;
// console.log("a = ", a, ";" ,"b = " , b);

// a.push(4);
// console.log("a = ", a, ";" ,"b = " , b);

// b.pop();
// console.log("a = ", a, ";" ,"b = " , b);

// // a.push('Luiz');
// // console.log("c = ", c)
// // console.log("c = ", c);


const a = {
    name: 'Luiz',
    surname: 'Otávio'
};

// const b = a;

// a.name = 'João'
// console.log("a = ", a, "; ", "b = ", b)  // => a =  { name: 'João', surname:
// 'Otávio' } ;  b =  { name: 'João', surname: 'Otávio' }

const b = {...a};
a.name = 'João';
console.log("a = ", a, "; ", "b = ", b)  // => a =  { name: 'João', surname:
// 'Otávio' } ;  b =  { name: 'Luiz', surname: 'Otávio' }



