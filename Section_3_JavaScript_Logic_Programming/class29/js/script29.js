/*
The Date Object in JavaScript

The Date object is a built-in JavaScript object used to represent,
create, manipulate, compare, and format dates and times.

Internally, a Date object stores a timestamp, which represents the
number of milliseconds elapsed since January 1, 1970, at 00:00:00 UTC.
This reference point is known as the Unix Epoch.

1. Creating Date objects:

The Date constructor can be used in several ways:

new Date();
Creates a Date object representing the current date and time.

new Date(2026, 11, 25);
Creates a Date object representing December 25, 2026, at midnight
in the local time zone.

new Date(2026, 11, 25, 10, 30, 45);
Creates a Date object with a specific year, month, day, hour,
minute, and second in the local time zone.

new Date("2026-12-25T10:30:00");
Creates a Date object from an ISO 8601 date and time string.

new Date(0);
Creates a Date object representing the beginning of the Unix Epoch.

Important: When using numeric arguments in the Date constructor,
months are zero-indexed. January is represented by 0, and December
is represented by 11.

2. Getter methods:

Getter methods are used to retrieve specific components of a date
and time without modifying the original Date object.

getFullYear(): Returns the year with four digits for typical dates.
getMonth(): Returns the month, from 0 to 11.
getDate(): Returns the day of the month, from 1 to 31.
getDay(): Returns the day of the week, from 0 (Sunday) to 6 (Saturday).
getHours(): Returns the hours, from 0 to 23.
getMinutes(): Returns the minutes, from 0 to 59.
getSeconds(): Returns the seconds, from 0 to 59.
getMilliseconds(): Returns the milliseconds, from 0 to 999.
getTime(): Returns the timestamp in milliseconds since the Unix Epoch.
getTimezoneOffset(): Returns the difference, in minutes, between
UTC and local time (UTC minus local time).

Example:

const date = new Date();

console.log(date.getFullYear());
console.log(date.getMonth() + 1);
console.log(date.getDate());

3. Setter methods:

Setter methods are used to modify specific components of an existing
Date object. These methods mutate the original object.

setFullYear(): Changes the year.
setMonth(): Changes the month.
setDate(): Changes the day of the month.
setHours(): Changes the hours.
setMinutes(): Changes the minutes.
setSeconds(): Changes the seconds.
setMilliseconds(): Changes the milliseconds.
setTime(): Changes the timestamp.

Example:

const date = new Date();

date.setFullYear(2030);
date.setMonth(0);
date.setDate(15);

4. Static methods:

Static methods belong directly to the Date constructor and can be
called without creating an instance of the Date object.

Date.now():
Returns the current timestamp in milliseconds.

Date.parse():
Parses a date string and returns its corresponding timestamp.
Returns NaN if the string cannot be parsed.

Date.UTC():
Receives date and time components and returns the corresponding
timestamp, interpreting those components as UTC.

Example:

const timestamp = Date.now();

console.log(timestamp);

5. Formatting dates:

The Date object provides several methods for converting dates
and times into strings.

toString():
Returns a string representation of the date and time in the
local time zone.

toDateString():
Returns a string representation of the date portion.

toTimeString():
Returns a string representation of the time portion.

toISOString():
Returns a string in ISO 8601 format using UTC.

toLocaleString():
Returns a localized string representation of the date and time.

toLocaleDateString():
Returns a localized string representation of the date.

toLocaleTimeString():
Returns a localized string representation of the time.

Example:

const date = new Date();

console.log(date.toLocaleDateString("en-US"));
console.log(date.toLocaleDateString("pt-BR"));
console.log(date.toISOString());

6. Local time and UTC:

JavaScript Date objects store timestamps independently of time zones.
However, most getter and setter methods operate according to the
local time zone of the execution environment.

JavaScript also provides methods that operate directly in UTC,
such as:

getUTCFullYear();
getUTCMonth();
getUTCDate();
getUTCHours();
getUTCMinutes();
getUTCSeconds();
setUTCFullYear();
setUTCHours();

UTC stands for Coordinated Universal Time and is the international
time standard used as a reference for time zones.

7. Comparing dates:

Date objects can be compared using relational operators because
JavaScript converts them into their numeric timestamp values.

Example:

const date1 = new Date(2026, 0, 1);
const date2 = new Date(2026, 11, 25);

console.log(date1 < date2);  // true
console.log(date1 > date2);  // false

However, equality operators such as === compare object references
when both operands are Date objects, rather than their timestamps.

To compare whether two Date objects represent the same instant,
use the getTime() method.

Example:

const date1 = new Date(2026, 0, 1);
const date2 = new Date(2026, 0, 1);

console.log(date1 === date2);                      // false
console.log(date1.getTime() === date2.getTime());  // true

8. Calculating the difference between dates:

Subtracting two Date objects returns the difference between them
in milliseconds.

Example:

const start = new Date("2026-01-01");
const end = new Date("2026-01-10");

const difference = end - start;
const days = difference / (1000 * 60 * 60 * 24);

console.log(days);  // 9

Note that a local calendar day does not always contain exactly
24 hours due to daylight saving time transitions.

9. Invalid dates:

When JavaScript cannot interpret a value as a valid date,
the Date constructor creates an Invalid Date object.

Example:

const date = new Date("invalid");

console.log(date);                          // Invalid Date
console.log(Number.isNaN(date.getTime()));  // true

10. Important characteristics:

- Date is a built-in JavaScript object.
- Date objects are mutable.
- Months are zero-indexed, ranging from 0 to 11.
- Days of the week range from 0 to 6.
- Days of the month range from 1 to 31.
- Timestamps are represented in milliseconds.
- Date objects do not store a specific time zone.
- Getter methods retrieve date and time components.
- Setter methods modify existing Date objects.
- Static methods are called directly from the Date constructor.
- Out-of-range numeric components may automatically overflow
  into other date components.
- ISO 8601 strings are recommended for consistent date parsing.
- ISO date-only strings, such as "2026-12-25", are interpreted
  as UTC, while ISO date-time strings without a time zone offset
  are interpreted as local time.

/////////////////////////////////////////////////////////////////////

* O objeto Date em JavaScript:

O objeto Date é um objeto nativo do JavaScript utilizado para
representar, criar, manipular, comparar e formatar datas e horários.

Internamente, um objeto Date armazena um timestamp (marca temporal),
que representa a quantidade de milissegundos decorridos desde
1º de janeiro de 1970, às 00:00:00 UTC.
Esse ponto de referência é conhecido como Unix Epoch (Época Unix).

1. Criando objetos Date:

O construtor Date pode ser utilizado de diversas maneiras:

new Date();
Cria um objeto Date que representa a data e o horário atuais.

new Date(2026, 11, 25);
Cria um objeto Date que representa 25 de dezembro de 2026,
à meia-noite, no fuso horário local.

new Date(2026, 11, 25, 10, 30, 45);
Cria um objeto Date com ano, mês, dia, hora, minuto e segundo
específicos no fuso horário local.

new Date("2026-12-25T10:30:00");
Cria um objeto Date a partir de uma string de data e horário
no formato ISO 8601.

new Date(0);
Cria um objeto Date que representa o início da Época Unix.

Importante: Ao utilizar argumentos numéricos no construtor Date,
os meses são indexados a partir de zero. Janeiro é representado
por 0, e dezembro é representado por 11.

2. Métodos getters (métodos de acesso):

Os métodos getters são utilizados para obter componentes específicos
de uma data e horário sem modificar o objeto Date original.

getFullYear(): Retorna o ano com quatro dígitos para datas comuns.
getMonth(): Retorna o mês, de 0 a 11.
getDate(): Retorna o dia do mês, de 1 a 31.
getDay(): Retorna o dia da semana, de 0 (domingo) a 6 (sábado).
getHours(): Retorna as horas, de 0 a 23.
getMinutes(): Retorna os minutos, de 0 a 59.
getSeconds(): Retorna os segundos, de 0 a 59.
getMilliseconds(): Retorna os milissegundos, de 0 a 999.
getTime(): Retorna o timestamp em milissegundos desde a Época Unix.
getTimezoneOffset(): Retorna a diferença, em minutos, entre
o horário UTC e o horário local (UTC menos o horário local).

Exemplo:

const date = new Date();

console.log(date.getFullYear());
console.log(date.getMonth() + 1);
console.log(date.getDate());

3. Métodos setters (métodos modificadores):

Os métodos setters são utilizados para modificar componentes
específicos de um objeto Date existente. Esses métodos alteram
o objeto original.

setFullYear(): Altera o ano.
setMonth(): Altera o mês.
setDate(): Altera o dia do mês.
setHours(): Altera as horas.
setMinutes(): Altera os minutos.
setSeconds(): Altera os segundos.
setMilliseconds(): Altera os milissegundos.
setTime(): Altera o timestamp.

Exemplo:

const date = new Date();

date.setFullYear(2030);
date.setMonth(0);
date.setDate(15);

4. Métodos estáticos:

Os métodos estáticos pertencem diretamente ao construtor Date
e podem ser chamados sem a necessidade de criar uma instância
do objeto Date.

Date.now():
Retorna o timestamp atual em milissegundos.

Date.parse():
Interpreta uma string de data e retorna seu timestamp correspondente.
Retorna NaN caso a string não possa ser interpretada.

Date.UTC():
Recebe componentes de data e horário e retorna o timestamp
correspondente, interpretando esses componentes como UTC.

Exemplo:

const timestamp = Date.now();

console.log(timestamp);

5. Formatação de datas:

O objeto Date disponibiliza diversos métodos para converter
datas e horários em strings.

toString():
Retorna uma representação textual da data e do horário
no fuso horário local.

toDateString():
Retorna uma representação textual da parte correspondente à data.

toTimeString():
Retorna uma representação textual da parte correspondente ao horário.

toISOString():
Retorna uma string no formato ISO 8601 utilizando UTC.

toLocaleString():
Retorna uma representação textual da data e do horário de acordo
com as convenções regionais.

toLocaleDateString():
Retorna uma representação textual da data de acordo com as
convenções regionais.

toLocaleTimeString():
Retorna uma representação textual do horário de acordo com as
convenções regionais.

Exemplo:

const date = new Date();

console.log(date.toLocaleDateString("en-US"));
console.log(date.toLocaleDateString("pt-BR"));
console.log(date.toISOString());

6. Horário local e UTC:

Os objetos Date do JavaScript armazenam timestamps independentemente
dos fusos horários. Entretanto, a maioria dos métodos getters e
setters opera de acordo com o fuso horário local do ambiente
de execução.

O JavaScript também disponibiliza métodos que operam diretamente
em UTC, tais como:

getUTCFullYear();
getUTCMonth();
getUTCDate();
getUTCHours();
getUTCMinutes();
getUTCSeconds();
setUTCFullYear();
setUTCHours();

UTC significa Coordinated Universal Time (Tempo Universal Coordenado)
e é o padrão internacional de tempo utilizado como referência
para os fusos horários.

7. Comparação de datas:

Os objetos Date podem ser comparados utilizando operadores
relacionais, pois o JavaScript os converte em seus valores
numéricos de timestamp.

Exemplo:

const date1 = new Date(2026, 0, 1);
const date2 = new Date(2026, 11, 25);

console.log(date1 < date2);  // true
console.log(date1 > date2);  // false

Entretanto, operadores de igualdade, como ===, comparam as
referências dos objetos quando ambos os operandos são objetos
Date, em vez de compararem seus timestamps.

Para verificar se dois objetos Date representam o mesmo instante,
utilize o método getTime().

Exemplo:

const date1 = new Date(2026, 0, 1);
const date2 = new Date(2026, 0, 1);

console.log(date1 === date2);                      // false
console.log(date1.getTime() === date2.getTime());  // true

8. Calculando a diferença entre datas:

A subtração de dois objetos Date retorna a diferença entre eles
em milissegundos.

Exemplo:

const start = new Date("2026-01-01");
const end = new Date("2026-01-10");

const difference = end - start;
const days = difference / (1000 * 60 * 60 * 24);

console.log(days);  // 9

Observe que um dia do calendário local nem sempre possui exatamente
24 horas devido às transições do horário de verão.

9. Datas inválidas:

Quando o JavaScript não consegue interpretar um valor como uma
data válida, o construtor Date cria um objeto Invalid Date.

Exemplo:

const date = new Date("invalid");

console.log(date);                          // Invalid Date
console.log(Number.isNaN(date.getTime()));  // true

10. Características importantes:

- Date é um objeto nativo do JavaScript.
- Os objetos Date são mutáveis.
- Os meses são indexados a partir de zero, variando de 0 a 11.
- Os dias da semana variam de 0 a 6.
- Os dias do mês variam de 1 a 31.
- Os timestamps são representados em milissegundos.
- Os objetos Date não armazenam um fuso horário específico.
- Os métodos getters recuperam componentes de data e horário.
- Os métodos setters modificam objetos Date existentes.
- Os métodos estáticos são chamados diretamente pelo construtor Date.
- Componentes numéricos fora dos intervalos esperados podem ser
  automaticamente ajustados, afetando outros componentes da data.
- Strings no formato ISO 8601 são recomendadas para uma interpretação
  consistente de datas.
- Strings ISO contendo apenas a data, como "2026-12-25", são
  interpretadas como UTC, enquanto strings ISO contendo data e
  horário sem indicação de fuso horário são interpretadas como
  horário local.
*/


// const date = new Date();
// console.log(date);              // => Tue Dec 01 2026 21:24:09 GMT-0300 (Horário Padrão de Brasília)
// console.log(date.toString());   // => 2026-12-02T00:24:09.247Z

// const date = new Date(0);
// console.log(date);                 // => 1970-01-01T00:00:00.000Z
// console.log(date.toString());      // => Wed Dec 31 1969 21:00:00 GMT-0300 (Horário Padrão de Brasília)

// const threeHours = 3 * 60 * 60 * 1000; // 3 hours in milliseconds
// const date = new Date(0 + threeHours);
// console.log(date);                     // => 1970-01-01T03:00:00.000Z
// console.log(date.toString());          // => Wed Dec 31 1969 21:00:00 GMT-0300 (Horário Padrão de Brasília)

// const aDay = 24 * 60 * 60 * 1000;      // 24 hours in milliseconds
// const threeHours = 3 * 60 * 60 * 1000; // 3 hours in milliseconds
// const date = new Date(0 + aDay + threeHours);
// console.log(date);                     // => 1970-01-02T03:00:00.000Z
// console.log(date.toString());          // => Fri Jan 02 1970 00:00:00 GMT-0300 (Horário Padrão de Brasília)

// const date = new Date(2019, 3, 20, 15, 14, 27, 500);
// console.log(date); // => 2019-04-20T18:14:27.500Z

// // const date = new Date('2019-04-20T20:20:59.100');
// const date = new Date('2019-04-20 20:20:59.100');
// console.log(date);                        // => 2019-04-20T23:20:59.100Z
// console.log(date.toDateString());         // => Sat Apr 20 2019
// console.log("Day:", date.getDate());      // => Day: 20
// console.log("Month:", date.getMonth());   // => Month: 3
// console.log("Year:", date.getFullYear()); // => Year: 2019
// console.log("Hour:", date.getHours());      // => Hour: 20
// console.log("Minutes:", date.getMinutes()); // => Minutes: 20
// console.log("Seconds:", date.getSeconds()); // => Seconds: 59
// console.log("Milliseconds:", date.getMilliseconds()); // => Milliseconds: 100
// console.log("Day of the week:", date.getDay()); // => Day of the week: 6

// Note:
// 1) The output of the date and time may vary depending on the local
// time zone of the environment where the code is executed.
// 2) The getMonth() method returns a zero-based index for the month,
// where January is represented by 0 and December is represented by 11.
// 3) The getDay() method returns a zero-based index for the day of the
// week, where Sunday is represented by 0 and Saturday is represented
// by 6.

// console.log(Date.now()); // => 1796343277612 (example output, will vary
//                          // based on current time)


///////////////////////////////////////////////////////////////////

// const date = new Date(1796343277612);
// console.log(date);            // => 2026-12-02T00:14:37.612Z
// console.log(date.toString()); // => Thu Dec 03 2026 21:14:37 GMT-0300 (Horário Padrão de Brasília)


////////////////////////////////////////////////////////////////////

// function formatDate(date) {
//   console.log(date);
// }

// const date = new Date();
// formatDate(date);  // => 2026-12-04T00:18:21.253Z

function addZeroPadding(number) {
  return number > 10 ? number : `0${number}`;
}

function formatDate(date) {
  const day = addZeroPadding(date.getDate());
  const month = addZeroPadding(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = addZeroPadding(date.getHours());
  const minutes = addZeroPadding(date.getMinutes());
  const seconds = addZeroPadding(date.getSeconds());
  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
}

const date = new Date();
const brazilDate = formatDate(date);
console.log(brazilDate)  // => 03/12/2026 21:21:47
