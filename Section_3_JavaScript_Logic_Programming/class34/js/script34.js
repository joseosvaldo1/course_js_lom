/**
 * OBJECT DESTRUCTURING ASSIGNMENT IN JAVASCRIPT
 *
 * Object destructuring is a feature introduced in ECMAScript 2015 (ES6)
 * that allows values to be extracted from object properties and assigned
 * to individual variables in a concise and readable way.
 *
 * Unlike array destructuring, which extracts values according to their
 * positions, object destructuring extracts values according to their
 * property names. Therefore, the order of the properties does not matter.
 *
 * 1. Basic destructuring:
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * const { name, surname, age } = person;
 *
 * console.log(name);    // John
 * console.log(surname); // Smith
 * console.log(age);     // 30
 *
 * By default, the variables have the same names as the corresponding
 * object properties.
 *
 * 2. Extracting specific properties:
 *
 * It is not necessary to extract all the properties of an object.
 * Only the required properties can be selected.
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30
 * };
 *
 * const { name, age } = person;
 *
 * console.log(name); // John
 * console.log(age);  // 30
 *
 * 3. Renaming variables:
 *
 * A property can be assigned to a variable with a different name
 * using the colon (:) syntax.
 *
 * const person = {
 *     name: 'John',
 *     age: 30
 * };
 *
 * const { name: firstName, age: personAge } = person;
 *
 * console.log(firstName); // John
 * console.log(personAge); // 30
 *
 * The original property names remain unchanged.
 *
 * 4. Default values:
 *
 * Default values can be assigned when a property does not exist
 * or its value is undefined.
 *
 * const person = {
 *     name: 'John'
 * };
 *
 * const { name, age = 18 } = person;
 *
 * console.log(name); // John
 * console.log(age);  // 18
 *
 * Default values are not applied when the property value is null.
 *
 * 5. Combining variable renaming and default values:
 *
 * It is possible to rename a variable and assign a default value
 * at the same time.
 *
 * const person = {
 *     name: 'John'
 * };
 *
 * const { name: firstName, age: personAge = 18 } = person;
 *
 * console.log(firstName); // John
 * console.log(personAge); // 18
 *
 * 6. Using the rest operator (...):
 *
 * The rest syntax allows the remaining own enumerable properties
 * of an object to be collected into a new object.
 *
 * Object rest syntax was introduced in ECMAScript 2018 (ES9).
 * The rest property must be placed at the end of the
 * destructuring pattern.
 *
 * const person = {
 *     name: 'John',
 *     surname: 'Smith',
 *     age: 30,
 *     country: 'Brazil'
 * };
 *
 * const { name, ...remaining } = person;
 *
 * console.log(name);      // John
 * console.log(remaining); // { surname: 'Smith', age: 30,
 *                         //   country: 'Brazil' }
 *
 * 7. Nested object destructuring:
 *
 * Destructuring can also be used to extract properties from
 * nested objects.
 *
 * const person = {
 *     name: 'John',
 *     address: {
 *         street: 'Main Street',
 *         number: 100,
 *         city: 'Fortaleza'
 *     }
 * };
 *
 * const {
 *     name,
 *     address: { street, number, city }
 * } = person;
 *
 * console.log(name);   // John
 * console.log(street); // Main Street
 * console.log(number); // 100
 * console.log(city);   // Fortaleza
 *
 * In this example, the address variable itself is not created.
 * Only its selected properties are assigned to variables.
 *
 * 8. Assignment to previously declared variables:
 *
 * Object destructuring can be used with variables that have
 * already been declared, provided that they can be reassigned.
 *
 * let name, age;
 *
 * const person = {
 *     name: 'John',
 *     age: 30
 * };
 *
 * ({ name, age } = person);
 *
 * console.log(name); // John
 * console.log(age);  // 30
 *
 * Parentheses are necessary in this case because JavaScript
 * would otherwise interpret the opening curly brace as the
 * beginning of a code block.
 *
 * 9. Destructuring function parameters:
 *
 * Object destructuring can be used directly in function
 * parameters, allowing specific properties to be extracted
 * from an object passed as an argument.
 *
 * function displayPerson({ name, age }) {
 *     console.log(name);
 *     console.log(age);
 * }
 *
 * const person = {
 *     name: 'John',
 *     age: 30
 * };
 *
 * displayPerson(person);
 *
 * Output:
 *
 * John
 * 30
 *
 * 10. Destructuring function return values:
 *
 * When a function returns an object, destructuring can be used
 * to assign its properties directly to individual variables.
 *
 * function getPerson() {
 *     return {
 *         name: 'John',
 *         age: 30
 *     };
 * }
 *
 * const { name, age } = getPerson();
 *
 * console.log(name); // John
 * console.log(age);  // 30
 *
 * 11. Destructuring with computed property names:
 *
 * Square brackets can be used to extract a property whose
 * name is determined dynamically.
 *
 * const property = 'name';
 *
 * const person = {
 *     name: 'John',
 *     age: 30
 * };
 *
 * const { [property]: value } = person;
 *
 * console.log(value); // John
 *
 * 12. Reference values and destructuring:
 *
 * Object destructuring does not perform a deep copy.
 * When an extracted property contains an object or an array,
 * the new variable refers to the same underlying object or array.
 *
 * const person = {
 *     name: 'John',
 *     address: {
 *         city: 'Fortaleza'
 *     }
 * };
 *
 * const { address } = person;
 *
 * address.city = 'Maracanau';
 *
 * console.log(person.address.city); // Maracanau
 *
 * In summary, object destructuring simplifies variable assignment,
 * reduces repetitive code, and improves readability.
 *
 * Unlike array destructuring, object destructuring uses property
 * names rather than element positions. It also supports variable
 * renaming, default values, rest properties, nested structures,
 * computed property names, and function parameters.
 *
 * Destructuring does not modify the original object by itself
 * and does not create a deep copy of its reference values.
 *
 * ////////////////////////////////////////////////////////////////////
 *
 * ATRIBUIÇÃO VIA DESESTRUTURAÇÃO EM OBJETOS NO JAVASCRIPT
 *
 * A desestruturação de objetos é um recurso introduzido no
 * ECMAScript 2015 (ES6) que permite extrair valores das propriedades
 * de objetos e atribuí-los a variáveis individuais de maneira
 * concisa e legível.
 *
 * Diferentemente da desestruturação de arrays, que extrai valores
 * de acordo com suas posições, a desestruturação de objetos extrai
 * valores de acordo com os nomes de suas propriedades. Portanto,
 * a ordem das propriedades não importa.
 *
 * 1. Desestruturação básica:
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * const { nome, sobrenome, idade } = pessoa;
 *
 * console.log(nome);      // João
 * console.log(sobrenome); // Silva
 * console.log(idade);     // 30
 *
 * Por padrão, as variáveis possuem os mesmos nomes das
 * propriedades correspondentes do objeto.
 *
 * 2. Extraindo propriedades específicas:
 *
 * Não é necessário extrair todas as propriedades de um objeto.
 * Apenas as propriedades necessárias podem ser selecionadas.
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30
 * };
 *
 * const { nome, idade } = pessoa;
 *
 * console.log(nome);  // João
 * console.log(idade); // 30
 *
 * 3. Renomeando variáveis:
 *
 * Uma propriedade pode ser atribuída a uma variável com um
 * nome diferente utilizando a sintaxe de dois-pontos (:).
 *
 * const pessoa = {
 *     nome: 'João',
 *     idade: 30
 * };
 *
 * const { nome: primeiroNome, idade: idadePessoa } = pessoa;
 *
 * console.log(primeiroNome); // João
 * console.log(idadePessoa);  // 30
 *
 * Os nomes das propriedades originais permanecem inalterados.
 *
 * 4. Valores padrão:
 *
 * Valores padrão podem ser atribuídos quando uma propriedade
 * não existe ou quando seu valor é undefined.
 *
 * const pessoa = {
 *     nome: 'João'
 * };
 *
 * const { nome, idade = 18 } = pessoa;
 *
 * console.log(nome);  // João
 * console.log(idade); // 18
 *
 * Os valores padrão não são aplicados quando o valor da
 * propriedade é null.
 *
 * 5. Combinando renomeação de variáveis e valores padrão:
 *
 * É possível renomear uma variável e atribuir um valor
 * padrão simultaneamente.
 *
 * const pessoa = {
 *     nome: 'João'
 * };
 *
 * const {
 *     nome: primeiroNome,
 *     idade: idadePessoa = 18
 * } = pessoa;
 *
 * console.log(primeiroNome); // João
 * console.log(idadePessoa);  // 18
 *
 * 6. Utilizando o operador rest (...):
 *
 * A sintaxe rest permite agrupar as propriedades próprias
 * enumeráveis restantes de um objeto em um novo objeto.
 *
 * A sintaxe rest para objetos foi introduzida no ECMAScript
 * 2018 (ES9). A propriedade rest deve ser posicionada no
 * final do padrão de desestruturação.
 *
 * const pessoa = {
 *     nome: 'João',
 *     sobrenome: 'Silva',
 *     idade: 30,
 *     pais: 'Brasil'
 * };
 *
 * const { nome, ...restantes } = pessoa;
 *
 * console.log(nome);      // João
 * console.log(restantes); // { sobrenome: 'Silva', idade: 30,
 *                         //   pais: 'Brasil' }
 *
 * 7. Desestruturação de objetos aninhados:
 *
 * A desestruturação também pode ser utilizada para extrair
 * propriedades de objetos aninhados, ou seja, objetos que
 * estão contidos em outros objetos.
 *
 * const pessoa = {
 *     nome: 'João',
 *     endereco: {
 *         rua: 'Rua Principal',
 *         numero: 100,
 *         cidade: 'Fortaleza'
 *     }
 * };
 *
 * const {
 *     nome,
 *     endereco: { rua, numero, cidade }
 * } = pessoa;
 *
 * console.log(nome);   // João
 * console.log(rua);    // Rua Principal
 * console.log(numero); // 100
 * console.log(cidade); // Fortaleza
 *
 * Nesse exemplo, a variável endereco não é criada.
 * Apenas suas propriedades selecionadas são atribuídas
 * às respectivas variáveis.
 *
 * 8. Atribuição a variáveis previamente declaradas:
 *
 * A desestruturação de objetos pode ser utilizada com variáveis
 * que já foram declaradas, desde que permitam reatribuição.
 *
 * let nome, idade;
 *
 * const pessoa = {
 *     nome: 'João',
 *     idade: 30
 * };
 *
 * ({ nome, idade } = pessoa);
 *
 * console.log(nome);  // João
 * console.log(idade); // 30
 *
 * Os parênteses são necessários nesse caso porque, sem eles,
 * o JavaScript interpretaria a chave de abertura como o
 * início de um bloco de código.
 *
 * 9. Desestruturação de parâmetros de funções:
 *
 * A desestruturação de objetos pode ser utilizada diretamente
 * nos parâmetros de funções, permitindo extrair propriedades
 * específicas de um objeto passado como argumento.
 *
 * function exibirPessoa({ nome, idade }) {
 *     console.log(nome);
 *     console.log(idade);
 * }
 *
 * const pessoa = {
 *     nome: 'João',
 *     idade: 30
 * };
 *
 * exibirPessoa(pessoa);
 *
 * Saída:
 *
 * João
 * 30
 *
 * 10. Desestruturação de valores retornados por funções:
 *
 * Quando uma função retorna um objeto, a desestruturação
 * pode ser utilizada para atribuir suas propriedades
 * diretamente a variáveis individuais.
 *
 * function obterPessoa() {
 *     return {
 *         nome: 'João',
 *         idade: 30
 *     };
 * }
 *
 * const { nome, idade } = obterPessoa();
 *
 * console.log(nome);  // João
 * console.log(idade); // 30
 *
 * 11. Desestruturação com nomes de propriedades computados:
 *
 * Os colchetes podem ser utilizados para extrair uma propriedade
 * cujo nome é determinado dinamicamente.
 *
 * const propriedade = 'nome';
 *
 * const pessoa = {
 *     nome: 'João',
 *     idade: 30
 * };
 *
 * const { [propriedade]: valor } = pessoa;
 *
 * console.log(valor); // João
 *
 * 12. Valores por referência e desestruturação:
 *
 * A desestruturação de objetos não realiza uma cópia profunda
 * (deep copy).
 *
 * Quando uma propriedade extraída contém um objeto ou um array,
 * a nova variável referencia o mesmo objeto ou array original.
 *
 * const pessoa = {
 *     nome: 'João',
 *     endereco: {
 *         cidade: 'Fortaleza'
 *     }
 * };
 *
 * const { endereco } = pessoa;
 *
 * endereco.cidade = 'Maracanaú';
 *
 * console.log(pessoa.endereco.cidade); // Maracanaú
 *
 * Em resumo, a desestruturação de objetos simplifica a atribuição
 * de valores a variáveis, reduz a repetição de código e melhora
 * a legibilidade.
 *
 * Diferentemente da desestruturação de arrays, a desestruturação
 * de objetos utiliza os nomes das propriedades em vez das posições
 * dos elementos. Ela também oferece suporte à renomeação de
 * variáveis, valores padrão, propriedades rest, estruturas
 * aninhadas, nomes de propriedades computados e parâmetros
 * de funções.
 *
 * A desestruturação, por si só, não modifica o objeto original
 * e não realiza uma cópia profunda dos seus valores por referência.
 */


// const person = {
//     name: 'Luiz',
//     surname: 'Miranda',
//     age: 30,
//     address: {
//         street: 'Brazil Avenue',
//         number: 320,
//     }
// };

// //  console.log(person);  // => { name: 'Luiz', surname: 'Miranda', age: 30,
// // address: { street: 'Brazil Avenue', number: 320 } }

// // console.log(person.name);  // => Luiz
// // const name = person.name;
// // console.log(name);  // => Luiz


// const {name, surname, age} = person; // => Object destructuring assignment
// console.log(name);  // => Luiz
// console.log(surname);  // => Miranda
// console.log(age);  // => 30

///////////////////////////////////////////////////////////////////////

// const person = {
//     // name: 'Luiz',
//     surname: 'Miranda',
//     age: 30,
//     address: {
//         street: 'Brazil Avenue',
//         number: 320,
//     }
// };


// // const {name, surname, age} = person; // => Object destructuring assignment
// // console.log(name);  // => undefined
// // console.log(surname);  // => Miranda
// // console.log(age);  // => 30

// const {name='Unknow', surname, age} = person; // => Object destructuring assignment
// console.log(name);     // => Unknown  // => Default value is used when the property does not exist
// console.log(surname);  // => Miranda
// console.log(age);      // => 30


///////////////////////////////////////////////////////////////////////

// const person = {
//     name: 'Luiz',
//     surname: 'Miranda',
//     age: 30,
//     address: {
//         street: 'Brazil Avenue',
//         number: 320,
//     }
// };


// // const {name, surname, age} = person; // => Object destructuring assignment
// // console.log(name);  // => undefined
// // console.log(surname);  // => Miranda
// // console.log(age);  // => 30

// const {name: n = 'Unknow', surname, age} = person; // => Object destructuring assignment
// console.log(n);        // => Luiz  // => Default value is not used when the property exists
// console.log(surname);  // => Miranda
// console.log(age);      // => 30


///////////////////////////////////////////////////////////////////////

// const person = {
//     name: 'Luiz',
//     surname: 'Miranda',
//     age: 30,
//     address: {
//         street: 'Brazil Avenue',
//         number: 320,
//     }
// };


// const {address: {street, number}, address} = person; // => Object destructuring assignment
// console.log(street, number);  // => Brazil Avenue 320
// console.log(address);  // => { street: 'Brazil Avenue', number: 320 }

// const {
//     address: {street: s = 'Unknown', number: n},
//     address
//     } = person; // => Object destructuring assignment
// console.log(s, n);  // => Brazil Avenue 320
// console.log(address);  // => { street: 'Brazil Avenue', number: 320 }


///////////////////////////////////////////////////////////////////////

const person = {
    name: 'Luiz',
    surname: 'Miranda',
    age: 30,
    address: {
        street: 'Brazil Avenue',
        number: 320,
    }
};



// const {name, ...restOfProperties} = person; // => Object destructuring assignment
// console.log(name);              // => Luiz
// console.log(restOfProperties);  // => { surname: 'Miranda', age: 30,
// // address: { street: 'Brazil Avenue', number: 320 } }

const {name, surname, ...restOfProperties} = person; // => Object destructuring assignment
console.log(name);              // => Luiz
console.log(surname);           // => Miranda
console.log(restOfProperties);  // => { age: 30, address: { street: 'Brazil Avenue', number: 320 } }
