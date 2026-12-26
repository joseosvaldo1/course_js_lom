/**
 * ARRAY DESTRUCTURING ASSIGNMENT IN JAVASCRIPT
 *
 * Array destructuring is a feature introduced in ECMAScript 2015 (ES6)
 * that allows values to be extracted from arrays and assigned to
 * individual variables in a concise and readable way.
 *
 * Instead of accessing each element individually using its index,
 * destructuring allows multiple variables to be assigned in a
 * single statement.
 *
 * 1. Basic destructuring:
 *
 * const numbers = [10, 20, 30];
 * const [a, b, c] = numbers;
 *
 * console.log(a); // 10
 * console.log(b); // 20
 * console.log(c); // 30
 *
 * The values are assigned according to their positions in the array.
 *
 * 2. Skipping elements:
 *
 * Commas can be used to skip unwanted elements during destructuring.
 *
 * const numbers = [10, 20, 30, 40];
 * const [first, , third] = numbers;
 *
 * console.log(first); // 10
 * console.log(third); // 30
 *
 * 3. Using the rest operator (...):
 *
 * The rest operator allows the remaining elements of an array
 * to be collected into a new array. It must be placed at the end
 * of the destructuring pattern.
 *
 * const numbers = [10, 20, 30, 40, 50];
 * const [first, second, ...remaining] = numbers;
 *
 * console.log(first);     // 10
 * console.log(second);    // 20
 * console.log(remaining); // [30, 40, 50]
 *
 * 4. Default values:
 *
 * Default values can be assigned when an element is missing or
 * its value is undefined. They are not applied to null values.
 *
 * const numbers = [10];
 * const [a, b = 20] = numbers;
 *
 * console.log(a); // 10
 * console.log(b); // 20
 *
 * 5. Swapping variables:
 *
 * Destructuring allows the values of two variables to be swapped
 * without using a temporary variable.
 *
 * let a = 10;
 * let b = 20;
 *
 * [a, b] = [b, a];
 *
 * console.log(a); // 20
 * console.log(b); // 10
 *
 * 6. Nested array destructuring:
 *
 * Destructuring can also be used to extract values from nested arrays.
 *
 * const numbers = [10, [20, 30], 40];
 * const [a, [b, c], d] = numbers;
 *
 * console.log(a); // 10
 * console.log(b); // 20
 * console.log(c); // 30
 * console.log(d); // 40
 *
 * 7. Assignment to previously declared variables:
 *
 * Destructuring can be used with variables that have already been
 * declared, provided that they can be reassigned.
 *
 * let a, b;
 * [a, b] = [10, 20];
 *
 * console.log(a); // 10
 * console.log(b); // 20
 *
 * 8. Destructuring function return values:
 *
 * When a function returns an array, destructuring can be used
 * to assign its elements directly to individual variables.
 *
 * function getCoordinates() {
 *     return [100, 200];
 * }
 *
 * const [x, y] = getCoordinates();
 *
 * console.log(x); // 100
 * console.log(y); // 200
 *
 * In summary, array destructuring simplifies variable assignment,
 * reduces repetitive code, and improves readability. It extracts
 * values according to their positions and does not modify the
 * original array by itself.
 *
 * ////////////////////////////////////////////////////////////
 *
 * ATRIBUIÇÃO VIA DESESTRUTURAÇÃO EM ARRAYS NO JAVASCRIPT
 *
 * A desestruturação de arrays é um recurso introduzido no
 * ECMAScript 2015 (ES6) que permite extrair valores de arrays
 * e atribuí-los a variáveis individuais de maneira concisa
 * e legível.
 *
 * Em vez de acessar cada elemento individualmente por meio de
 * seu índice, a desestruturação permite atribuir valores a
 * múltiplas variáveis em uma única instrução.
 *
 * 1. Desestruturação básica:
 *
 * const numeros = [10, 20, 30];
 * const [a, b, c] = numeros;
 *
 * console.log(a); // 10
 * console.log(b); // 20
 * console.log(c); // 30
 *
 * Os valores são atribuídos de acordo com suas posições no array.
 *
 * 2. Ignorando elementos:
 *
 * As vírgulas podem ser utilizadas para ignorar elementos
 * indesejados durante a desestruturação.
 *
 * const numeros = [10, 20, 30, 40];
 * const [primeiro, , terceiro] = numeros;
 *
 * console.log(primeiro); // 10
 * console.log(terceiro); // 30
 *
 * 3. Utilizando o operador rest (...):
 *
 * O operador rest permite agrupar os elementos restantes de um
 * array em um novo array. Ele deve ser colocado no final do
 * padrão de desestruturação.
 *
 * const numeros = [10, 20, 30, 40, 50];
 * const [primeiro, segundo, ...restantes] = numeros;
 *
 * console.log(primeiro);  // 10
 * console.log(segundo);   // 20
 * console.log(restantes); // [30, 40, 50]
 *
 * 4. Valores padrão:
 *
 * Valores padrão podem ser atribuídos quando um elemento não
 * existe ou quando seu valor é undefined. Eles não são
 * aplicados a valores null.
 *
 * const numeros = [10];
 * const [a, b = 20] = numeros;
 *
 * console.log(a); // 10
 * console.log(b); // 20
 *
 * 5. Troca de valores entre variáveis:
 *
 * A desestruturação permite trocar os valores de duas variáveis
 * sem a necessidade de utilizar uma variável temporária.
 *
 * let a = 10;
 * let b = 20;
 *
 * [a, b] = [b, a];
 *
 * console.log(a); // 20
 * console.log(b); // 10
 *
 * 6. Desestruturação de arrays aninhados:
 *
 * A desestruturação também pode ser utilizada para extrair
 * valores de arrays aninhados, ou seja, arrays que estão
 * contidos em outros arrays.
 *
 * const numeros = [10, [20, 30], 40];
 * const [a, [b, c], d] = numeros;
 *
 * console.log(a); // 10
 * console.log(b); // 20
 * console.log(c); // 30
 * console.log(d); // 40
 *
 * 7. Atribuição a variáveis previamente declaradas:
 *
 * A desestruturação pode ser utilizada com variáveis que já
 * foram declaradas, desde que elas permitam reatribuição.
 *
 * let a, b;
 * [a, b] = [10, 20];
 *
 * console.log(a); // 10
 * console.log(b); // 20
 *
 * 8. Desestruturação de valores retornados por funções:
 *
 * Quando uma função retorna um array, a desestruturação pode
 * ser utilizada para atribuir seus elementos diretamente a
 * variáveis individuais.
 *
 * function obterCoordenadas() {
 *     return [100, 200];
 * }
 *
 * const [x, y] = obterCoordenadas();
 *
 * console.log(x); // 100
 * console.log(y); // 200
 *
 * Em resumo, a desestruturação de arrays simplifica a atribuição
 * de valores a variáveis, reduz a repetição de código e melhora
 * a legibilidade. Ela extrai os valores de acordo com suas
 * posições e, por si só, não modifica o array original.
 */

// let a = 'A';
// let b = 'B';
// let c = 'C';

// const letters = [b, c, a];
// [a, b, c] = letters;

// console.log(a, b, c);  // => B C A


//////////////////////////////////////////////////////////////////

// // index:        0     1     2     3     4     5     6     7     8
// const numbers = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000];
// // const firstNumber = numbers[0]; // Accessing the first element using its index
// // const secondNumber = numbers[1]; // Accessing the second element using its index

// // console.log(firstNumber); // => 1
// // console.log(secondNumber); // => 2

// const [firstNumber, secondNumber, thirdNumber ,...restOfArray] = numbers; // Destructuring assignment

// console.log(firstNumber);  // => 1000
// console.log(secondNumber); // => 2000
// console.log(thirdNumber);  // => 3000
// console.log(restOfArray);  // => [4000, 5000, 6000, 7000, 8000, 9000]


////////////////////////////////////////////////////////////////////////

// // index:        0     1     2     3     4     5     6     7     8
// const numbers = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000];

// const [one, , three, , five, , seven] = numbers; // Destructuring assignment with skipping elements

// console.log(one);   // => 1000
// console.log(three); // => 3000
// console.log(five);  // => 5000
// console.log(seven); // => 7000

////////////////////////////////////////////////////////////////////////

// // index:            0          1          2
// const numbers = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
// // index:         0  1  2    0  1  2    0  1  2

// console.log(numbers[1][2]); // => 6
// const [ , [, , six]] = numbers; // Destructuring assignment to extract the value 6 from the nested array
// console.log(six); // => 6

////////////////////////////////////////////////////////////////////////

// index:            0          1          2
const numbers = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
// index:         0  1  2    0  1  2    0  1  2

const [list1, list2, list3] = numbers; // Destructuring assignment to extract the nested arrays

console.log(list3[2]); // => 9
