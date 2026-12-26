/*
## Short-circuit evaluation in JavaScript:

**Short-circuit evaluation** in JavaScript is a behavior of logical
operators—specifically **Logical AND (`&&`)**, **Logical OR (`||`)**,
and **Nullish Coalescing (`??`)**—where the second operand is only
evaluated if the first operand is not enough to determine the final
outcome of the expression.

Because JavaScript evaluates expressions from left to right, it stops as
soon as the result is guaranteed, effectively "short-circuiting" the rest
of the operation.

---

### How Each Operator Short-Circuits

* **Logical AND (`&&`):** Stops at the first **falsy** value. Since an
`&&` expression requires all operands to be truthy to succeed, encountering
a single falsy value makes the overall outcome certain. JavaScript immediately
returns that falsy value without looking at anything to its right. If all
values are truthy, it evaluates everything and returns the last value.
* **Logical OR (`||`):** Stops at the first **truthy** value. Since an `||`
expression only needs one truthy operand to succeed, finding one guarantees
the result. JavaScript immediately returns that truthy value and skips the
remaining operands. If all values are falsy, it evaluates everything and returns
the last value.
* **Nullish Coalescing (`??`):** Stops at the first **defined** (non-`null`
and non-`undefined`) value. If the left-hand side is anything other than `null`
or `undefined` (even `0`, `false`, or `""`), JavaScript returns it immediately
without evaluating the right-hand side.

---

### Practical Examples

#### 1. Preventing Errors When Accessing Properties

Short-circuiting is frequently used to safely check if an object exists before
trying to access its properties, avoiding runtime `TypeError` crashes.


const user = null;

// Because `user` is falsy, JavaScript stops at `user` and never attempts
// `user.name`
const userName = user && user.name;
console.log(userName); // null


#### 2. Avoiding Expensive Function Calls

If the right-hand operand is a function call, short-circuiting ensures that
the function only runs when necessary, saving processing time and resources.


function fetchHeavyData() {
  console.log("Fetching data...");
  return { status: "OK" };
}

const cachedData = { status: "Cached" };

// `fetchHeavyData()` is never called because `cachedData` is already
// truthy
const data = cachedData || fetchHeavyData();
console.log(data); // { status: "Cached" }



#### 3. Conditional Execution

Developers often use `&&` as a shorthand `if` statement to trigger an
action only when a condition is met.


const hasPermission = false;

// `deleteFile()` is skipped entirely because `hasPermission` is false
hasPermission && deleteFile();


---

### Important Caveat: Side Effects

Because the right-hand operand might never execute, you should avoid placing
expressions with **side effects** (such as variable increments, state mutations,
or required function calls) on the right side of a short-circuiting operator
unless you explicitly intend for them to be conditional.


let count = 0;

// `count++` never runs because `true || ...` short-circuits immediately
const result = true || count++;

console.log(count); // 0


///////////////////////////////////////////////////////////////////////////////


### Avaliação de Curto - Circuito em JavaScript:

A **avaliação de curto-circuito** (*short-circuit evaluation*) em JavaScript
é um comportamento dos operadores lógicos — especificamente **AND Lógico
(`&&`)**, **OR Lógico (`||`)** e **Coalescência Nula (`??`)** — em que o
segundo operando só é avaliado se o primeiro operando não for suficiente para
determinar o resultado final da expressão.

Como o JavaScript avalia as expressões da esquerda para a direita, ele para
assim que o resultado é garantido, fazendo um "curto-circuito" no restante
da operação.

---

### Como cada operador faz o curto-circuito

* **AND Lógico (`&&`):** Para no primeiro valor **falsy**. Como uma expressão
`&&` exige que todos os operandos sejam truthy para ser bem-sucedida, encontrar
um único valor falsy já torna o resultado geral certo. O JavaScript retorna
imediatamente esse valor falsy sem olhar para nada à sua direita. Se todos os
valores forem truthy, ele avalia tudo e retorna o último valor.
* **OR Lógico (`||`):** Para no primeiro valor **truthy**. Como uma expressão
`||` precisa de apenas um operando truthy para ser bem-sucedida, encontrar um
já garante o resultado. O JavaScript retorna imediatamente esse valor truthy e
ignora os operandos restantes. Se todos os valores forem falsy, ele avalia tudo
e retorna o último valor.
* **Coalescência Nula (`??`):** Para no primeiro valor **definido** (diferente
de `null` e `undefined`). Se o lado esquerdo for qualquer coisa além de `null`
ou `undefined` (mesmo `0`, `false` ou `""`), o JavaScript o retorna imediatamente
sem avaliar o lado direito.

---

### Exemplos Práticos

#### 1. Prevenir erros ao acessar propriedades

O curto-circuito é frequentemente usado para verificar com segurança se um objeto
existe antes de tentar acessar suas propriedades, evitando falhas de `TypeError`
em tempo de execução.


const usuario = null;

// Como `usuario` é falsy, o JavaScript para em `usuario` e nunca tenta
// acessar `usuario.nome`
const nomeUsuario = usuario && usuario.nome;
console.log(nomeUsuario); // null

///////////////////////////////////////////////////////////////////////////////

&& -> false && true -> false "o valor mesmo"
|| -> true && false -> vai retornar "o valor verdadeiro"

#### 2. Evitar chamadas de funções custosas

Se o operando do lado direito for uma chamada de função, o curto-circuito
garante que a função só seja executada quando necessário, economizando
tempo de processamento e recursos.


function buscarDadosPesados() {
  console.log("Buscando dados...");
  return { status: "OK" };
}

const dadosEmCache = { status: "Em cache" };

// `buscarDadosPesados()` nunca é chamada porque `dadosEmCache` já é truthy
const dados = dadosEmCache || buscarDadosPesados();
console.log(dados); // { status: "Em cache" }

///////////////////////////////////////////////////////////////////////////////

&& -> false && true -> false "o valor mesmo"
|| -> true && false -> vai retornar "o valor verdadeiro"

#### 3. Execução condicional

Os desenvolvedores costumam usar o `&&` como uma forma abreviada da instrução
`if` para acionar uma ação apenas quando uma condição for atendida.


const temPermissao = false;

// `excluirArquivo()` é totalmente ignorada porque `temPermissao` é false
temPermissao && excluirArquivo();

///////////////////////////////////////////////////////////////////////////////

&& -> false && true -> false "o valor mesmo"
|| -> true && false -> vai retornar "o valor verdadeiro"

---

### Ressalva Importante: Efeitos Colaterais

Como o operando do lado direito pode nunca ser executado, você deve evitar
colocar expressões com **efeitos colaterais** (como incrementos de variáveis,
mutações de estado ou chamadas de função obrigatórias) no lado direito de um
operador de curto-circuito, a menos que você queira explicitamente que elas
sejam condicionais.


let contagem = 0;

// `contagem++` nunca é executado porque `true || ...` faz o curto-circuito imediatamente
const resultado = true || contagem++;

console.log(contagem); // 0

///////////////////////////////////////////////////////////////////////////////

&& -> false && true -> false "o valor mesmo"
|| -> true && false -> vai retornar "o valor verdadeiro"

Valores falsy (falsy values) -> false, 0, NaN, null, undefined, ''


*/



// console.log('Luiz Otávio' && 0 && 'Maria');        // => 0
// console.log('Luiz Otávio' && true && 'Maria');     // => Maria
// console.log('Luiz Otávio' && true && NaN);         // => NaN

function sayHi() {
    return "Hi";
}

// const excecuteSayHi = false;
// console.log(excecuteSayHi && sayHi());  // => false

// const excecuteSayHi = true;
// console.log(excecuteSayHi && sayHi());   // => Hi

// const excecuteSayHi = undefined;
// console.log(excecuteSayHi && sayHi());   // => undefined

// let excecuteSayHi;
// console.log(excecuteSayHi && sayHi());   // => undefined

////////////////////////////////////////////////////////////////////////

// console.log(0 || false || null || 'Luiz Otávio' || treu);  // = > Luiz Otávio

// const userColor = null;
// const defaultColor = userColor || 'black';
// console.log(defaultColor);  // => black


// const userColor = 'red';
// const defaultColor = userColor || 'black';
// console.log(defaultColor);  // => red


////////////////////////////////////////////////////////////////////////

// const a = 0;
// const b = null;
// const c = 'false';  // it´s a string not-empty
// const d =false;
// const e = NaN;

// console.log(a || b || c || d || e);  // => false

const a = 0;
const b = null;
const c = false;
const d =false;
const e = NaN;

console.log(a || b || 'Joãozinho' || c || d || e);  // => Joãozinho

