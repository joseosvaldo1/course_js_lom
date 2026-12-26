/*
 * TERNARY OPERATOR IN JAVASCRIPT
 *
 * The ternary operator, also known as the conditional operator,
 * is a concise way to evaluate a condition and return one of
 * two values depending on whether the condition is truthy or falsy.
 *
 * It is called ternary because it takes three operands.
 * It is the only JavaScript operator that takes three operands.
 *
 *
 * 1. SYNTAX
 *
 * condition ? expressionIfTrue : expressionIfFalse;
 *
 * - condition: An expression evaluated as truthy or falsy.
 * - expressionIfTrue: The expression evaluated if the condition
 *   is truthy.
 * - expressionIfFalse: The expression evaluated if the condition
 *   is falsy.
 *
 *
 * 2. BASIC EXAMPLE
 *
 * const age = 20;
 * const status = age >= 18 ? "Adult" : "Minor";
 *
 * console.log(status); // Adult
 *
 * If the condition age >= 18 evaluates to true, the variable
 * status receives "Adult". Otherwise, it receives "Minor".
 *
 *
 * 3. TERNARY OPERATOR VS. IF...ELSE
 *
 * The ternary operator can replace simple if...else statements.
 *
 * Using if...else:
 *
 * const age = 20;
 * let status;
 *
 * if (age >= 18) {
 *     status = "Adult";
 * } else {
 *     status = "Minor";
 * }
 *
 * Using the ternary operator:
 *
 * const age = 20;
 * const status = age >= 18 ? "Adult" : "Minor";
 *
 * Both approaches produce the same result. However, the ternary
 * operator is an expression that produces a value, whereas
 * if...else is a control flow statement.
 *
 *
 * 4. NESTED TERNARY OPERATORS
 *
 * Ternary operators can be nested to evaluate multiple conditions.
 *
 * const score = 75;
 *
 * const grade = score >= 90 ? "A"
 *             : score >= 70 ? "B"
 *             : score >= 50 ? "C"
 *             : "F";
 *
 * console.log(grade); // B
 *
 * The conditional operator is right-associative, which allows
 * multiple conditional expressions to be chained together.
 *
 * However, excessive nesting can make code difficult to read
 * and maintain.
 *
 *
 * 5. TRUTHY AND FALSY VALUES
 *
 * The condition does not necessarily need to be a Boolean value.
 * JavaScript implicitly converts the condition to a Boolean
 * value to determine which expression should be evaluated.
 *
 * const username = "";
 * const message = username ? "Welcome!" : "Guest";
 *
 * console.log(message); // Guest
 *
 * Since an empty string is falsy, the expression after the
 * colon is evaluated.
 *
 *
 * 6. CONDITIONAL EVALUATION
 *
 * Only one of the two alternative expressions is evaluated.
 * If the condition is truthy, the expression after the question
 * mark is evaluated. Otherwise, the expression after the colon
 * is evaluated.
 *
 *
 * 7. BEST PRACTICES
 *
 * - Use the ternary operator for simple conditional expressions.
 * - Avoid excessive nesting.
 * - Prefer if...else when dealing with complex logic or
 *   multiple statements.
 * - Prioritize readability over conciseness.
 *
 *
 * SUMMARY
 *
 * The ternary operator (?:) provides a compact way to select
 * between two expressions based on a condition. Unlike an
 * if...else statement, it produces a value that can be assigned
 * to a variable, passed as a function argument, or returned
 * from a function.
 */

////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////

/*
 * OPERADOR TERNÁRIO EM JAVASCRIPT
 *
 * O operador ternário, também conhecido como operador condicional,
 * é uma maneira concisa de avaliar uma condição e retornar um
 * de dois valores, dependendo de a condição ser truthy ou falsy.
 *
 * É chamado de ternário porque recebe três operandos.
 * É o único operador em JavaScript que recebe três operandos.
 *
 *
 * 1. SINTAXE
 *
 * condition ? expressionIfTrue : expressionIfFalse;
 *
 * - condition: Uma expressão avaliada como truthy ou falsy.
 * - expressionIfTrue: A expressão avaliada caso a condição
 *   seja truthy.
 * - expressionIfFalse: A expressão avaliada caso a condição
 *   seja falsy.
 *
 *
 * 2. EXEMPLO BÁSICO
 *
 * const age = 20;
 * const status = age >= 18 ? "Adult" : "Minor";
 *
 * console.log(status); // Adult
 *
 * Se a condição age >= 18 for avaliada como verdadeira (true),
 * a variável status receberá "Adult". Caso contrário, receberá
 * "Minor".
 *
 *
 * 3. OPERADOR TERNÁRIO VS. IF...ELSE
 *
 * O operador ternário pode substituir estruturas condicionais
 * if...else simples.
 *
 * Utilizando if...else:
 *
 * const age = 20;
 * let status;
 *
 * if (age >= 18) {
 *     status = "Adult";
 * } else {
 *     status = "Minor";
 * }
 *
 * Utilizando o operador ternário:
 *
 * const age = 20;
 * const status = age >= 18 ? "Adult" : "Minor";
 *
 * Ambas as abordagens produzem o mesmo resultado. Entretanto,
 * o operador ternário é uma expressão (expression) que produz
 * um valor, enquanto if...else é uma instrução de controle
 * de fluxo (control flow statement).
 *
 *
 * 4. OPERADORES TERNÁRIOS ANINHADOS
 *
 * Os operadores ternários podem ser aninhados para avaliar
 * múltiplas condições.
 *
 * const score = 75;
 *
 * const grade = score >= 90 ? "A"
 *             : score >= 70 ? "B"
 *             : score >= 50 ? "C"
 *             : "F";
 *
 * console.log(grade); // B
 *
 * O operador condicional possui associatividade à direita
 * (right-associativity), o que permite encadear múltiplas
 * expressões condicionais.
 *
 * Entretanto, o aninhamento excessivo pode dificultar a
 * leitura e a manutenção do código.
 *
 *
 * 5. VALORES TRUTHY E FALSY
 *
 * A condição não precisa necessariamente ser um valor booleano.
 * O JavaScript converte implicitamente a condição em um valor
 * booleano para determinar qual expressão deve ser avaliada.
 *
 * const username = "";
 * const message = username ? "Welcome!" : "Guest";
 *
 * console.log(message); // Guest
 *
 * Como uma string vazia é um valor falsy, a expressão após
 * os dois-pontos é avaliada.
 *
 *
 * 6. AVALIAÇÃO CONDICIONAL
 *
 * Apenas uma das duas expressões alternativas é avaliada.
 * Se a condição for truthy, a expressão após o ponto de
 * interrogação será avaliada. Caso contrário, a expressão
 * após os dois-pontos será avaliada.
 *
 *
 * 7. BOAS PRÁTICAS
 *
 * - Utilize o operador ternário para expressões condicionais
 *   simples.
 * - Evite o aninhamento excessivo.
 * - Prefira if...else ao lidar com lógicas complexas ou
 *   múltiplas instruções.
 * - Priorize a legibilidade em vez da concisão.
 *
 *
 * RESUMO
 *
 * O operador ternário (?:) fornece uma maneira compacta de
 * selecionar entre duas expressões com base em uma condição.
 * Diferentemente da instrução if...else, ele produz um valor
 * que pode ser atribuído a uma variável, passado como argumento
 * para uma função ou retornado por uma função.
 */

const userScore = 1000;

// if (userScore >= 1000) {
//     console.log("Vip user");
// } else {
//     console.log("Regular user");
// }

const userStatus = userScore >= 1000 ? "Vip user" : "Regular user";


const userColor = null;
// const defaultColor = userColor || "black";
const defaultColor = userColor ? userColor : "pink";

console.log(userStatus, defaultColor);
