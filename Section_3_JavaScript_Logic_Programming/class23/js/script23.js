/*

## Logical operators in JavaScript:

# JavaScript provides four primary logical operators used to combine,
invert, or select values based on their **truthiness**: **AND (`&&`)**,
**OR (`||`)**, **NOT (`!`)**, and **Nullish Coalescing (`??`)**.

Unlike in many other programming languages where logical operators strictly
return booleans (`true` or `false`), JavaScript's `&&`, `||`, and `??`
actually return the **value of one of the operands**.

---

### Truthy and Falsy Values

Before using logical operators, it helps to understand how JavaScript
evaluates non-boolean values:

* **Falsy values** (evaluate to `false`): `false`, `0`, `-0`, `0n` (BigInt zero),
`""` (empty string), `null`, `undefined`, and `NaN`.
* **Truthy values** (evaluate to `true`): Everything else—including `"0"`,
`"false"`, `[]` (empty array), and `{}` (empty object).

---

### 1. Logical AND (`&&`)

Evaluates operands from left to right. It stops and returns the **first falsy**
value it encounters; if all operands are truthy, it returns the **last** one.


console.log(true && true);        // true
console.log(true && false);       // false
console.log("Hello" && 42);       // 42 (both are truthy, returns the last)
console.log(0 && "Hello");        // 0 (first falsy value)



**Common Use Case:** Conditional execution (running code only if a
condition is met).


const isLoggedIn = true;
isLoggedIn && console.log("Welcome back!"); // Logs "Welcome back!"


---

### 2. Logical OR (`||`)

Evaluates operands from left to right. It stops and returns the **first truthy**
value it encounters; if all operands are falsy, it returns the **last** one.


console.log(false || true);       // true
console.log(null || "Guest");     // "Guest" (first truthy value)
console.log(0 || "" || NaN);      // NaN (all falsy, returns the last)



**Common Use Case:** Providing fallback or default values.


const username = "";
const displayName = username || "Anonymous"; // "Anonymous"




### 3. Logical NOT (`!`)

Takes a single operand, converts it to its boolean equivalent, and flips
it. Unlike the other operators, `!` **always** returns a strict boolean
(`true` or `false`).


console.log(!true);               // false
console.log(!0);                  // true (0 is falsy, so !0 is true)
console.log(!"JavaScript");       // false ("JavaScript" is truthy)



**Double NOT (`!!`):** A common idiom used to explicitly convert any value
into its boolean equivalent.


console.log(!!"Hello");           // true
console.log(!!null);              // false



### 4. Nullish Coalescing (`??`)

Works similarly to `||`, except it **only** treats `null` and `undefined`
as "empty" (nullish). Other falsy values like `0`, `false`, or `""` are
preserved.


const count = 0;

console.log(count || 10);         // 10 (|| treats 0 as falsy and falls back)
console.log(count ?? 10);         // 0  (?? sees 0 is not null/undefined, so it keeps 0)
console.log(null ?? "Default");   // "Default"


### Key Concepts to Keep in Mind

* **Short-Circuit Evaluation:** `&&`, `||`, and `??` stop evaluating as
soon as the final result is determined. For example, in `false && doSomething()`,
`doSomething()` will never be called because the first operand already guarantees
the result.
* **Operator Precedence:** `!` has the highest precedence, followed by `&&`, then `
||`. You cannot mix `??` directly with `&&` or `||` without using parentheses `()`
to clarify intent, otherwise JavaScript will throw a `SyntaxError`.
* **Logical Assignment Operators:** Modern JavaScript allows combining logical
operators with assignment:
* `a ||= b` (assigns `b` to `a` if `a` is falsy)
* `a &&= b` (assigns `b` to `a` if `a` is truthy)
* `a ??= b` (assigns `b` to `a` if `a` is `null` or `undefined`)


///////////////////////////////////////////////////////////////////////////////


## Operadores Lógicos em javascript:

O JavaScript oferece quatro operadores lógicos principais usados para
combinar, inverter ou selecionar valores com base em sua **veracidade**
(*truthiness*): **AND (`&&`)**, **OR (`||`)**, **NOT (`!`)** e
**Coalescência Nula (`??`)**.

Diferente de muitas outras linguagens de programação em que os operadores
lógicos retornam estritamente valores booleanos (`true` ou `false`), os
operadores `&&`, `||` e `??` do JavaScript, na verdade, retornam o **valor
de um dos operandos**.

---

### Valores Truthy e Falsy

Antes de usar os operadores lógicos, é útil entender como o JavaScript
avalia valores não booleanos:

* **Valores Falsy** (avaliam para `false`): `false`, `0`, `-0`, `0n` (zero
do tipo BigInt), `""` (string vazia), `null`, `undefined` e `NaN`.
* **Valores Truthy** (avaliam para `true`): Todo o resto — incluindo `"0"`,
`"false"`, `[]` (array vazio) e `{}` (objeto vazio).

---

### 1. AND Lógico (`&&`)

Avalia os operandos da esquerda para a direita. Ele para e retorna o
**primeiro valor falsy** que encontrar; se todos os operandos forem truthy,
retorna o **último**.


console.log(true && true);        // true
console.log(true && false);       // false
console.log("Olá" && 42);         // 42 (ambos são truthy, retorna o último)
console.log(0 && "Olá");          // 0 (primeiro valor falsy)



**Caso de uso comum:** Execução condicional (rodar um código apenas se uma
condição for atendida).


const estaLogado = true;
estaLogado && console.log("Bem-vindo de volta!"); // Exibe "Bem-vindo de volta!"

---

### 2. OR Lógico (`||`)

Avalia os operandos da esquerda para a direita. Ele para e retorna o **primeiro
valor truthy** que encontrar; se todos os operandos forem falsy, retorna o **último**.


console.log(false || true);       // true
console.log(null || "Visitante"); // "Visitante" (primeiro valor truthy)
console.log(0 || "" || NaN);      // NaN (todos falsy, retorna o último)



**Caso de uso comum:** Fornecer valores alternativos ou padrão (*fallback*).


const nomeUsuario = "";
const nomeExibicao = nomeUsuario || "Anônimo"; // "Anônimo"

---

### 3. NOT Lógico (`!`)

Recebe um único operando, converte-o para o seu equivalente booleano e o inverte.
Diferente dos outros operadores, o `!` **sempre** retorna um booleano estrito
(`true` ou `false`).


console.log(!true);               // false
console.log(!0);                  // true (0 é falsy, então !0 é true)
console.log(!"JavaScript");       // false ("JavaScript" é truthy)



**Duplo NOT (`!!`):** Uma expressão comum usada para converter explicitamente
qualquer valor em seu equivalente booleano.


console.log(!!"Olá");             // true
console.log(!!null);              // false

---

### 4. Coalescência Nula (`??`)

Funciona de maneira semelhante ao `||`, exceto pelo fato de que **apenas**
trata `null` e `undefined` como "vazios" (nulos). Outros valores falsy,
como `0`, `false` ou `""`, são preservados.


const contagem = 0;

console.log(contagem || 10);         // 10 (|| trata 0 como falsy e usa o valor padrão)
console.log(contagem ?? 10);         // 0  (?? vê que 0 não é null/undefined, então mantém 0)
console.log(null ?? "Padrão");       // "Padrão"

---

### Conceitos Importantes para Lembrar

* **Avaliação de Curto-Circuito (*Short-Circuit Evaluation*):** Os operadores
`&&`, `||` e `??` param a avaliação assim que o resultado final é determinado.
Por exemplo, em `false && fazerAlgo()`, a função `fazerAlgo()` nunca será chamada
porque o primeiro operando já garante o resultado.
* **Precedência de Operadores:** O `!` tem a maior precedência, seguido por `&&`
e depois por `||`. Você não pode misturar `??` diretamente com `&&` ou `||` sem
usar parênteses `()` para deixar a intenção clara; caso contrário, o JavaScript
lançará um `SyntaxError`.
* **Operadores de Atribuição Lógica:** O JavaScript moderno permite combinar
operadores lógicos com atribuição:
* `a ||= b` (atribui `b` a `a` se `a` for falsy)
* `a &&= b` (atribui `b` a `a` se `a` for truthy)
* `a ??= b` (atribui `b` a `a` se `a` for `null` ou `undefined`)

///////////////////////////////////////////////////////////////////////////////

Operadores Lógicos
&& -> AND -> E -> Todas as expressões precisam ser verdadeiras para retornar true
|| -> OR -> OU -> Apenas uma das expressões precisa ser verdade para retornar true
! -> NOT -> NÃO

*/

// console.log(true && true && true && true);   // => true
// console.log(true && true && false && true);  // => false

// const andExpression = true && true && false && true;
// console.log(andexpression);   // => false

// const andExpression = true && true && true && true;
// console.log(andexpression);   // => true

// const orExpression = true || false;
// console.log(orExpression);   // => true

// const orExpression = false || true;
// console.log(orExpression);   // => true

// const orExpression = false || false || true || false;
// console.log(orExpression);   // => true


////////////////////////////////////////////////////////////////////////

// const user = 'Luiz';
// const password = '123456';


// const userRegistered = user === 'Luiz';
// const passwordCorrect = password === '123456';
// //               true      &&      true
// console.log(userRegistered && passwordCorrect);  // => true

// const userRegistered = user === 'Luiz';
// const passwordCorrect = password === '12345';
//               true      &&     false
// console.log(userRegistered && passwordCorrect);  // => false


////////////////////////////////////////////////////////////////////////


console.log(true);      // => true
console.log(!true);     // => false
console.log(!false);    // => true
console.log(!!true);    // => true
