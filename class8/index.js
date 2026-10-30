// Exercise:
/*
${name} ${surname} is ${age} years old, weighs ${weight} kilos, is ${height} m tall,
and his BMI is ${bmi}. He was born in
 ${birthYear}.
*/

/////////////////////////////////////////////////////////

// const name = 'Luiz Otavio';
// const surname = 'Miranda';
// const age = 30;
// const weight = 84;
// const height = 1.8;
// let bmi = weight / (height ** 2);
// let currentYear = 2024;
// let birthYear = currentYear - age;

// let userInfo = `${name} ${surname} is ${age} years old, weighs ${weight}
// kilos, is ${height} m tall, and his BMI is ${bmi}. He was born in
// ${birthYear}.`;

// console.log(userInfo);

//////////////////////////////////////////////////////////

const nome = 'Luiz Otávio';
const sobrenome = 'Miranda';
const idade = 30;
const peso = 84;
const alturaEmM = 1.80; // Corrigido para metros (ao invés de cm)
let indiceMassaCorporal; // peso / (altura * altura)
let anoNascimento;

indiceMassaCorporal = peso / (alturaEmM ** 2);
anoNascimento = 2024 - idade;

// console.log(nome, sobrenome, 'is', idade, 'years old, weighs', peso);
// console.log('kilos, is', alturaEmM, 'm tall, and his BMI(IMC) is');
// console.log(indiceMassaCorporal, '. He was born in', anoNascimento, '.');

// console.log(nome + ' ' + sobrenome + ' ' + 'is ' + idade + ' y ears old, weighs ' + peso);
// console.log('kilos, is ' + alturaEmM + ' m tall, and his BMI (IMC) is ' + indiceMassaCorporal + '.');
// console.log('He was born in ' + anoNascimento + '.');

// Template String:
console.log(`${nome} ${sobrenome} is ${idade} years old, weighs ${peso} kilos, is `);
console.log(`${alturaEmM} m tall, and his BMI (IMC) is ${indiceMassaCorporal}.`);
console.log(`He was born in ${anoNascimento}.`);
