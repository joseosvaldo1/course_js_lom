/**
 * FOR...IN LOOP IN JAVASCRIPT
 *
 * The for...in loop is a control flow structure used to iterate over the
 * enumerable string-keyed properties of an object, including its inherited
 * enumerable properties.
 *
 * Unlike the classic for loop, the for...in loop does not require an explicit
 * initialization, condition, or update expression.
 *
 * The for...in loop iterates over property keys rather than property values.
 *
 * 1. Basic syntax:
 *
 * for (const key in object) {
 *     // Code to be executed
 * }
 *
 * - key: a variable that receives the name of a property during each iteration.
 *
 * - object: the object whose enumerable properties will be traversed.
 *
 * 2. Iterating over object properties:
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * for (const key in person) {
 *     console.log(key);
 * }
 *
 * Output:
 *
 * name
 * surname
 * age
 *
 * In this example, the variable key receives the name of each enumerable
 * property of the object.
 *
 * 3. Accessing property values:
 *
 * The for...in loop provides property keys rather than values. To access the
 * corresponding values, bracket notation must be used with the variable
 * containing the key.
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * for (const key in person) {
 *     console.log(person[key]);
 * }
 *
 * Output:
 *
 * John
 * Smith
 * 30
 *
 * Bracket notation allows properties to be accessed dynamically.
 *
 * Using person.key would attempt to access a property literally named "key",
 * rather than the property represented by the value of the key variable.
 *
 * 4. Accessing keys and values simultaneously:
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * for (const key in person) {
 *     console.log(`${key}: ${person[key]}`);
 * }
 *
 * Output:
 *
 * name: John
 * surname: Smith
 * age: 30
 *
 * 5. Iterating over arrays:
 *
 * Although the for...in loop can be used with arrays, it is generally not
 * recommended for this purpose.
 *
 * const fruits = ['Apple', 'Banana', 'Orange'];
 *
 * for (const index in fruits) {
 *     console.log(index, fruits[index]);
 * }
 *
 * Output:
 *
 * 0 Apple
 * 1 Banana
 * 2 Orange
 *
 * Unlike the classic for loop, the for...in loop provides array indexes as
 * strings rather than numbers.
 *
 * for (const index in fruits) {
 *     console.log(typeof index);
 * }
 *
 * Output:
 *
 * string
 * string
 * string
 *
 * Furthermore, for...in may iterate over additional enumerable properties
 * that are not ordinary array elements.
 *
 * Therefore, the classic for loop, for...of, or forEach() is generally more
 * appropriate for iterating over arrays.
 *
 * 6. Additional array properties:
 *
 * Arrays are also objects in JavaScript and can contain additional properties.
 *
 * const numbers = [10, 20, 30];
 *
 * numbers.description = 'List of numbers';
 *
 * for (const key in numbers) {
 *     console.log(key, numbers[key]);
 * }
 *
 * Output:
 *
 * 0 10
 * 1 20
 * 2 30
 * description List of numbers
 *
 * This behavior is one of the reasons why for...in is not generally
 * recommended for traversing arrays.
 *
 * 7. Enumerable properties:
 *
 * An enumerable property is a property whose enumerable attribute is set
 * to true.
 *
 * The for...in loop only visits enumerable string-keyed properties.
 *
 * const person = {
 *     name: 'John',
 *     age: 30
 * };
 *
 * Object.defineProperty(person, 'password', {
 *     value: '123456',
 *     enumerable: false
 * });
 *
 * for (const key in person) {
 *     console.log(key);
 * }
 *
 * Output:
 *
 * name
 * age
 *
 * The password property is not visited because its enumerable attribute
 * is set to false.
 *
 * However, a non-enumerable property is not necessarily private or protected
 * from direct access.
 *
 * 8. Inherited properties:
 *
 * The for...in loop can iterate over enumerable properties inherited through
 * the prototype chain.
 *
 * const animal = {
 *     species: 'Mammal'
 * };
 *
 * const dog = Object.create(animal);
 *
 * dog.name = 'Rex';
 * dog.age = 5;
 *
 * for (const key in dog) {
 *     console.log(`${key}: ${dog[key]}`);
 * }
 *
 * Output:
 *
 * name: Rex
 * age: 5
 * species: Mammal
 *
 * The species property is inherited from the animal object through the
 * prototype chain.
 *
 * 9. Filtering own properties with Object.hasOwn():
 *
 * To avoid iterating over inherited properties, the Object.hasOwn() method
 * can be used.
 *
 * Object.hasOwn() was introduced in ECMAScript 2022 (ES13).
 *
 * const animal = {
 *     species: 'Mammal'
 * };
 *
 * const dog = Object.create(animal);
 *
 * dog.name = 'Rex';
 * dog.age = 5;
 *
 * for (const key in dog) {
 *     if (Object.hasOwn(dog, key)) {
 *         console.log(`${key}: ${dog[key]}`);
 *     }
 * }
 *
 * Output:
 *
 * name: Rex
 * age: 5
 *
 * The Object.hasOwn() method returns true when the specified property belongs
 * directly to the object, rather than being inherited from its prototype.
 *
 * 10. Using hasOwnProperty():
 *
 * Before Object.hasOwn() was introduced, the hasOwnProperty() method was
 * commonly used to identify own properties.
 *
 * for (const key in dog) {
 *     if (dog.hasOwnProperty(key)) {
 *         console.log(key);
 *     }
 * }
 *
 * However, this approach may fail if the object overrides hasOwnProperty()
 * or does not inherit from Object.prototype.
 *
 * A safer alternative for older JavaScript environments is:
 *
 * for (const key in dog) {
 *     if (Object.prototype.hasOwnProperty.call(dog, key)) {
 *         console.log(key);
 *     }
 * }
 *
 * In modern JavaScript, Object.hasOwn() is generally preferred.
 *
 * 11. Symbol properties:
 *
 * The for...in loop does not iterate over properties whose keys are of the
 * Symbol type, even if they are enumerable.
 *
 * const id = Symbol('id');
 *
 * const person = {
 *     name: 'John',
 *     [id]: 100
 * };
 *
 * for (const key in person) {
 *     console.log(key);
 * }
 *
 * Output:
 *
 * name
 *
 * Symbol properties can be obtained using methods such as
 * Object.getOwnPropertySymbols() or Reflect.ownKeys().
 *
 * 12. Property iteration order:
 *
 * In modern JavaScript, the iteration order of ordinary objects generally
 * follows these rules at each prototype level:
 *
 * - Array index keys are visited in ascending numerical order.
 *
 * - Other string keys are visited in their creation order.
 *
 * - Symbol keys are ignored.
 *
 * Example:
 *
 * const object = {
 *     3: 'Three',
 *     1: 'One',
 *     2: 'Two',
 *     name: 'John',
 *     age: 30
 * };
 *
 * for (const key in object) {
 *     console.log(key);
 * }
 *
 * Output:
 *
 * 1
 * 2
 * 3
 * name
 * age
 *
 * However, modifying an object or its prototype chain during iteration may
 * affect the expected behavior.
 *
 * 13. Using the break statement:
 *
 * The break statement immediately terminates the loop.
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * for (const key in person) {
 *     if (key === 'surname') {
 *         break;
 *     }
 *
 *     console.log(key);
 * }
 *
 * Output:
 *
 * name
 *
 * 14. Using the continue statement:
 *
 * The continue statement skips the remaining instructions of the current
 * iteration and proceeds to the next property.
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * for (const key in person) {
 *     if (key === 'surname') {
 *         continue;
 *     }
 *
 *     console.log(key);
 * }
 *
 * Output:
 *
 * name
 * age
 *
 * 15. Modifying property values:
 *
 * The for...in loop can be used to modify existing property values
 * dynamically.
 *
 * const prices = {
 *     productA: 100,
 *     productB: 200,
 *     productC: 300
 * };
 *
 * for (const key in prices) {
 *     if (Object.hasOwn(prices, key)) {
 *         prices[key] *= 2;
 *     }
 * }
 *
 * console.log(prices);
 *
 * Output:
 *
 * {
 *     productA: 200,
 *     productB: 400,
 *     productC: 600
 * }
 *
 * However, adding or removing properties during iteration should generally
 * be avoided because it may affect which properties are visited.
 *
 * 16. Variable scope: const, let, and var:
 *
 * The iteration variable can be declared using const, let, or var.
 *
 * for (const key in person) {
 *     console.log(key);
 * }
 *
 * The const keyword is generally recommended when the iteration variable
 * does not need to be reassigned inside the loop body.
 *
 * Although const prevents reassignment, a new binding is created for each
 * iteration.
 *
 * Both const and let provide block scope, whereas var provides function
 * scope or global scope, depending on where it is declared.
 *
 * 17. Using Object.keys(), Object.values(), and Object.entries():
 *
 * JavaScript provides alternative methods for accessing the own enumerable
 * string-keyed properties of an object.
 *
 * const person = {
 *     name: 'John',
 *     age: 30
 * };
 *
 * Object.keys(person);
 *
 * Result:
 *
 * ['name', 'age']
 *
 * Object.values(person);
 *
 * Result:
 *
 * ['John', 30]
 *
 * Object.entries(person);
 *
 * Result:
 *
 * [['name', 'John'], ['age', 30]]
 *
 * These methods can be combined with the for...of loop.
 *
 * for (const [key, value] of Object.entries(person)) {
 *     console.log(`${key}: ${value}`);
 * }
 *
 * Output:
 *
 * name: John
 * age: 30
 *
 * This approach combines object iteration with array destructuring and
 * avoids inherited properties.
 *
 * 18. Differences between for...in and for...of:
 *
 * The for...in loop iterates over enumerable string property keys, including
 * inherited enumerable properties.
 *
 * The for...of loop iterates over values provided by iterable objects,
 * such as arrays, strings, sets, and maps.
 *
 * Example using for...in:
 *
 * const numbers = [10, 20, 30];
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
 * Ordinary objects are not iterable by default and cannot be traversed
 * directly using for...of unless they implement the iterable protocol.
 *
 * 19. Common mistakes:
 *
 * - Confusing property keys with property values.
 *
 * - Using dot notation instead of bracket notation to access properties
 *   dynamically.
 *
 * - Using for...in to iterate over array values.
 *
 * - Assuming that array indexes provided by for...in are numbers rather
 *   than strings.
 *
 * - Ignoring inherited enumerable properties.
 *
 * - Assuming that non-enumerable properties are visited.
 *
 * - Assuming that Symbol properties are visited.
 *
 * - Adding or removing properties during iteration.
 *
 * 20. When to use for...in:
 *
 * The for...in loop is particularly useful when:
 *
 * - Iterating over enumerable object properties.
 *
 * - Accessing property names dynamically.
 *
 * - Inspecting inherited enumerable properties.
 *
 * - Modifying object property values dynamically.
 *
 * - Processing objects whose property names are not known in advance.
 *
 * In summary, the for...in loop is a control flow structure designed to
 * iterate over enumerable string-keyed properties of objects, including
 * inherited enumerable properties.
 *
 * It provides access to property keys rather than values. Property values
 * can be obtained using bracket notation.
 *
 * When only own properties are required, Object.hasOwn() can be used to
 * filter inherited properties.
 *
 * For arrays and other iterable objects, for...of or the classic for loop
 * is generally more appropriate.
 *
 * /////////////////////////////////////////////////////////////////////
 *
 * LAÇO DE REPETIÇÃO FOR...IN NO JAVASCRIPT
 *
 * O laço for...in é uma estrutura de controle de fluxo utilizada para
 * percorrer as propriedades enumeráveis de um objeto cujas chaves são do
 * tipo string, incluindo suas propriedades enumeráveis herdadas.
 *
 * Diferentemente do laço for clássico, o laço for...in não exige expressões
 * explícitas de inicialização, condição ou atualização.
 *
 * O laço for...in percorre as chaves das propriedades, e não os valores
 * das propriedades.
 *
 * 1. Sintaxe básica:
 *
 * for (const chave in objeto) {
 *     // Código a ser executado
 * }
 *
 * - chave: variável que recebe o nome de uma propriedade durante cada
 *   iteração.
 *
 * - objeto: objeto cujas propriedades enumeráveis serão percorridas.
 *
 * 2. Percorrendo propriedades de objetos:
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * for (const chave in pessoa) {
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * nome
 * sobrenome
 * idade
 *
 * Nesse exemplo, a variável chave recebe o nome de cada propriedade
 * enumerável do objeto.
 *
 * 3. Acessando os valores das propriedades:
 *
 * O laço for...in fornece as chaves das propriedades, e não seus valores.
 *
 * Para acessar os valores correspondentes, deve-se utilizar a notação de
 * colchetes com a variável que contém a chave.
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * for (const chave in pessoa) {
 *     console.log(pessoa[chave]);
 * }
 *
 * Saída:
 *
 * João
 * Silva
 * 30
 *
 * A notação de colchetes permite acessar propriedades dinamicamente.
 *
 * Utilizar pessoa.chave tentaria acessar uma propriedade literalmente
 * denominada "chave", em vez da propriedade representada pelo valor da
 * variável chave.
 *
 * 4. Acessando chaves e valores simultaneamente:
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * for (const chave in pessoa) {
 *     console.log(`${chave}: ${pessoa[chave]}`);
 * }
 *
 * Saída:
 *
 * nome: João
 * sobrenome: Silva
 * idade: 30
 *
 * 5. Percorrendo arrays:
 *
 * Embora o laço for...in possa ser utilizado com arrays, sua utilização
 * geralmente não é recomendada para essa finalidade.
 *
 * const frutas = ['Maçã', 'Banana', 'Laranja'];
 *
 * for (const indice in frutas) {
 *     console.log(indice, frutas[indice]);
 * }
 *
 * Saída:
 *
 * 0 Maçã
 * 1 Banana
 * 2 Laranja
 *
 * Diferentemente do laço for clássico, o laço for...in fornece os índices
 * dos arrays como strings, e não como números.
 *
 * for (const indice in frutas) {
 *     console.log(typeof indice);
 * }
 *
 * Saída:
 *
 * string
 * string
 * string
 *
 * Além disso, o for...in pode percorrer propriedades enumeráveis adicionais
 * que não são elementos comuns do array.
 *
 * Portanto, o for clássico, o for...of ou o método forEach() geralmente
 * são mais apropriados para percorrer arrays.
 *
 * 6. Propriedades adicionais em arrays:
 *
 * Os arrays também são objetos em JavaScript e podem conter propriedades
 * adicionais.
 *
 * const numeros = [10, 20, 30];
 *
 * numeros.descricao = 'Lista de números';
 *
 * for (const chave in numeros) {
 *     console.log(chave, numeros[chave]);
 * }
 *
 * Saída:
 *
 * 0 10
 * 1 20
 * 2 30
 * descricao Lista de números
 *
 * Esse comportamento é um dos motivos pelos quais o for...in geralmente
 * não é recomendado para percorrer arrays.
 *
 * 7. Propriedades enumeráveis:
 *
 * Uma propriedade enumerável é aquela cujo atributo enumerable está
 * definido como true.
 *
 * O laço for...in percorre apenas propriedades enumeráveis cujas chaves
 * são do tipo string.
 *
 * const pessoa = {
 *     nome: 'João',
 *     idade: 30
 * };
 *
 * Object.defineProperty(pessoa, 'senha', {
 *     value: '123456',
 *     enumerable: false
 * });
 *
 * for (const chave in pessoa) {
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * nome
 * idade
 *
 * A propriedade senha não é percorrida porque seu atributo enumerable
 * está definido como false.
 *
 * Entretanto, uma propriedade não enumerável não é necessariamente privada
 * ou protegida contra acesso direto.
 *
 * 8. Propriedades herdadas:
 *
 * O laço for...in pode percorrer propriedades enumeráveis herdadas por
 * meio da cadeia de protótipos (prototype chain).
 *
 * const animal = {
 *     especie: 'Mamífero'
 * };
 *
 * const cachorro = Object.create(animal);
 *
 * cachorro.nome = 'Rex';
 * cachorro.idade = 5;
 *
 * for (const chave in cachorro) {
 *     console.log(`${chave}: ${cachorro[chave]}`);
 * }
 *
 * Saída:
 *
 * nome: Rex
 * idade: 5
 * especie: Mamífero
 *
 * A propriedade especie é herdada do objeto animal por meio da cadeia de
 * protótipos.
 *
 * 9. Filtrando propriedades próprias com Object.hasOwn():
 *
 * Para evitar percorrer propriedades herdadas, pode-se utilizar o método
 * Object.hasOwn().
 *
 * O método Object.hasOwn() foi introduzido no ECMAScript 2022 (ES13).
 *
 * const animal = {
 *     especie: 'Mamífero'
 * };
 *
 * const cachorro = Object.create(animal);
 *
 * cachorro.nome = 'Rex';
 * cachorro.idade = 5;
 *
 * for (const chave in cachorro) {
 *     if (Object.hasOwn(cachorro, chave)) {
 *         console.log(`${chave}: ${cachorro[chave]}`);
 *     }
 * }
 *
 * Saída:
 *
 * nome: Rex
 * idade: 5
 *
 * O método Object.hasOwn() retorna true quando a propriedade especificada
 * pertence diretamente ao objeto, em vez de ser herdada de seu protótipo.
 *
 * 10. Utilizando hasOwnProperty():
 *
 * Antes da introdução do método Object.hasOwn(), o método hasOwnProperty()
 * era comumente utilizado para identificar propriedades próprias.
 *
 * for (const chave in cachorro) {
 *     if (cachorro.hasOwnProperty(chave)) {
 *         console.log(chave);
 *     }
 * }
 *
 * Entretanto, essa abordagem pode falhar caso o objeto sobrescreva
 * hasOwnProperty() ou não herde de Object.prototype.
 *
 * Uma alternativa mais segura para ambientes JavaScript antigos é:
 *
 * for (const chave in cachorro) {
 *     if (Object.prototype.hasOwnProperty.call(cachorro, chave)) {
 *         console.log(chave);
 *     }
 * }
 *
 * No JavaScript moderno, geralmente recomenda-se utilizar Object.hasOwn().
 *
 * 11. Propriedades do tipo Symbol:
 *
 * O laço for...in não percorre propriedades cujas chaves são do tipo
 * Symbol, mesmo que sejam enumeráveis.
 *
 * const id = Symbol('id');
 *
 * const pessoa = {
 *     nome: 'João',
 *     [id]: 100
 * };
 *
 * for (const chave in pessoa) {
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * nome
 *
 * As propriedades cujas chaves são do tipo Symbol podem ser obtidas
 * utilizando métodos como Object.getOwnPropertySymbols() ou Reflect.ownKeys().
 *
 * 12. Ordem de iteração das propriedades:
 *
 * No JavaScript moderno, a ordem de iteração de objetos comuns geralmente
 * segue as seguintes regras em cada nível da cadeia de protótipos:
 *
 * - Chaves que representam índices válidos de arrays são percorridas em
 *   ordem numérica crescente.
 *
 * - As demais chaves do tipo string são percorridas na ordem em que
 *   foram criadas.
 *
 * - Chaves do tipo Symbol são ignoradas.
 *
 * Exemplo:
 *
 * const objeto = {
 *     3: 'Três',
 *     1: 'Um',
 *     2: 'Dois',
 *     nome: 'João',
 *     idade: 30
 * };
 *
 * for (const chave in objeto) {
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * 1
 * 2
 * 3
 * nome
 * idade
 *
 * Entretanto, modificar um objeto ou sua cadeia de protótipos durante
 * a iteração pode afetar o comportamento esperado.
 *
 * 13. Utilizando a instrução break:
 *
 * A instrução break encerra imediatamente o laço de repetição.
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * for (const chave in pessoa) {
 *     if (chave === 'sobrenome') {
 *         break;
 *     }
 *
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * nome
 *
 * 14. Utilizando a instrução continue:
 *
 * A instrução continue ignora as instruções restantes da iteração atual
 * e prossegue para a próxima propriedade.
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * for (const chave in pessoa) {
 *     if (chave === 'sobrenome') {
 *         continue;
 *     }
 *
 *     console.log(chave);
 * }
 *
 * Saída:
 *
 * nome
 * idade
 *
 * 15. Modificando os valores das propriedades:
 *
 * O laço for...in pode ser utilizado para modificar dinamicamente os
 * valores de propriedades existentes.
 *
 * const precos = {
 *     produtoA: 100,
 *     produtoB: 200,
 *     produtoC: 300
 * };
 *
 * for (const chave in precos) {
 *     if (Object.hasOwn(precos, chave)) {
 *         precos[chave] *= 2;
 *     }
 * }
 *
 * console.log(precos);
 *
 * Saída:
 *
 * {
 *     produtoA: 200,
 *     produtoB: 400,
 *     produtoC: 600
 * }
 *
 * Entretanto, adicionar ou remover propriedades durante a iteração
 * geralmente deve ser evitado, pois isso pode afetar quais propriedades
 * serão percorridas.
 *
 * 16. Escopo de variáveis: const, let e var:
 *
 * A variável de iteração pode ser declarada utilizando const, let ou var.
 *
 * for (const chave in pessoa) {
 *     console.log(chave);
 * }
 *
 * A palavra-chave const geralmente é recomendada quando a variável de
 * iteração não precisa ser reatribuída dentro do corpo do laço.
 *
 * Embora const impeça a reatribuição, um novo vínculo (binding) é criado
 * para cada iteração.
 *
 * Tanto const quanto let fornecem escopo de bloco, enquanto var fornece
 * escopo de função ou escopo global, dependendo de onde é declarada.
 *
 * 17. Utilizando Object.keys(), Object.values() e Object.entries():
 *
 * O JavaScript disponibiliza métodos alternativos para acessar as
 * propriedades próprias enumeráveis de um objeto cujas chaves são do
 * tipo string.
 *
 * const pessoa = {
 *     nome: 'João',
 *     idade: 30
 * };
 *
 * Object.keys(pessoa);
 *
 * Resultado:
 *
 * ['nome', 'idade']
 *
 * Object.values(pessoa);
 *
 * Resultado:
 *
 * ['João', 30]
 *
 * Object.entries(pessoa);
 *
 * Resultado:
 *
 * [['nome', 'João'], ['idade', 30]]
 *
 * Esses métodos podem ser combinados com o laço for...of.
 *
 * for (const [chave, valor] of Object.entries(pessoa)) {
 *     console.log(`${chave}: ${valor}`);
 * }
 *
 * Saída:
 *
 * nome: João
 * idade: 30
 *
 * Essa abordagem combina a iteração sobre objetos com a atribuição via
 * desestruturação de arrays e evita propriedades herdadas.
 *
 * 18. Diferenças entre for...in e for...of:
 *
 * O laço for...in percorre as chaves das propriedades enumeráveis do
 * tipo string, incluindo propriedades enumeráveis herdadas.
 *
 * O laço for...of percorre os valores fornecidos por objetos iteráveis,
 * como arrays, strings, sets e maps.
 *
 * Exemplo utilizando for...in:
 *
 * const numeros = [10, 20, 30];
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
 * Objetos comuns não são iteráveis por padrão e não podem ser percorridos
 * diretamente utilizando for...of, a menos que implementem o protocolo
 * iterável (iterable protocol).
 *
 * 19. Erros comuns:
 *
 * - Confundir as chaves das propriedades com seus valores.
 *
 * - Utilizar a notação de ponto em vez da notação de colchetes para
 *   acessar propriedades dinamicamente.
 *
 * - Utilizar for...in para percorrer os valores de arrays.
 *
 * - Presumir que os índices de arrays fornecidos pelo for...in são
 *   números, em vez de strings.
 *
 * - Ignorar a existência de propriedades enumeráveis herdadas.
 *
 * - Presumir que propriedades não enumeráveis são percorridas.
 *
 * - Presumir que propriedades cujas chaves são do tipo Symbol são
 *   percorridas.
 *
 * - Adicionar ou remover propriedades durante a iteração.
 *
 * 20. Quando utilizar for...in:
 *
 * O laço for...in é particularmente útil nas seguintes situações:
 *
 * - Percorrer propriedades enumeráveis de objetos.
 *
 * - Acessar dinamicamente os nomes das propriedades.
 *
 * - Inspecionar propriedades enumeráveis herdadas.
 *
 * - Modificar dinamicamente os valores das propriedades de objetos.
 *
 * - Processar objetos cujos nomes das propriedades não são conhecidos
 *   antecipadamente.
 *
 * Em resumo, o laço for...in é uma estrutura de controle de fluxo
 * projetada para percorrer propriedades enumeráveis de objetos cujas
 * chaves são do tipo string, incluindo propriedades enumeráveis herdadas.
 *
 * Ele fornece acesso às chaves das propriedades, e não diretamente aos
 * seus valores.
 *
 * Os valores das propriedades podem ser obtidos utilizando a notação de
 * colchetes.
 *
 * Quando apenas as propriedades próprias são necessárias, o método
 * Object.hasOwn() pode ser utilizado para filtrar as propriedades herdadas.
 *
 * Para arrays e outros objetos iteráveis, o laço for...of ou o laço
 * for clássico geralmente é mais apropriado.
 */


// indexes:       0        1        2
// const fruits = ['Pear', 'Apple', 'Grape'];

// for(let i = 0; i < fruits.length; i++){
//     console.log(`fruits[${i}] = ${fruits[i]}`);
// }
// // Output:
// fruits[0] = Pear
// fruits[1] = Apple
// fruits[2] = Grape

// console.log();

// for(index in fruits){
//     console.log(`fruits[${index}] = ${fruits[index]}`);
// }
// // Output:
// fruits[0] = Pear
// fruits[1] = Apple
// fruits[2] = Grape

// console.log();


//////////////////////////////////////////////////////////////////////

const person = {
    name: 'Luiz',
    surname: 'Miranda',
    age: 30
};

for(let key in person) {
    console.log(`person[${key}] = ${person[key]}`);
}
// // Output:
// person[name] = Luiz
// person[surname] = Miranda
// person[age] = 30


