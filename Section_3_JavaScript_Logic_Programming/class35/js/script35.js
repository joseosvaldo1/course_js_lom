/**
 * CLASSIC FOR LOOP IN JAVASCRIPT
 *
 * The classic for loop is a control flow structure that allows
 * a block of code to be executed repeatedly as long as a
 * specified condition evaluates to true.
 *
 * It is particularly useful when the number of iterations is
 * known in advance or when it is necessary to iterate over
 * arrays using their indexes.
 *
 * 1. Basic syntax:
 *
 * for (initialization; condition; update) {
 *     // Code to be executed
 * }
 *
 * The classic for loop consists of three main expressions:
 *
 * - Initialization: executed only once, before the first
 *   iteration. It is commonly used to declare and initialize
 *   a counter variable.
 *
 * - Condition: evaluated before each iteration. If the
 *   condition evaluates to true, the loop body is executed.
 *   If it evaluates to false, the loop terminates.
 *
 * - Update: executed after each normal iteration of the loop
 *   body. It is commonly used to increment or decrement
 *   the counter variable.
 *
 * 2. Basic example:
 *
 * for (let i = 0; i < 5; i++) {
 *     console.log(i);
 * }
 *
 * Output:
 *
 * 0
 * 1
 * 2
 * 3
 * 4
 *
 * In this example, the variable i starts at zero, the loop
 * continues while i is less than five, and i is incremented
 * by one after each iteration.
 *
 * 3. Execution flow:
 *
 * The classic for loop follows this execution sequence:
 *
 * a) Execute the initialization expression.
 * b) Evaluate the condition.
 * c) If the condition is true, execute the loop body.
 * d) Execute the update expression.
 * e) Return to step b.
 * f) If the condition is false, terminate the loop.
 *
 * 4. Incrementing by different values:
 *
 * The counter variable does not necessarily need to be
 * incremented by one.
 *
 * for (let i = 0; i <= 10; i += 2) {
 *     console.log(i);
 * }
 *
 * Output:
 *
 * 0
 * 2
 * 4
 * 6
 * 8
 * 10
 *
 * 5. Decrementing the counter:
 *
 * The classic for loop can also execute iterations in
 * descending order.
 *
 * for (let i = 5; i >= 0; i--) {
 *     console.log(i);
 * }
 *
 * Output:
 *
 * 5
 * 4
 * 3
 * 2
 * 1
 * 0
 *
 * 6. Iterating over arrays:
 *
 * One of the most common uses of the classic for loop is
 * accessing array elements through their indexes.
 *
 * const fruits = ['Apple', 'Banana', 'Orange'];
 *
 * for (let i = 0; i < fruits.length; i++) {
 *     console.log(fruits[i]);
 * }
 *
 * Output:
 *
 * Apple
 * Banana
 * Orange
 *
 * Since JavaScript arrays use zero-based indexing, the first
 * element is located at index zero and the last element is
 * located at index array.length - 1.
 *
 * 7. Iterating over arrays in reverse order:
 *
 * The classic for loop allows an array to be traversed
 * from its last element to its first element.
 *
 * const fruits = ['Apple', 'Banana', 'Orange'];
 *
 * for (let i = fruits.length - 1; i >= 0; i--) {
 *     console.log(fruits[i]);
 * }
 *
 * Output:
 *
 * Orange
 * Banana
 * Apple
 *
 * 8. Using the break statement:
 *
 * The break statement immediately terminates the loop,
 * regardless of whether its condition is still true.
 *
 * for (let i = 0; i < 10; i++) {
 *     if (i === 5) {
 *         break;
 *     }
 *
 *     console.log(i);
 * }
 *
 * Output:
 *
 * 0
 * 1
 * 2
 * 3
 * 4
 *
 * When i becomes equal to five, the loop is terminated.
 *
 * 9. Using the continue statement:
 *
 * The continue statement skips the remaining instructions
 * of the current iteration and proceeds to the update
 * expression before evaluating the condition again.
 *
 * for (let i = 0; i < 5; i++) {
 *     if (i === 2) {
 *         continue;
 *     }
 *
 *     console.log(i);
 * }
 *
 * Output:
 *
 * 0
 * 1
 * 3
 * 4
 *
 * Unlike break, continue does not terminate the entire loop.
 *
 * 10. Nested for loops:
 *
 * A for loop can be placed inside another for loop.
 * This structure is known as a nested loop.
 *
 * Nested loops are commonly used to process matrices,
 * multidimensional arrays, and combinations of values.
 *
 * for (let i = 0; i < 2; i++) {
 *     for (let j = 0; j < 3; j++) {
 *         console.log(`i = ${i}, j = ${j}`);
 *     }
 * }
 *
 * Output:
 *
 * i = 0, j = 0
 * i = 0, j = 1
 * i = 0, j = 2
 * i = 1, j = 0
 * i = 1, j = 1
 * i = 1, j = 2
 *
 * For each iteration of the outer loop, the inner loop
 * executes all of its iterations in this example.
 *
 * 11. Using multiple counter variables:
 *
 * The classic for loop allows multiple variables to be
 * initialized and updated simultaneously.
 *
 * for (let i = 0, j = 5; i < j; i++, j--) {
 *     console.log(`i = ${i}, j = ${j}`);
 * }
 *
 * Output:
 *
 * i = 0, j = 5
 * i = 1, j = 4
 * i = 2, j = 3
 *
 * 12. Omitting expressions:
 *
 * All three expressions of the classic for loop are optional.
 * However, the two semicolons must always be present.
 *
 * let i = 0;
 *
 * for (; i < 5;) {
 *     console.log(i);
 *     i++;
 * }
 *
 * In this example, initialization occurs outside the loop,
 * and the counter is updated inside the loop body.
 *
 * 13. Infinite loops:
 *
 * When the condition expression is omitted, the loop
 * behaves as if the condition were always true.
 *
 * for (;;) {
 *     console.log('Infinite loop');
 * }
 *
 * Infinite loops must be used carefully because they can
 * block the JavaScript execution thread.
 *
 * A break statement can be used to provide an exit condition.
 *
 * let i = 0;
 *
 * for (;;) {
 *     if (i === 5) {
 *         break;
 *     }
 *
 *     console.log(i);
 *     i++;
 * }
 *
 * 14. Variable scope: let versus var:
 *
 * When the counter variable is declared using let, it is
 * restricted to the scope of the for loop.
 *
 * for (let i = 0; i < 3; i++) {
 *     console.log(i);
 * }
 *
 * console.log(i); // ReferenceError
 *
 * When the counter variable is declared using var, it is
 * not restricted to the block scope of the loop.
 *
 * for (var j = 0; j < 3; j++) {
 *     console.log(j);
 * }
 *
 * console.log(j); // 3
 *
 * Using let is generally recommended because it provides
 * block scope and helps prevent unintended access to the
 * counter variable outside the loop.
 *
 * 15. Common mistakes:
 *
 * - Using <= instead of < when iterating over an entire array.
 *
 * - Forgetting to increment or decrement the counter variable.
 *
 * - Defining a condition that never becomes false.
 *
 * - Accessing array indexes outside their valid range.
 *
 * - Accidentally placing a semicolon immediately after the
 *   for statement, creating an empty loop body.
 *
 * 16. Classic for versus other iteration structures:
 *
 * JavaScript provides several ways to perform iterations:
 *
 * - Classic for: provides explicit control over initialization,
 *   condition, update, and element indexes.
 *
 * - for...of: iterates over the values of iterable objects,
 *   such as arrays and strings.
 *
 * - for...in: iterates over enumerable string property keys,
 *   including inherited enumerable properties.
 *
 * - forEach(): executes a callback function for each existing
 *   element of an array.
 *
 * - while: repeats a block of code while a condition is true.
 *
 * - do...while: executes a block of code at least once before
 *   evaluating its condition.
 *
 * In summary, the classic for loop is a flexible iteration
 * structure that provides explicit control over the execution
 * of repetitive operations.
 *
 * It is especially useful when working with counters, array
 * indexes, reverse iteration, custom increments, nested loops,
 * and situations that require precise control over iterations.
 *
 * ////////////////////////////////////////////////////////////////////
 *
 * LAÇO DE REPETIÇÃO FOR CLÁSSICO NO JAVASCRIPT
 *
 * O laço for clássico é uma estrutura de controle de fluxo
 * que permite executar repetidamente um bloco de código
 * enquanto uma determinada condição for avaliada como verdadeira.
 *
 * Ele é particularmente útil quando a quantidade de iterações
 * é conhecida antecipadamente ou quando é necessário percorrer
 * arrays utilizando seus índices.
 *
 * 1. Sintaxe básica:
 *
 * for (inicialização; condição; atualização) {
 *     // Código a ser executado
 * }
 *
 * O laço for clássico é composto por três expressões principais:
 *
 * - Inicialização: executada apenas uma vez, antes da primeira
 *   iteração. É normalmente utilizada para declarar e inicializar
 *   uma variável contadora.
 *
 * - Condição: avaliada antes de cada iteração. Se a condição
 *   for avaliada como verdadeira, o corpo do laço será executado.
 *   Se for avaliada como falsa, o laço será encerrado.
 *
 * - Atualização: executada após cada iteração normal do corpo
 *   do laço. É normalmente utilizada para incrementar ou
 *   decrementar a variável contadora.
 *
 * 2. Exemplo básico:
 *
 * for (let i = 0; i < 5; i++) {
 *     console.log(i);
 * }
 *
 * Saída:
 *
 * 0
 * 1
 * 2
 * 3
 * 4
 *
 * Nesse exemplo, a variável i começa em zero, o laço continua
 * enquanto i for menor que cinco e i é incrementado em uma
 * unidade após cada iteração.
 *
 * 3. Fluxo de execução:
 *
 * O laço for clássico segue a seguinte sequência de execução:
 *
 * a) Executa a expressão de inicialização.
 * b) Avalia a condição.
 * c) Se a condição for verdadeira, executa o corpo do laço.
 * d) Executa a expressão de atualização.
 * e) Retorna à etapa b.
 * f) Se a condição for falsa, encerra o laço.
 *
 * 4. Incrementando com diferentes valores:
 *
 * A variável contadora não precisa necessariamente ser
 * incrementada em uma unidade.
 *
 * for (let i = 0; i <= 10; i += 2) {
 *     console.log(i);
 * }
 *
 * Saída:
 *
 * 0
 * 2
 * 4
 * 6
 * 8
 * 10
 *
 * 5. Decrementando o contador:
 *
 * O laço for clássico também permite executar iterações
 * em ordem decrescente.
 *
 * for (let i = 5; i >= 0; i--) {
 *     console.log(i);
 * }
 *
 * Saída:
 *
 * 5
 * 4
 * 3
 * 2
 * 1
 * 0
 *
 * 6. Percorrendo arrays:
 *
 * Uma das utilizações mais comuns do laço for clássico é
 * acessar os elementos de um array por meio de seus índices.
 *
 * const frutas = ['Maçã', 'Banana', 'Laranja'];
 *
 * for (let i = 0; i < frutas.length; i++) {
 *     console.log(frutas[i]);
 * }
 *
 * Saída:
 *
 * Maçã
 * Banana
 * Laranja
 *
 * Como os arrays em JavaScript possuem indexação iniciada
 * em zero, o primeiro elemento está localizado no índice
 * zero e o último elemento está localizado no índice
 * array.length - 1.
 *
 * 7. Percorrendo arrays em ordem inversa:
 *
 * O laço for clássico permite percorrer um array desde
 * seu último elemento até seu primeiro elemento.
 *
 * const frutas = ['Maçã', 'Banana', 'Laranja'];
 *
 * for (let i = frutas.length - 1; i >= 0; i--) {
 *     console.log(frutas[i]);
 * }
 *
 * Saída:
 *
 * Laranja
 * Banana
 * Maçã
 *
 * 8. Utilizando a instrução break:
 *
 * A instrução break encerra imediatamente o laço de repetição,
 * independentemente de sua condição ainda ser verdadeira.
 *
 * for (let i = 0; i < 10; i++) {
 *     if (i === 5) {
 *         break;
 *     }
 *
 *     console.log(i);
 * }
 *
 * Saída:
 *
 * 0
 * 1
 * 2
 * 3
 * 4
 *
 * Quando i se torna igual a cinco, o laço é encerrado.
 *
 * 9. Utilizando a instrução continue:
 *
 * A instrução continue ignora as instruções restantes da
 * iteração atual e prossegue para a expressão de atualização
 * antes de avaliar novamente a condição.
 *
 * for (let i = 0; i < 5; i++) {
 *     if (i === 2) {
 *         continue;
 *     }
 *
 *     console.log(i);
 * }
 *
 * Saída:
 *
 * 0
 * 1
 * 3
 * 4
 *
 * Diferentemente de break, continue não encerra todo o laço.
 *
 * 10. Laços for aninhados:
 *
 * Um laço for pode ser colocado dentro de outro laço for.
 * Essa estrutura é conhecida como laço aninhado (nested loop).
 *
 * Laços aninhados são normalmente utilizados para processar
 * matrizes, arrays multidimensionais e combinações de valores.
 *
 * for (let i = 0; i < 2; i++) {
 *     for (let j = 0; j < 3; j++) {
 *         console.log(`i = ${i}, j = ${j}`);
 *     }
 * }
 *
 * Saída:
 *
 * i = 0, j = 0
 * i = 0, j = 1
 * i = 0, j = 2
 * i = 1, j = 0
 * i = 1, j = 1
 * i = 1, j = 2
 *
 * Para cada iteração do laço externo, o laço interno
 * executa todas as suas iterações nesse exemplo.
 *
 * 11. Utilizando múltiplas variáveis contadoras:
 *
 * O laço for clássico permite inicializar e atualizar
 * múltiplas variáveis simultaneamente.
 *
 * for (let i = 0, j = 5; i < j; i++, j--) {
 *     console.log(`i = ${i}, j = ${j}`);
 * }
 *
 * Saída:
 *
 * i = 0, j = 5
 * i = 1, j = 4
 * i = 2, j = 3
 *
 * 12. Omitindo expressões:
 *
 * Todas as três expressões do laço for clássico são opcionais.
 * Entretanto, os dois pontos e vírgulas devem estar sempre
 * presentes.
 *
 * let i = 0;
 *
 * for (; i < 5;) {
 *     console.log(i);
 *     i++;
 * }
 *
 * Nesse exemplo, a inicialização ocorre fora do laço e a
 * atualização do contador ocorre dentro do corpo do laço.
 *
 * 13. Laços infinitos:
 *
 * Quando a expressão de condição é omitida, o laço se
 * comporta como se a condição fosse sempre verdadeira.
 *
 * for (;;) {
 *     console.log('Laço infinito');
 * }
 *
 * Laços infinitos devem ser utilizados com cuidado, pois
 * podem bloquear a thread de execução do JavaScript.
 *
 * Uma instrução break pode ser utilizada para estabelecer
 * uma condição de saída.
 *
 * let i = 0;
 *
 * for (;;) {
 *     if (i === 5) {
 *         break;
 *     }
 *
 *     console.log(i);
 *     i++;
 * }
 *
 * 14. Escopo de variáveis: let versus var:
 *
 * Quando a variável contadora é declarada utilizando let,
 * ela fica restrita ao escopo do laço for.
 *
 * for (let i = 0; i < 3; i++) {
 *     console.log(i);
 * }
 *
 * console.log(i); // ReferenceError
 *
 * Quando a variável contadora é declarada utilizando var,
 * ela não fica restrita ao escopo de bloco do laço.
 *
 * for (var j = 0; j < 3; j++) {
 *     console.log(j);
 * }
 *
 * console.log(j); // 3
 *
 * A utilização de let é geralmente recomendada, pois fornece
 * escopo de bloco e ajuda a evitar o acesso não intencional
 * à variável contadora fora do laço.
 *
 * 15. Erros comuns:
 *
 * - Utilizar <= em vez de < ao percorrer um array inteiro.
 *
 * - Esquecer de incrementar ou decrementar a variável contadora.
 *
 * - Definir uma condição que nunca se torna falsa.
 *
 * - Acessar índices de arrays fora de seus intervalos válidos.
 *
 * - Colocar acidentalmente um ponto e vírgula imediatamente
 *   após a instrução for, criando um corpo de laço vazio.
 *
 * 16. For clássico versus outras estruturas de iteração:
 *
 * O JavaScript disponibiliza diversas formas de realizar
 * iterações:
 *
 * - For clássico: fornece controle explícito sobre a
 *   inicialização, condição, atualização e índices dos elementos.
 *
 * - for...of: percorre os valores de objetos iteráveis,
 *   como arrays e strings.
 *
 * - for...in: percorre as chaves de propriedades enumeráveis
 *   do tipo string, incluindo propriedades enumeráveis herdadas.
 *
 * - forEach(): executa uma função de callback para cada
 *   elemento existente de um array.
 *
 * - while: repete um bloco de código enquanto uma condição
 *   for verdadeira.
 *
 * - do...while: executa um bloco de código pelo menos uma vez
 *   antes de avaliar sua condição.
 *
 * Em resumo, o laço for clássico é uma estrutura de repetição
 * flexível que fornece controle explícito sobre a execução
 * de operações repetitivas.
 *
 * Ele é especialmente útil quando se trabalha com contadores,
 * índices de arrays, iterações em ordem inversa, incrementos
 * personalizados, laços aninhados e situações que exigem
 * controle preciso sobre as iterações.
 */

// console.log("Line 0");
// console.log("Line 1");
// console.log("Line 2");
// console.log("Line 3");
// console.log("Line 4");
// console.log("Line 5");

// for(let i = 0; i < 6; i++){
//     console.log(`Line ${i}`);
// }

///////////////////////////////////////////////////////////////////////

// for(let i = 0; i < 11; i++){
//     const isEven = i % 2 === 0;
//     console.log(`Number ${i} is ${isEven ? 'even' : 'odd'}`);
// }

///////////////////////////////////////////////////////////////////////

const fruits = ['Apple', 'Pear', 'Grape', 'Pineapple', 'Orange'];

for(let i = 0; i < fruits.length; i++){
    console.log("fruits["  + i + "] = " + fruits[i]);
}
