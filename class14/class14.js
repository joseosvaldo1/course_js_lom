// Mais sobre strings:

// let aString = 'A "text"';
// let aString = "A \"text\"";
// console.log(aString);  // => A "text".


// let aString = "A \\text";
// console.log(aString);


// Strings em JavaScript são indexadas.
//             012345
let aString = "A text";
console.log(aString);
console.log(aString[4]);                            // => x
console.log(aString.charAt(4));                     // => x
console.log(aString.charAt(5));                     // => t
console.log(aString.charAt(6));                     // =>  (empty string)
console.log(aString.concat(' on ','the ', 'page')); // A text on the page
console.log(aString + " on the page");              // A text on the page
console.log(`${aString} on the page`);              // A text on the page
console.log(aString[6]);                            // => undefined
console.log(aString[-1]);                           // => undefined
console.log(aString.indexOf('text'));               // => 2
console.log(aString.indexOf('Text'));               // => -1
console.log(aString.indexOf('A', 3));               // => -1
console.log(aString.indexOf('x', 2));               // => 4
console.log(aString.lastIndexOf('x'));              // => 4
console.log(aString.lastIndexOf('x', 3));           // => -1
console.log(aString.lastIndexOf('t', 3));           // => 2
console.log(aString.match(/[a-z]/g));               // => [ 't', 'e', 'x', 't' ]
console.log(aString.match(/[a-z]/));                // => [ 't', index: 2, input: 'A text', groups: undefined ]
console.log(aString.search(/[a-z]/));               // => 2
console.log(aString.search(/[a-z]/g));              // => 2
console.log(aString.search(/x/));                   // => 4
console.log(aString.replace('A', 'Other'));         // => Other text
console.log(aString.replace(/[A-Z]/, 'Other'));     // => Other text

//indices: 0123456789
aString = "O rato roeu a roupa do rei de Roma.";
console.log(aString.replace(/r/, '#'))      // => O #ato roeu a roupa do rei de Roma
console.log(aString.replace(/r/g, '#'))     // => O #ato #oeu a #oupa do #ei de Roma
console.log(aString.length);                // => 35

// //indices: 0123456789
// aString = "O rato roe";
// console.log(aString.length);

console.log(aString.slice(2, 6));           // => rato
console.log(aString.slice(-3));             // => ma

// console.log(aString.length - 3)                        // 32
console.log(aString.slice(-3));                           // => ma.
console.log(aString.slice(32));                           // => ma.
console.log(aString.slice(-5));                           // => Roma.
console.log(aString.slice(30));                           // => Roma.
console.log(aString.slice(-5, aString.length - 1));       // => Roma
console.log(aString.slice(-5, - 1));                      // => Roma
console.log(aString.substring(aString.length -5));        // => Roma.
console.log(aString.substring(aString.length -5, aString.length -1));  // => Roma.

console.log(aString.split(" "));  // => ['O', 'rato', 'roeu', 'a', 'roupa',
//                                       'do', 'rei',   'de', 'Roma.' ]
console.log(aString.split("r"));  // => [ 'O ', 'ato ', 'oeu a ',
//                                        'oupa do ', 'ei de Roma.' ]

console.log(aString.split(" ", 2));  // => [ 'O', 'rato' ]
console.log(aString.split(" ", 3));  // => [ 'O', 'rato', 'roeu']

console.log(aString.toUpperCase());  // => O RATO ROEU A ROUPA DO REI DE ROMA.
console.log(aString.toLowerCase());  // => o rato roeu a roupa do rei de roma.



















