/*
# Comparison operator in JavaScript:

In JavaScript, **comparison operators** compare two values and return
either `true` or `false`.

### Equality operators

- `===` — **strictly equal to**. `5 === "5"` returns `false` because one
value is a number and the other is a string.
- `!==` — **strictly unequal to**. `5 !== "5"` returns `true` because
the values have different types.
- `==` — **loosely equal to**. `5 == "5"` returns `true` because JavaScript
converts `"5"` to a number before comparing.
- `!=` — **loosely unequal to**. `5 != "5"` returns `false` because the
values are equal after conversion.

This automatic conversion is called **type coercion**. Use `===` and `!==`
by default to avoid unexpected conversions.

### Relational operators

- `>` — **greater than**. `8 > 5` returns `true`.
- `<` — **less than**. `8 < 5` returns `false`.
- `>=` — **greater than or equal to**. `5 >= 5` returns `true`.
- `<=` — **less than or equal to**. `4 <= 5` returns `true`.

When both operands are strings, JavaScript compares them character by character.
For example, `"10" < "2"` returns `true` because the first character `"1"` comes
before `"2"`. The numeric comparison `10 < 2` returns `false`.


const age = 18;

if (age >= 18) {
  console.log("You are 18 or older.");
}


You can read `age >= 18` aloud as **“age is greater than or equal to eighteen.”**


//////////////////////////////////////////////////////////////////////

# Operadores de comparação:
> maior que
>= maior que ou igual a
< menor que
<= menor que ou igual a
== igualdade (valor)
=== igualdade estrita ( checa valor e tipo)
!= diferente (checa valor)
!== diferente estrito ( checa valor e tipo)

*/


// console.log(10 > 5);  // => true

// const comparison = 10 > 5;
// console.log(comparison);  // => true

// const num1 = 10;
// const num2 = 11;
// const comparison = num1 == num2;
// console.log(comparison);  // => true

const num1 = 10;
const num2 = '10';
// const comparison = num1 == num2;
// console.log(comparison);  // => true
const comparison = num1 === num2;
console.log(comparison);  // => false

