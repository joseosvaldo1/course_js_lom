/*
SWITCH CASE IN JAVASCRIPT

The switch statement is a conditional control flow structure that allows
different blocks of code to be executed based on the value of an
expression.

It is an alternative to multiple if...else if...else statements,
especially when the same expression needs to be compared against
several specific values.

1. SYNTAX

switch (expression) {
    case value1:
        // Block of code
        break;

    case value2:
        // Block of code
        break;

    default:
        // Default block of code
}

2. SWITCH COMPONENTS

- switch: evaluates an expression whose result will be compared with
  the values specified in the case clauses.

- case: defines a value to be compared with the result of the
  expression. If the values are strictly equal, the corresponding
  block of code is executed.

- break: terminates the execution of the switch statement, preventing
  subsequent blocks of code from being executed.

- default: defines a block of code that is executed when none of the
  case values match the result of the expression. It is optional.

3. PRACTICAL EXAMPLE

const day = 2;

switch (day) {
    case 1:
        console.log("Sunday");
        break;

    case 2:
        console.log("Monday");
        break;

    case 3:
        console.log("Tuesday");
        break;

    default:
        console.log("Invalid day");
}

Output:
Monday

4. STRICT EQUALITY

The switch statement uses strict equality comparison (===) to compare
the result of the expression with the values of the case clauses.

This means that both the value and the data type are considered,
without performing implicit type conversion (type coercion).

Example:

const number = "1";

switch (number) {
    case 1:
        console.log("Number");
        break;

    case "1":
        console.log("String");
        break;
}

Output:
String

5. FALL-THROUGH

When the break statement is omitted, execution continues through
subsequent blocks of code, regardless of whether their case values
match the result of the expression.

This behavior is known as fall-through.

Example:

const number = 1;

switch (number) {
    case 1:
        console.log("One");

    case 2:
        console.log("Two");

    case 3:
        console.log("Three");
        break;
}

Output:
One
Two
Three

6. GROUPING CASES

The fall-through behavior can be intentionally used to group multiple
case clauses that should execute the same block of code.

Example:

const day = "Saturday";

switch (day) {
    case "Saturday":
    case "Sunday":
        console.log("Weekend");
        break;

    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
        console.log("Weekday");
        break;

    default:
        console.log("Invalid day");
}

Output:
Weekend

7. SWITCH VS. IF...ELSE

The switch statement is generally more suitable when the same
expression needs to be compared against several specific values.

On the other hand, the if...else statement is generally more suitable
when evaluating complex conditions, ranges of values, relational
operators, or logical operators.

8. MAIN CHARACTERISTICS

- It is a conditional control flow structure.
- It uses strict equality comparison (===).
- It supports multiple case clauses.
- The break statement is optional.
- The default clause is optional.
- It allows multiple case clauses to be grouped.
- It supports a behavior known as fall-through.
- It can improve code readability and organization when compared
  to multiple if...else if statements.


///////////////////////////////////////////////////////////////////////


SWITCH CASE EM JAVASCRIPT

A instrução switch é uma estrutura de controle de fluxo condicional
que permite executar diferentes blocos de código com base no valor
de uma expressão.

É uma alternativa à utilização de múltiplas estruturas
if...else if...else, especialmente quando uma mesma expressão
precisa ser comparada com diversos valores específicos.

1. SINTAXE

switch (expression) {
    case value1:
        // Bloco de código
        break;

    case value2:
        // Bloco de código
        break;

    default:
        // Bloco de código padrão
}

2. COMPONENTES DO SWITCH

- switch: avalia uma expressão cujo resultado será comparado com
  os valores especificados nas cláusulas case.

- case: define um valor a ser comparado com o resultado da expressão.
  Caso os valores sejam estritamente iguais, o bloco de código
  correspondente será executado.

- break: encerra a execução da instrução switch, impedindo que os
  blocos de código subsequentes sejam executados.

- default: define um bloco de código que será executado quando nenhum
  dos valores das cláusulas case corresponder ao resultado da
  expressão. Sua utilização é opcional.

3. EXEMPLO PRÁTICO

const day = 2;

switch (day) {
    case 1:
        console.log("Sunday");
        break;

    case 2:
        console.log("Monday");
        break;

    case 3:
        console.log("Tuesday");
        break;

    default:
        console.log("Invalid day");
}

Saída:
Monday

4. IGUALDADE ESTRITA (STRICT EQUALITY)

A instrução switch utiliza a comparação de igualdade estrita (===)
para comparar o resultado da expressão com os valores das cláusulas
case.

Isso significa que tanto o valor quanto o tipo de dado são
considerados, sem realizar conversão implícita de tipos
(type coercion).

Exemplo:

const number = "1";

switch (number) {
    case 1:
        console.log("Number");
        break;

    case "1":
        console.log("String");
        break;
}

Saída:
String

5. FALL-THROUGH

Quando a instrução break é omitida, a execução continua nos blocos
de código subsequentes, independentemente de os valores das cláusulas
case corresponderem ou não ao resultado da expressão.

Esse comportamento é conhecido como fall-through.

Exemplo:

const number = 1;

switch (number) {
    case 1:
        console.log("One");

    case 2:
        console.log("Two");

    case 3:
        console.log("Three");
        break;
}

Saída:
One
Two
Three

6. AGRUPAMENTO DE CASES

O comportamento fall-through pode ser utilizado intencionalmente
para agrupar múltiplas cláusulas case que devem executar o mesmo
bloco de código.

Exemplo:

const day = "Saturday";

switch (day) {
    case "Saturday":
    case "Sunday":
        console.log("Weekend");
        break;

    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
        console.log("Weekday");
        break;

    default:
        console.log("Invalid day");
}

Saída:
Weekend

7. SWITCH VS. IF...ELSE

A instrução switch é geralmente mais adequada quando uma mesma
expressão precisa ser comparada com diversos valores específicos.

Por outro lado, a instrução if...else é geralmente mais adequada
quando precisamos avaliar condições complexas, intervalos de valores,
operadores relacionais ou operadores lógicos.

8. PRINCIPAIS CARACTERÍSTICAS

- É uma estrutura de controle de fluxo condicional.
- Utiliza comparação de igualdade estrita (===).
- Suporta múltiplas cláusulas case.
- A instrução break é opcional.
- A cláusula default é opcional.
- Permite o agrupamento de múltiplas cláusulas case.
- Possui um comportamento conhecido como fall-through.
- Pode melhorar a legibilidade e a organização do código quando
  comparada a múltiplas instruções if...else if.
*/

const date = new Date("1987-04-21 00:00:00");
let dayOfWeek = date.getDay();



// if (dayOfWeek === 0) {
//     dayOfWeekName = "Sunday";
// }   else if (dayOfWeek === 1) {
//     dayOfWeekName = "Monday";
// }   else if (dayOfWeek === 2) {
//     dayOfWeekName = "Tuesday";
// }   else if (dayOfWeek === 3) {
//     dayOfWeekName = "Wednesday";
// }   else if (dayOfWeek === 4) {
//     dayOfWeekName = "Thursday";
// }   else if (dayOfWeek === 5) {
//     dayOfWeekName = "Friday";
// }   else if (dayOfWeek === 6) {
//     dayOfWeekName = "Saturday";
// }   else {
//     dayOfWeekName = "Invalid day";
// };

function getDayOfWeekName(dayOfWeek) {
    let dayOfWeekName;
    switch (dayOfWeek) {
        case 0:
            dayOfWeekName = "Sunday";
            return dayOfWeekName;
        case 1:
            dayOfWeekName = "Monday";
            return dayOfWeekName;
        case 2:
            dayOfWeekName = "Tuesday";
            return dayOfWeekName;
        case 3:
            dayOfWeekName = "Wednesday";
            return dayOfWeekName;
        case 4:
            dayOfWeekName = "Thursday";
            return dayOfWeekName;
        case 5:
            dayOfWeekName = "Friday";
            return dayOfWeekName;
        case 6:
            dayOfWeekName = "Saturday";
            return dayOfWeekName;
        default:
            dayOfWeekName = "Invalid day";
            return dayOfWeekName;
    }

}

let dayOfWeekName = getDayOfWeekName(dayOfWeek);

console.log("Day of the week:", dayOfWeek);  // => Day of the week: 2
console.log("Day of the week name:",  dayOfWeekName);  // => Day of the week name: Tuesday


//////////////////////////////////////////////////////////////////////


