// Objects (Basic):
// const name01 = 'Luiz';
// const surname01 = 'Miranda';
// const age01 = 25;

// const name02 = 'Maria';
// const surname02 = 'Oliveira';
// const age02 = 55;


////////////////////////////////////////////////////////////////////////

// const person01 = {
//     name: 'Luiz',
//     surname: 'Miranda',
//     age: 25
// };

// const person02 = {
//     name: 'Maria',
//     surname: 'Oliveira',
//     age: 55
// };

// console.log(person01.name);       // => Luiz
// console.log(person01.surname);    // => Miranda
// console.log(person01.age);        // => 25

// console.log(person01);            // => { name: 'Luiz', surname:
//                                   // 'Miranda', age: 25 }

////////////////////////////////////////////////////////////////////////


//                    Parameters
// function createPerson(name, surname, age) {
//     return {
//         name: name,
//         surname: surname,
//         age: age
//     };
// }



// //                    Parameters
// function createPerson(name, surname, age) {
//     return {
//         name,
//         surname,
//         age
//     };
// }


//                    Parameters
// function createPerson(name, surname, age) {
//     return {name, surname, age};
// }

// //                              Arguments
// // const person01 = createPerson('Luiz', 'Miranda', 25);
// // console.log(person01);  // => { name: 'Luiz', surname: 'Miranda', age: 25 }


// const person01 = createPerson('Luiz', 'Miranda', 25);
// const person02 = createPerson('Maria', 'Oliveira', 32);
// const person03 = createPerson('João', 'Moreira', 55);
// const person04 = createPerson('Junior', 'Lara', 44);
// const person05 = createPerson('Jean', 'Otávio', 69);

// console.log(person01.name, person02.name);  // => Luiz Maria


////////////////////////////////////////////////////////////////////////

const person01 = {
    name: 'Luiz',
    surname: 'Miranda',
    age: 25,

    speak(){
        // console.log(`${this.name} ${this.surname} is saying hi...`);
        console.log(`My current age is ${this.age} years-old.`);
    },

    increaseAge(){
        this.age++;
    }
};

// person01.speak();  // => Luiz Miranda is saying hi...

// console.log(person01.age);  // => 25
// person01.increaseAge();
// console.log(person01.age);  // => 26


person01.speak();           // => My current age is 25 years-old.
person01.increaseAge();
person01.speak();           // => My current age is 26 years-old.
person01.increaseAge();
person01.speak();           // => My current age is 27 years-old.
person01.increaseAge();
person01.speak();           // => My current age is 28 years-old.



