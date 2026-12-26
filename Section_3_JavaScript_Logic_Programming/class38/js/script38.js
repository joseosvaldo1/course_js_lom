/**
 * FOR...OF LOOP IN JAVASCRIPT
 *
 * The for...of loop is a control flow structure introduced in ECMAScript
 * 2015 (ES6) that allows iteration over the values provided by iterable
 * objects, such as arrays, strings, sets, maps, and typed arrays.
 *
 * Unlike the classic for loop, the for...of loop does not require explicit
 * initialization, condition, or update expressions.
 *
 * Unlike the for...in loop, which iterates over enumerable property keys,
 * the for...of loop iterates directly over the values provided by an
 * iterable object.
 *
 * 1. Basic syntax:
 *
 * for (const value of iterable) {
 *     // Code to be executed
 * }
 *
 * - value: a variable that receives the next value provided by the iterable
 *   object during each iteration.
 *
 * - iterable: an object that implements the iterable protocol, allowing
 *   its values to be accessed sequentially.
 *
 * 2. Iterating over arrays:
 *
 * One of the most common uses of the for...of loop is to iterate directly
 * over the values of an array without explicitly accessing its indexes.
 *
 * const fruits = ['Apple', 'Banana', 'Orange'];
 *
 * for (const fruit of fruits) {
 *     console.log(fruit);
 * }
 *
 * Output:
 *
 * Apple
 * Banana
 * Orange
 *
 * In this example, the variable fruit receives the value of each array
 * element during the corresponding iteration.
 *
 * 3. Iterating over strings:
 *
 * Strings are iterable in JavaScript. Therefore, the for...of loop can
 * be used to iterate over their Unicode code points.
 *
 * const text = 'JavaScript';
 *
 * for (const character of text) {
 *     console.log(character);
 * }
 *
 * Output:
 *
 * J
 * a
 * v
 * a
 * S
 * c
 * r
 * i
 * p
 * t
 *
 * Unlike iteration using string indexes, for...of correctly handles
 * Unicode code points represented by surrogate pairs.
 *
 * const text = 'A😀B';
 *
 * for (const character of text) {
 *     console.log(character);
 * }
 *
 * Output:
 *
 * A
 * 😀
 * B
 *
 * However, some visually perceived characters, such as combined emojis,
 * may consist of multiple Unicode code points.
 *
 * 4. Iterating over sets:
 *
 * A Set is a collection of unique values introduced in ECMAScript 2015
 * (ES6). Since sets are iterable, they can be traversed using for...of.
 *
 * const numbers = new Set([10, 20, 30, 20, 10]);
 *
 * for (const number of numbers) {
 *     console.log(number);
 * }
 *
 * Output:
 *
 * 10
 * 20
 * 30
 *
 * Duplicate values are automatically eliminated by the Set, and its
 * values are visited in insertion order.
 *
 * 5. Iterating over maps:
 *
 * A Map is a collection of key-value pairs that allows keys of different
 * data types, including objects, numbers, strings, and functions.
 *
 * When a Map is traversed using for...of, each iteration provides an
 * array containing a key and its corresponding value.
 *
 * const person = new Map([
 *     ['name', 'John'],
 *     ['surname', 'Smith'],
 *     ['age', 30]
 * ]);
 *
 * for (const entry of person) {
 *     console.log(entry);
 * }
 *
 * Output:
 *
 * ['name', 'John']
 * ['surname', 'Smith']
 * ['age', 30]
 *
 * 6. Using destructuring assignment with maps:
 *
 * Since each iteration over a Map provides an array containing a key
 * and a value, array destructuring can be used to extract both elements
 * into individual variables.
 *
 * const person = new Map([
 *     ['name', 'John'],
 *     ['surname', 'Smith'],
 *     ['age', 30]
 * ]);
 *
 * for (const [key, value] of person) {
 *     console.log(`${key}: ${value}`);
 * }
 *
 * Output:
 *
 * name: John
 * surname: Smith
 * age: 30
 *
 * This approach combines the for...of loop with array destructuring,
 * making the code more concise and readable.
 *
 * 7. Using Map.keys(), Map.values(), and Map.entries():
 *
 * The Map object provides methods that allow specific parts of its
 * key-value pairs to be traversed.
 *
 * const person = new Map([
 *     ['name', 'John'],
 *     ['age', 30]
 * ]);
 *
 * Iterating over keys:
 *
 * for (const key of person.keys()) {
 *     console.log(key);
 * }
 *
 * Output:
 *
 * name
 * age
 *
 * Iterating over values:
 *
 * for (const value of person.values()) {
 *     console.log(value);
 * }
 *
 * Output:
 *
 * John
 * 30
 *
 * Iterating over keys and values:
 *
 * for (const [key, value] of person.entries()) {
 *     console.log(`${key}: ${value}`);
 * }
 *
 * Output:
 *
 * name: John
 * age: 30
 *
 * The entries() method provides the default iteration behavior of a Map.
 *
 * 8. Iterating over ordinary objects:
 *
 * Ordinary objects are not iterable by default because they do not
 * implement the iterable protocol.
 *
 * const person = {
 *     name: 'John',
 *     age: 30
 * };
 *
 * for (const value of person) {
 *     console.log(value);
 * }
 *
 * Result:
 *
 * TypeError: person is not iterable
 *
 * To iterate over ordinary objects using for...of, methods such as
 * Object.keys(), Object.values(), and Object.entries() can be used.
 *
 * These methods return arrays, which are iterable objects.
 *
 * 9. Using Object.keys():
 *
 * The Object.keys() method returns an array containing the names of the
 * object's own enumerable string-keyed properties.
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * for (const key of Object.keys(person)) {
 *     console.log(key);
 * }
 *
 * Output:
 *
 * name
 * surname
 * age
 *
 * Unlike for...in, this approach does not include inherited properties.
 *
 * 10. Using Object.values():
 *
 * The Object.values() method returns an array containing the values of
 * the object's own enumerable string-keyed properties.
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * for (const value of Object.values(person)) {
 *     console.log(value);
 * }
 *
 * Output:
 *
 * John
 * Smith
 * 30
 *
 * This approach is particularly useful when only the property values
 * are required.
 *
 * 11. Using Object.entries():
 *
 * The Object.entries() method returns an array containing key-value
 * pairs corresponding to the object's own enumerable string-keyed
 * properties.
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * for (const [key, value] of Object.entries(person)) {
 *     console.log(`${key}: ${value}`);
 * }
 *
 * Output:
 *
 * name: John
 * surname: Smith
 * age: 30
 *
 * This approach is useful when both property names and their corresponding
 * values are required during iteration.
 *
 * 12. Accessing array indexes with entries():
 *
 * The for...of loop does not directly provide array indexes. However,
 * the Array.prototype.entries() method can be used to obtain both the
 * index and the value of each array element.
 *
 * const fruits = ['Apple', 'Banana', 'Orange'];
 *
 * for (const [index, value] of fruits.entries()) {
 *     console.log(`${index}: ${value}`);
 * }
 *
 * Output:
 *
 * 0: Apple
 * 1: Banana
 * 2: Orange
 *
 * Unlike the indexes provided by for...in, the indexes obtained through
 * the array entries() method are numbers rather than strings.
 *
 * 13. Using the break statement:
 *
 * The break statement immediately terminates the loop, even when the
 * iterable object still contains values that have not been visited.
 *
 * const numbers = [10, 20, 30, 40, 50];
 *
 * for (const number of numbers) {
 *     if (number === 30) {
 *         break;
 *     }
 *
 *     console.log(number);
 * }
 *
 * Output:
 *
 * 10
 * 20
 *
 * When the variable number becomes equal to 30, the loop is terminated.
 *
 * 14. Using the continue statement:
 *
 * The continue statement skips the remaining instructions of the current
 * iteration and proceeds to the next value provided by the iterable.
 *
 * const numbers = [10, 20, 30, 40, 50];
 *
 * for (const number of numbers) {
 *     if (number === 30) {
 *         continue;
 *     }
 *
 *     console.log(number);
 * }
 *
 * Output:
 *
 * 10
 * 20
 * 40
 * 50
 *
 * Unlike break, the continue statement does not terminate the entire loop.
 *
 * 15. Nested for...of loops:
 *
 * A for...of loop can be placed inside another for...of loop. This
 * structure is particularly useful when processing multidimensional
 * arrays, matrices, and nested iterable objects.
 *
 * const matrix = [
 *     [1, 2, 3],
 *     [4, 5, 6],
 *     [7, 8, 9]
 * ];
 *
 * for (const row of matrix) {
 *     for (const value of row) {
 *         console.log(value);
 *     }
 * }
 *
 * Output:
 *
 * 1
 * 2
 * 3
 * 4
 * 5
 * 6
 * 7
 * 8
 * 9
 *
 * The outer loop traverses the rows of the matrix, while the inner loop
 * traverses the individual elements of each row.
 *
 * 16. Iterating over arrays of objects:
 *
 * The for...of loop is particularly useful when working with arrays
 * containing objects.
 *
 * const people = [
 *     { name: 'John', age: 30 },
 *     { name: 'Mary', age: 25 },
 *     { name: 'Peter', age: 40 }
 * ];
 *
 * for (const person of people) {
 *     console.log(`${person.name}: ${person.age}`);
 * }
 *
 * Output:
 *
 * John: 30
 * Mary: 25
 * Peter: 40
 *
 * Object destructuring can also be used directly in the loop declaration.
 *
 * for (const { name, age } of people) {
 *     console.log(`${name}: ${age}`);
 * }
 *
 * This approach eliminates the need to access each property explicitly
 * through the object variable.
 *
 * 17. Modifying primitive values during iteration:
 *
 * When iterating over an array containing primitive values, reassigning
 * the iteration variable does not modify the original array elements.
 *
 * const numbers = [10, 20, 30];
 *
 * for (let number of numbers) {
 *     number *= 2;
 * }
 *
 * console.log(numbers);
 *
 * Output:
 *
 * [10, 20, 30]
 *
 * To modify the original array, its indexes can be accessed using the
 * entries() method.
 *
 * for (const [index, value] of numbers.entries()) {
 *     numbers[index] = value * 2;
 * }
 *
 * console.log(numbers);
 *
 * Output:
 *
 * [20, 40, 60]
 *
 * 18. Modifying objects during iteration:
 *
 * When the iterable contains objects, the iteration variable receives
 * a reference to the corresponding object.
 *
 * Therefore, modifying the properties of that object also affects the
 * object stored in the original array.
 *
 * const people = [
 *     { name: 'John', age: 30 },
 *     { name: 'Mary', age: 25 }
 * ];
 *
 * for (const person of people) {
 *     person.age += 1;
 * }
 *
 * console.log(people);
 *
 * Output:
 *
 * [
 *     { name: 'John', age: 31 },
 *     { name: 'Mary', age: 26 }
 * ]
 *
 * Although the variable person is declared using const, its object's
 * properties can still be modified.
 *
 * The const keyword prevents reassignment of the variable itself,
 * but it does not make the referenced object immutable.
 *
 * 19. Variable scope: const, let, and var:
 *
 * The iteration variable can be declared using const, let, or var.
 *
 * for (const value of [10, 20, 30]) {
 *     console.log(value);
 * }
 *
 * The const keyword is generally recommended when the iteration variable
 * does not need to be reassigned inside the loop body.
 *
 * Although const prevents reassignment, a new binding is created for
 * each iteration.
 *
 * The let keyword should be used when the iteration variable needs to
 * be reassigned inside the loop body.
 *
 * Both const and let provide block scope, whereas var does not provide
 * block scope and may expose the variable outside the loop.
 *
 * 20. The iterable protocol:
 *
 * The for...of loop works with objects that implement the iterable
 * protocol.
 *
 * An object implements this protocol when it provides a method associated
 * with the special symbol Symbol.iterator.
 *
 * This method must return an iterator object containing a next() method.
 *
 * Each call to next() returns an object containing the following properties:
 *
 * - value: the value provided by the current iteration.
 *
 * - done: a boolean indicating whether the iteration has finished.
 *
 * Example:
 *
 * const numbers = [10, 20, 30];
 * const iterator = numbers[Symbol.iterator]();
 *
 * console.log(iterator.next());
 * console.log(iterator.next());
 * console.log(iterator.next());
 * console.log(iterator.next());
 *
 * Output:
 *
 * { value: 10, done: false }
 * { value: 20, done: false }
 * { value: 30, done: false }
 * { value: undefined, done: true }
 *
 * The for...of loop automatically manages this iteration process until
 * the iterator indicates that there are no more values to provide.
 *
 * 21. Creating custom iterable objects:
 *
 * Ordinary objects can become iterable by implementing the Symbol.iterator
 * method.
 *
 * const range = {
 *     start: 1,
 *     end: 5,
 *
 *     *[Symbol.iterator]() {
 *         for (let i = this.start; i <= this.end; i++) {
 *             yield i;
 *         }
 *     }
 * };
 *
 * for (const number of range) {
 *     console.log(number);
 * }
 *
 * Output:
 *
 * 1
 * 2
 * 3
 * 4
 * 5
 *
 * In this example, a generator method is used to implement the iterable
 * protocol and provide values sequentially through the yield keyword.
 *
 * 22. Iterating over generator functions:
 *
 * Generator functions were introduced in ECMAScript 2015 (ES6) and can
 * produce values sequentially using the yield keyword.
 *
 * The objects returned by generator functions implement both the iterator
 * and iterable protocols.
 *
 * function* generateNumbers() {
 *     yield 10;
 *     yield 20;
 *     yield 30;
 * }
 *
 * for (const number of generateNumbers()) {
 *     console.log(number);
 * }
 *
 * Output:
 *
 * 10
 * 20
 * 30
 *
 * Generators are particularly useful when values need to be produced
 * on demand instead of being stored entirely in memory.
 *
 * 23. Iterating over DOM collections:
 *
 * In web development, the for...of loop can be used to iterate over
 * iterable DOM collections, such as NodeList objects returned by
 * document.querySelectorAll().
 *
 * const paragraphs = document.querySelectorAll('p');
 *
 * for (const paragraph of paragraphs) {
 *     paragraph.style.color = 'blue';
 * }
 *
 * In this example, all selected paragraph elements have their text color
 * changed to blue.
 *
 * 24. Iterating over typed arrays:
 *
 * Typed arrays are array-like objects designed to store binary data
 * using specific numeric data types.
 *
 * Since typed arrays implement the iterable protocol, they can also
 * be traversed using for...of.
 *
 * const numbers = new Int32Array([10, 20, 30]);
 *
 * for (const number of numbers) {
 *     console.log(number);
 * }
 *
 * Output:
 *
 * 10
 * 20
 * 30
 *
 * Typed arrays are commonly used in applications involving binary data,
 * scientific computing, graphics, and multimedia processing.
 *
 * 25. Iterating over sparse arrays:
 *
 * A sparse array is an array containing empty positions, also known
 * as holes.
 *
 * const numbers = [10, , 30];
 *
 * for (const number of numbers) {
 *     console.log(number);
 * }
 *
 * Output:
 *
 * 10
 * undefined
 * 30
 *
 * In an ordinary sparse array without inherited indexed properties,
 * for...of visits empty positions and provides undefined for them.
 *
 * In contrast, for...in and forEach() generally skip empty positions
 * when no corresponding inherited properties exist.
 *
 * 26. Asynchronous iteration with for await...of:
 *
 * The for await...of loop was introduced in ECMAScript 2018 (ES9) and
 * allows iteration over asynchronous iterables and synchronous iterables.
 *
 * It must be used inside an asynchronous function or another context
 * that supports await, such as the top level of an ECMAScript module.
 *
 * async function* generateNumbers() {
 *     yield 10;
 *     yield 20;
 *     yield 30;
 * }
 *
 * async function main() {
 *     for await (const number of generateNumbers()) {
 *         console.log(number);
 *     }
 * }
 *
 * main();
 *
 * Output:
 *
 * 10
 * 20
 * 30
 *
 * This structure is particularly useful when processing asynchronous
 * data streams, network responses, and asynchronously generated values.
 *
 * 27. Differences between for...of and for...in:
 *
 * The for...of loop iterates over the values provided by iterable
 * objects, whereas the for...in loop iterates over enumerable string
 * property keys, including inherited enumerable properties.
 *
 * const numbers = [10, 20, 30];
 *
 * Example using for...of:
 *
 * for (const value of numbers) {
 *     console.log(value);
 * }
 *
 * Output:
 *
 * 10
 * 20
 * 30
 *
 * Example using for...in:
 *
 * for (const key in numbers) {
 *     console.log(key);
 * }
 *
 * Output:
 *
 * 0
 * 1
 * 2
 *
 * The for...of loop is generally more appropriate for traversing array
 * values, whereas for...in is designed to traverse enumerable object
 * property keys.
 *
 * 28. Differences between for...of and the classic for loop:
 *
 * The classic for loop provides explicit control over initialization,
 * condition, update, and element indexes.
 *
 * const numbers = [10, 20, 30];
 *
 * Example using the classic for loop:
 *
 * for (let i = 0; i < numbers.length; i++) {
 *     console.log(numbers[i]);
 * }
 *
 * Example using for...of:
 *
 * for (const number of numbers) {
 *     console.log(number);
 * }
 *
 * Both examples produce the same output.
 *
 * However, for...of provides a more concise syntax when only the values
 * are required, while the classic for loop provides greater control
 * over indexes, increments, and iteration direction.
 *
 * 29. Differences between for...of and forEach():
 *
 * The forEach() method executes a callback function for each existing
 * element of an array.
 *
 * const numbers = [10, 20, 30];
 *
 * Example using forEach():
 *
 * numbers.forEach((number) => {
 *     console.log(number);
 * });
 *
 * Example using for...of:
 *
 * for (const number of numbers) {
 *     console.log(number);
 * }
 *
 * Both examples produce the same output.
 *
 * However, there are some important differences:
 *
 * - for...of supports the break and continue statements.
 *
 * - forEach() does not directly support break or continue.
 *
 * - for...of can traverse different types of iterable objects.
 *
 * - forEach() is a method provided by certain collections, such as
 *   arrays, sets, and maps, with collection-specific callback arguments.
 *
 * - for...of can be combined with await inside an asynchronous function
 *   to execute asynchronous operations sequentially.
 *
 * - forEach() does not automatically wait for promises returned by
 *   asynchronous callback functions.
 *
 * 30. Common mistakes:
 *
 * - Attempting to iterate directly over an ordinary non-iterable object.
 *
 * - Confusing the behavior of for...of with the behavior of for...in.
 *
 * - Assuming that for...of directly provides array indexes.
 *
 * - Assuming that reassigning the iteration variable modifies primitive
 *   values stored in the original array.
 *
 * - Attempting to reassign an iteration variable declared using const.
 *
 * - Assuming that const makes referenced objects immutable.
 *
 * - Adding or removing collection elements during iteration without
 *   considering how the corresponding iterator behaves.
 *
 * - Using for...of directly with an object that only implements the
 *   asynchronous iterable protocol.
 *
 * 31. When to use for...of:
 *
 * The for...of loop is particularly useful in the following situations:
 *
 * - Iterating directly over array values.
 *
 * - Iterating over strings and Unicode code points.
 *
 * - Processing sets and maps.
 *
 * - Working with generator functions and custom iterable objects.
 *
 * - Traversing multidimensional arrays and matrices.
 *
 * - Processing arrays containing objects.
 *
 * - Combining iteration with destructuring assignment.
 *
 * - Traversing iterable DOM collections.
 *
 * - Executing sequential asynchronous operations using await.
 *
 * - Controlling iterations using the break and continue statements.
 *
 * In summary, the for...of loop is a modern and flexible control flow
 * structure designed to iterate over the values provided by objects
 * that implement the iterable protocol.
 *
 * Unlike the classic for loop, it does not require explicit initialization,
 * condition, or update expressions.
 *
 * Unlike for...in, it provides values rather than enumerable property keys.
 *
 * It supports arrays, strings, sets, maps, typed arrays, generators,
 * custom iterable objects, and other objects that implement the
 * iterable protocol.
 *
 * The for...of loop is generally recommended when the main objective
 * is to access the values of an iterable object in a concise, readable,
 * and flexible manner.
 *
 * ////////////////////////////////////////////////////////////////////
 *
 * LAÇO DE REPETIÇÃO FOR...OF NO JAVASCRIPT
 *
 * O laço for...of é uma estrutura de controle de fluxo introduzida no
 * ECMAScript 2015 (ES6) que permite percorrer os valores fornecidos por
 * objetos iteráveis, como arrays, strings, sets, maps e arrays tipados.
 *
 * Diferentemente do laço for clássico, o laço for...of não exige expressões
 * explícitas de inicialização, condição ou atualização.
 *
 * Diferentemente do laço for...in, que percorre as chaves das propriedades
 * enumeráveis, o laço for...of percorre diretamente os valores fornecidos
 * por um objeto iterável.
 *
 * 1. Sintaxe básica:
 *
 * for (const valor of iteravel) {
 *     // Código a ser executado
 * }
 *
 * - valor: variável que recebe o próximo valor fornecido pelo objeto
 *   iterável durante cada iteração.
 *
 * - iteravel: objeto que implementa o protocolo iterável, permitindo
 *   que seus valores sejam acessados sequencialmente.
 *
 * 2. Percorrendo arrays:
 *
 * Uma das utilizações mais comuns do laço for...of é percorrer diretamente
 * os valores de um array sem acessar explicitamente seus índices.
 *
 * const frutas = ['Maçã', 'Banana', 'Laranja'];
 *
 * for (const fruta of frutas) {
 *     console.log(fruta);
 * }
 *
 * Saída:
 *
 * Maçã
 * Banana
 * Laranja
 *
 * Nesse exemplo, a variável fruta recebe o valor de cada elemento do
 * array durante a iteração correspondente.
 *
 * 3. Percorrendo strings:
 *
 * As strings são iteráveis em JavaScript. Portanto, o laço for...of
 * pode ser utilizado para percorrer seus pontos de código Unicode.
 *
 * const texto = 'JavaScript';
 *
 * for (const caractere of texto) {
 *     console.log(caractere);
 * }
 *
 * Saída:
 *
 * J
 * a
 * v
 * a
 * S
 * c
 * r
 * i
 * p
 * t
 *
 * Diferentemente da iteração utilizando índices de strings, o for...of
 * trata corretamente os pontos de código Unicode representados por
 * pares substitutos (surrogate pairs).
 *
 * const texto = 'A😀B';
 *
 * for (const caractere of texto) {
 *     console.log(caractere);
 * }
 *
 * Saída:
 *
 * A
 * 😀
 * B
 *
 * Entretanto, alguns caracteres percebidos visualmente, como emojis
 * combinados, podem ser compostos por múltiplos pontos de código Unicode.
 *
 * 4. Percorrendo sets:
 *
 * Um Set é uma coleção de valores únicos introduzida no ECMAScript 2015
 * (ES6). Como os sets são iteráveis, eles podem ser percorridos utilizando
 * o laço for...of.
 *
 * const numeros = new Set([10, 20, 30, 20, 10]);
 *
 * for (const numero of numeros) {
 *     console.log(numero);
 * }
 *
 * Saída:
 *
 * 10
 * 20
 * 30
 *
 * Os valores duplicados são automaticamente eliminados pelo Set, e seus
 * valores são percorridos na ordem de inserção.
 *
 * 5. Percorrendo maps:
 *
 * Um Map é uma coleção de pares chave-valor que permite utilizar chaves
 * de diferentes tipos de dados, incluindo objetos, números, strings
 * e funções.
 *
 * Quando um Map é percorrido utilizando for...of, cada iteração fornece
 * um array contendo uma chave e seu valor correspondente.
 *
 * const pessoa = new Map([
 *     ['nome', 'João'],
 *     ['sobrenome', 'Silva'],
 *     ['idade', 30]
 * ]);
 *
 * for (const entrada of pessoa) {
 *     console.log(entrada);
 * }
 *
 * Saída:
 *
 * ['nome', 'João']
 * ['sobrenome', 'Silva']
 * ['idade', 30]
 *
 * 6. Utilizando atribuição via desestruturação com maps:
 *
 * Como cada iteração sobre um Map fornece um array contendo uma chave
 * e um valor, a desestruturação de arrays pode ser utilizada para extrair
 * ambos os elementos em variáveis individuais.
 *
 * const pessoa = new Map([
 *     ['nome', 'João'],
 *     ['sobrenome', 'Silva'],
 *     ['idade', 30]
 * ]);
 *
 * for (const [chave, valor] of pessoa) {
 *     console.log(`${chave}: ${valor}`);
 * }
 *
 * Saída:
 *
 * nome: João
 * sobrenome: Silva
 * idade: 30
 *
 * Essa abordagem combina o laço for...of com a desestruturação de arrays,
 * tornando o código mais conciso e legível.
 *
 * 7. Utilizando Map.keys(), Map.values() e Map.entries():
 *
 * O objeto Map disponibiliza métodos que permitem percorrer partes
 * específicas de seus pares chave-valor.
 *
 * const pessoa = new Map([
 *     ['nome', 'João'],
 *     ['idade', 30]
 * ]);
 *
 * Percorrendo as chaves:
 *
 * for (const chave of pessoa.keys()) {
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * nome
 * idade
 *
 * Percorrendo os valores:
 *
 * for (const valor of pessoa.values()) {
 *     console.log(valor);
 * }
 *
 * Saída:
 *
 * João
 * 30
 *
 * Percorrendo as chaves e os valores:
 *
 * for (const [chave, valor] of pessoa.entries()) {
 *     console.log(`${chave}: ${valor}`);
 * }
 *
 * Saída:
 *
 * nome: João
 * idade: 30
 *
 * O método entries() fornece o comportamento padrão de iteração de um Map.
 *
 * 8. Percorrendo objetos comuns:
 *
 * Objetos comuns não são iteráveis por padrão porque não implementam
 * o protocolo iterável.
 *
 * const pessoa = {
 *     nome: 'João',
 *     idade: 30
 * };
 *
 * for (const valor of pessoa) {
 *     console.log(valor);
 * }
 *
 * Resultado:
 *
 * TypeError: pessoa is not iterable
 *
 * Para percorrer objetos comuns utilizando for...of, podem ser utilizados
 * métodos como Object.keys(), Object.values() e Object.entries().
 *
 * Esses métodos retornam arrays, que são objetos iteráveis.
 *
 * 9. Utilizando Object.keys():
 *
 * O método Object.keys() retorna um array contendo os nomes das propriedades
 * próprias enumeráveis do objeto cujas chaves são do tipo string.
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * for (const chave of Object.keys(pessoa)) {
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * nome
 * sobrenome
 * idade
 *
 * Diferentemente do for...in, essa abordagem não inclui propriedades
 * herdadas.
 *
 * 10. Utilizando Object.values():
 *
 * O método Object.values() retorna um array contendo os valores das
 * propriedades próprias enumeráveis do objeto cujas chaves são do
 * tipo string.
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * for (const valor of Object.values(pessoa)) {
 *     console.log(valor);
 * }
 *
 * Saída:
 *
 * João
 * Silva
 * 30
 *
 * Essa abordagem é particularmente útil quando apenas os valores das
 * propriedades são necessários.
 *
 * 11. Utilizando Object.entries():
 *
 * O método Object.entries() retorna um array contendo pares chave-valor
 * correspondentes às propriedades próprias enumeráveis do objeto cujas
 * chaves são do tipo string.
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * for (const [chave, valor] of Object.entries(pessoa)) {
 *     console.log(`${chave}: ${valor}`);
 * }
 *
 * Saída:
 *
 * nome: João
 * sobrenome: Silva
 * idade: 30
 *
 * Essa abordagem é útil quando tanto os nomes das propriedades quanto
 * seus valores correspondentes são necessários durante a iteração.
 *
 * 12. Acessando índices de arrays com entries():
 *
 * O laço for...of não fornece diretamente os índices de um array.
 * Entretanto, o método Array.prototype.entries() pode ser utilizado
 * para obter tanto o índice quanto o valor de cada elemento do array.
 *
 * const frutas = ['Maçã', 'Banana', 'Laranja'];
 *
 * for (const [indice, valor] of frutas.entries()) {
 *     console.log(`${indice}: ${valor}`);
 * }
 *
 * Saída:
 *
 * 0: Maçã
 * 1: Banana
 * 2: Laranja
 *
 * Diferentemente dos índices fornecidos pelo for...in, os índices obtidos
 * por meio do método entries() de um array são números, e não strings.
 *
 * 13. Utilizando a instrução break:
 *
 * A instrução break encerra imediatamente o laço, mesmo quando o objeto
 * iterável ainda contém valores que não foram percorridos.
 *
 * const numeros = [10, 20, 30, 40, 50];
 *
 * for (const numero of numeros) {
 *     if (numero === 30) {
 *         break;
 *     }
 *
 *     console.log(numero);
 * }
 *
 * Saída:
 *
 * 10
 * 20
 *
 * Quando a variável numero se torna igual a 30, o laço é encerrado.
 *
 * 14. Utilizando a instrução continue:
 *
 * A instrução continue ignora as instruções restantes da iteração atual
 * e prossegue para o próximo valor fornecido pelo objeto iterável.
 *
 * const numeros = [10, 20, 30, 40, 50];
 *
 * for (const numero of numeros) {
 *     if (numero === 30) {
 *         continue;
 *     }
 *
 *     console.log(numero);
 * }
 *
 * Saída:
 *
 * 10
 * 20
 * 40
 * 50
 *
 * Diferentemente de break, a instrução continue não encerra todo o laço.
 *
 * 15. Laços for...of aninhados:
 *
 * Um laço for...of pode ser colocado dentro de outro laço for...of.
 * Essa estrutura é particularmente útil no processamento de arrays
 * multidimensionais, matrizes e objetos iteráveis aninhados.
 *
 * const matriz = [
 *     [1, 2, 3],
 *     [4, 5, 6],
 *     [7, 8, 9]
 * ];
 *
 * for (const linha of matriz) {
 *     for (const valor of linha) {
 *         console.log(valor);
 *     }
 * }
 *
 * Saída:
 *
 * 1
 * 2
 * 3
 * 4
 * 5
 * 6
 * 7
 * 8
 * 9
 *
 * O laço externo percorre as linhas da matriz, enquanto o laço interno
 * percorre os elementos individuais de cada linha.
 *
 * 16. Percorrendo arrays de objetos:
 *
 * O laço for...of é particularmente útil quando se trabalha com arrays
 * que contêm objetos.
 *
 * const pessoas = [
 *     { nome: 'João', idade: 30 },
 *     { nome: 'Maria', idade: 25 },
 *     { nome: 'Pedro', idade: 40 }
 * ];
 *
 * for (const pessoa of pessoas) {
 *     console.log(`${pessoa.nome}: ${pessoa.idade}`);
 * }
 *
 * Saída:
 *
 * João: 30
 * Maria: 25
 * Pedro: 40
 *
 * A desestruturação de objetos também pode ser utilizada diretamente
 * na declaração do laço.
 *
 * for (const { nome, idade } of pessoas) {
 *     console.log(`${nome}: ${idade}`);
 * }
 *
 * Essa abordagem elimina a necessidade de acessar explicitamente cada
 * propriedade por meio da variável que referencia o objeto.
 *
 * 17. Modificando valores primitivos durante a iteração:
 *
 * Ao percorrer um array contendo valores primitivos, a reatribuição da
 * variável de iteração não modifica os elementos do array original.
 *
 * const numeros = [10, 20, 30];
 *
 * for (let numero of numeros) {
 *     numero *= 2;
 * }
 *
 * console.log(numeros);
 *
 * Saída:
 *
 * [10, 20, 30]
 *
 * Para modificar o array original, seus índices podem ser acessados
 * utilizando o método entries().
 *
 * for (const [indice, valor] of numeros.entries()) {
 *     numeros[indice] = valor * 2;
 * }
 *
 * console.log(numeros);
 *
 * Saída:
 *
 * [20, 40, 60]
 *
 * 18. Modificando objetos durante a iteração:
 *
 * Quando o objeto iterável contém objetos, a variável de iteração
 * recebe uma referência ao objeto correspondente.
 *
 * Portanto, modificar as propriedades desse objeto também afeta o
 * objeto armazenado no array original.
 *
 * const pessoas = [
 *     { nome: 'João', idade: 30 },
 *     { nome: 'Maria', idade: 25 }
 * ];
 *
 * for (const pessoa of pessoas) {
 *     pessoa.idade += 1;
 * }
 *
 * console.log(pessoas);
 *
 * Saída:
 *
 * [
 *     { nome: 'João', idade: 31 },
 *     { nome: 'Maria', idade: 26 }
 * ]
 *
 * Embora a variável pessoa seja declarada utilizando const, as propriedades
 * do objeto que ela referencia ainda podem ser modificadas.
 *
 * A palavra-chave const impede a reatribuição da própria variável, mas
 * não torna o objeto referenciado imutável.
 *
 * 19. Escopo de variáveis: const, let e var:
 *
 * A variável de iteração pode ser declarada utilizando const, let ou var.
 *
 * for (const valor of [10, 20, 30]) {
 *     console.log(valor);
 * }
 *
 * A palavra-chave const geralmente é recomendada quando a variável de
 * iteração não precisa ser reatribuída dentro do corpo do laço.
 *
 * Embora const impeça a reatribuição, um novo vínculo (binding) é criado
 * para cada iteração.
 *
 * A palavra-chave let deve ser utilizada quando a variável de iteração
 * precisa ser reatribuída dentro do corpo do laço.
 *
 * Tanto const quanto let fornecem escopo de bloco, enquanto var não
 * fornece escopo de bloco e pode expor a variável fora do laço.
 *
 * 20. O protocolo iterável (iterable protocol):
 *
 * O laço for...of funciona com objetos que implementam o protocolo iterável.
 *
 * Um objeto implementa esse protocolo quando disponibiliza um método
 * associado ao símbolo especial Symbol.iterator.
 *
 * Esse método deve retornar um objeto iterador que contenha um método
 * denominado next().
 *
 * Cada chamada ao método next() retorna um objeto contendo as seguintes
 * propriedades:
 *
 * - value: valor fornecido pela iteração atual.
 *
 * - done: valor booleano que indica se o processo de iteração foi encerrado.
 *
 * Exemplo:
 *
 * const numeros = [10, 20, 30];
 * const iterador = numeros[Symbol.iterator]();
 *
 * console.log(iterador.next());
 * console.log(iterador.next());
 * console.log(iterador.next());
 * console.log(iterador.next());
 *
 * Saída:
 *
 * { value: 10, done: false }
 * { value: 20, done: false }
 * { value: 30, done: false }
 * { value: undefined, done: true }
 *
 * O laço for...of gerencia automaticamente esse processo de iteração
 * até que o iterador indique que não existem mais valores a fornecer.
 *
 * 21. Criando objetos iteráveis personalizados:
 *
 * Objetos comuns podem se tornar iteráveis mediante a implementação
 * do método Symbol.iterator.
 *
 * const intervalo = {
 *     inicio: 1,
 *     fim: 5,
 *
 *     *[Symbol.iterator]() {
 *         for (let i = this.inicio; i <= this.fim; i++) {
 *             yield i;
 *         }
 *     }
 * };
 *
 * for (const numero of intervalo) {
 *     console.log(numero);
 * }
 *
 * Saída:
 *
 * 1
 * 2
 * 3
 * 4
 * 5
 *
 * Nesse exemplo, um método gerador é utilizado para implementar o
 * protocolo iterável e fornecer valores sequencialmente por meio da
 * palavra-chave yield.
 *
 * 22. Percorrendo funções geradoras (generator functions):
 *
 * As funções geradoras foram introduzidas no ECMAScript 2015 (ES6) e
 * podem produzir valores sequencialmente utilizando a palavra-chave yield.
 *
 * Os objetos retornados pelas funções geradoras implementam tanto o
 * protocolo iterador quanto o protocolo iterável.
 *
 * function* gerarNumeros() {
 *     yield 10;
 *     yield 20;
 *     yield 30;
 * }
 *
 * for (const numero of gerarNumeros()) {
 *     console.log(numero);
 * }
 *
 * Saída:
 *
 * 10
 * 20
 * 30
 *
 * Os geradores são particularmente úteis quando os valores precisam ser
 * produzidos sob demanda, em vez de serem armazenados integralmente
 * na memória.
 *
 * 23. Percorrendo coleções do DOM:
 *
 * No desenvolvimento web, o laço for...of pode ser utilizado para percorrer
 * coleções iteráveis do DOM, como objetos NodeList retornados pelo método
 * document.querySelectorAll().
 *
 * const paragrafos = document.querySelectorAll('p');
 *
 * for (const paragrafo of paragrafos) {
 *     paragrafo.style.color = 'blue';
 * }
 *
 * Nesse exemplo, todos os elementos de parágrafo selecionados têm a
 * cor de seus textos alterada para azul.
 *
 * 24. Percorrendo arrays tipados (typed arrays):
 *
 * Arrays tipados são objetos semelhantes a arrays, projetados para
 * armazenar dados binários utilizando tipos numéricos específicos.
 *
 * Como os arrays tipados implementam o protocolo iterável, eles também
 * podem ser percorridos utilizando for...of.
 *
 * const numeros = new Int32Array([10, 20, 30]);
 *
 * for (const numero of numeros) {
 *     console.log(numero);
 * }
 *
 * Saída:
 *
 * 10
 * 20
 * 30
 *
 * Os arrays tipados são normalmente utilizados em aplicações que envolvem
 * dados binários, computação científica, gráficos e processamento multimídia.
 *
 * 25. Percorrendo arrays esparsos (sparse arrays):
 *
 * Um array esparso é um array que contém posições vazias, também conhecidas
 * como lacunas (holes).
 *
 * const numeros = [10, , 30];
 *
 * for (const numero of numeros) {
 *     console.log(numero);
 * }
 *
 * Saída:
 *
 * 10
 * undefined
 * 30
 *
 * Em um array esparso comum, sem propriedades indexadas herdadas, o
 * for...of percorre as posições vazias e fornece undefined para elas.
 *
 * Em contrapartida, o for...in e o forEach() geralmente ignoram as
 * posições vazias quando não existem propriedades herdadas correspondentes.
 *
 * 26. Iteração assíncrona com for await...of:
 *
 * O laço for await...of foi introduzido no ECMAScript 2018 (ES9) e permite
 * percorrer objetos iteráveis assíncronos e objetos iteráveis síncronos.
 *
 * Ele deve ser utilizado dentro de uma função assíncrona ou em outro
 * contexto que permita await, como o nível superior de um módulo
 * ECMAScript.
 *
 * async function* gerarNumeros() {
 *     yield 10;
 *     yield 20;
 *     yield 30;
 * }
 *
 * async function principal() {
 *     for await (const numero of gerarNumeros()) {
 *         console.log(numero);
 *     }
 * }
 *
 * principal();
 *
 * Saída:
 *
 * 10
 * 20
 * 30
 *
 * Essa estrutura é particularmente útil no processamento de fluxos de
 * dados assíncronos, respostas de rede e valores gerados assincronamente.
 *
 * 27. Diferenças entre for...of e for...in:
 *
 * O laço for...of percorre os valores fornecidos por objetos iteráveis,
 * enquanto o laço for...in percorre as chaves das propriedades enumeráveis
 * do tipo string, incluindo propriedades enumeráveis herdadas.
 *
 * const numeros = [10, 20, 30];
 *
 * Exemplo utilizando for...of:
 *
 * for (const valor of numeros) {
 *     console.log(valor);
 * }
 *
 * Saída:
 *
 * 10
 * 20
 * 30
 *
 * Exemplo utilizando for...in:
 *
 * for (const chave in numeros) {
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * 0
 * 1
 * 2
 *
 * O laço for...of geralmente é mais apropriado para percorrer os valores
 * de arrays, enquanto o for...in é projetado para percorrer as chaves
 * das propriedades enumeráveis de objetos.
 *
 * 28. Diferenças entre for...of e o for clássico:
 *
 * O laço for clássico fornece controle explícito sobre a inicialização,
 * condição, atualização e índices dos elementos.
 *
 * const numeros = [10, 20, 30];
 *
 * Exemplo utilizando o for clássico:
 *
 * for (let i = 0; i < numeros.length; i++) {
 *     console.log(numeros[i]);
 * }
 *
 * Exemplo utilizando for...of:
 *
 * for (const numero of numeros) {
 *     console.log(numero);
 * }
 *
 * Ambos os exemplos produzem a mesma saída.
 *
 * Entretanto, o for...of fornece uma sintaxe mais concisa quando apenas
 * os valores são necessários, enquanto o for clássico oferece maior
 * controle sobre índices, incrementos e direção da iteração.
 *
 * 29. Diferenças entre for...of e forEach():
 *
 * O método forEach() executa uma função de callback para cada elemento
 * existente de um array.
 *
 * const numeros = [10, 20, 30];
 *
 * Exemplo utilizando forEach():
 *
 * numeros.forEach((numero) => {
 *     console.log(numero);
 * });
 *
 * Exemplo utilizando for...of:
 *
 * for (const numero of numeros) {
 *     console.log(numero);
 * }
 *
 * Ambos os exemplos produzem a mesma saída.
 *
 * Entretanto, existem algumas diferenças importantes:
 *
 * - O for...of oferece suporte às instruções break e continue.
 *
 * - O forEach() não oferece suporte direto às instruções break e continue.
 *
 * - O for...of pode percorrer diferentes tipos de objetos iteráveis.
 *
 * - O forEach() é um método disponibilizado por determinadas coleções,
 *   como arrays, sets e maps, com argumentos de callback específicos
 *   de cada coleção.
 *
 * - O for...of pode ser combinado com await dentro de uma função assíncrona
 *   para executar operações assíncronas sequencialmente.
 *
 * - O forEach() não aguarda automaticamente as promises retornadas por
 *   funções de callback assíncronas.
 *
 * 30. Erros comuns:
 *
 * - Tentar percorrer diretamente um objeto comum que não seja iterável.
 *
 * - Confundir o comportamento do for...of com o comportamento do for...in.
 *
 * - Presumir que o for...of fornece diretamente os índices de arrays.
 *
 * - Presumir que a reatribuição da variável de iteração modifica os valores
 *   primitivos armazenados no array original.
 *
 * - Tentar reatribuir uma variável de iteração declarada utilizando const.
 *
 * - Presumir que const torna os objetos referenciados imutáveis.
 *
 * - Adicionar ou remover elementos de uma coleção durante a iteração sem
 *   considerar o comportamento do iterador correspondente.
 *
 * - Utilizar for...of diretamente com um objeto que implementa apenas
 *   o protocolo iterável assíncrono.
 *
 * 31. Quando utilizar for...of:
 *
 * O laço for...of é particularmente útil nas seguintes situações:
 *
 * - Percorrer diretamente os valores de arrays.
 *
 * - Percorrer strings e pontos de código Unicode.
 *
 * - Processar sets e maps.
 *
 * - Trabalhar com funções geradoras e objetos iteráveis personalizados.
 *
 * - Percorrer arrays multidimensionais e matrizes.
 *
 * - Processar arrays que contêm objetos.
 *
 * - Combinar iteração com atribuição via desestruturação.
 *
 * - Percorrer coleções iteráveis do DOM.
 *
 * - Executar operações assíncronas sequenciais utilizando await.
 *
 * - Controlar iterações utilizando as instruções break e continue.
 *
 * Em resumo, o laço for...of é uma estrutura de controle de fluxo moderna
 * e flexível, projetada para percorrer os valores fornecidos por objetos
 * que implementam o protocolo iterável.
 *
 * Diferentemente do laço for clássico, ele não exige expressões explícitas
 * de inicialização, condição ou atualização.
 *
 * Diferentemente do for...in, ele fornece valores em vez das chaves das
 * propriedades enumeráveis.
 *
 * Ele oferece suporte a arrays, strings, sets, maps, arrays tipados,
 * geradores, objetos iteráveis personalizados e outros objetos que
 * implementam o protocolo iterável.
 *
 * O laço for...of geralmente é recomendado quando o objetivo principal
 * é acessar os valores de um objeto iterável de maneira concisa, legível
 * e flexível.
 *
 */


// indexes:   0123 . . .
// const name = "Luiz Otávio";

// // Classical for:
// for(let i = 0; i < name.length; i++){
//     console.log(name[i]);
// }

// // For ... in:
// for(index in name) {
//     console.log(index, "=>" ,name[index]);
// }

// // For ... of:
// for(letter of name) {
//     console.log(letter);
// }


///////////////////////////////////////////////////////////////

// indexes:   0         1           2
// const names = ['Luiz', 'Otávio', 'Henrique']

// // // Classical for:
// for(let i = 0; i < names.length; i++) {
//     console.log(names[i]);
// }

// console.log();

// // // For ... in:
// for(let i in names){
//     console.log(names[i]);
// }

// console.log();

// // // For .. of
// for(let name of names){
//     console.log(name);
// }

// console.log();

// // // ForEach:
// names.forEach(function(value, index, array){
//     console.log(value, "=>", index, "=>", array);
// });

///////////////////////////////////////////////////////////////

const person = {
    name: 'Luiz',
    surname: 'Otavio'
}

for (let key in person) {
    console.log(`${key}: ${person[key]}`);
}

// for (let value of person) {
//     console.log(value);  // => TypeError: person is not iterable
// }

// For clássico: geralmente com iteráveis(arrays ou strings);
// For in: Retorna o índice ou chave (string, arrays e objetos);
// For of: Retorna o valor em si (iteráveis, arrays ou strings).
