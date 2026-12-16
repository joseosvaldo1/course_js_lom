/**
# if, else if and else - part I:

* Between 0 - 11  => Our system should say "Good Morning!"
* Between 12 - 17 => Our system should say "Good Afternoon!"
* Between 17 - 23 => Our system should say "Good Evening!"

# if - it can be used alone.
# Whenever we use an 'else', there should be an 'if' before it.
# We can have several 'else if' statements in the conditional check.
# We can only have a single final 'else' in the conditional check.
# We can create conditions without the "else if", using just "if" and
"else".

*/


// const hour = 50;

// if (hour >= 0 && hour <= 11){
//     console.log("Good Morning!");
// } else if (hour >=12 && hour <= 17) {
//     console.log("Good Afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//     console.log("Good Evening!");
// } else {
//     console.log("Hello!");
// }


////////////////////////////////////////////////////////////////////////

const haveMoney = true;

if(haveMoney){
    console.log("I'm going to leave the house ");
} else {
    console.log("I'm not going to leave the house");
}
