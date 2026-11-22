// Arrays (Basic):

// index:     012345678910
const name = "Luiz Otávio";
console.log(name[0]);  // => L

// index:          0         1        2
const students = ['Luiz', 'Maria', 'João'];
console.log(students);                   // => ['Luiz', 'Maria', 'João']
console.log(typeof students);            // => object
console.log(students instanceof Array);  // => true




// index:          0         1        2               3       4
// const students = ['Luiz', 'Maria', 'João'];   //  Luiza,  Eduardo
// console.log(students);              // => ['Luiz', 'Maria', 'João']

// students.push('Luiza');    // Add new element at the end of the array
// students.push('Eduardo');  // Add new element at the end of the array
// console.log(students);     // => ['Luiz', 'Maria', 'João', 'Luiza', 'Eduardo']

// console.log(students.slice(0, 3));  // => ['Luiz', 'Maria', 'João']
// console.log(students.slice(0, -1));  // => ['Luiz', 'Maria', 'João', 'Luiza']
// console.log(students.slice(0, -2));  // => ['Luiz', 'Maria', 'João']



///////////////////////////////////////////////////////////////////////


// const students = ['Luiz', 'Maria', 'João'];
// console.log(students);  // => ['Luiz', 'Maria', 'João']
// delete students[1];     // Delete the second element of the array
// console.log(students);  // => ['Luiz', <1 empty item>, 'João']


///////////////////////////////////////////////////////////////////////


// const students = ['Luiz', 'Maria', 'João'];
// console.log(students);              // => ['Luiz', 'Maria', 'João']
// const removed = students.shift();  // Remove the first element of the array
// console.log(removed);               // => 'Luiz'
// console.log(students);              // => ['Maria', 'João']


///////////////////////////////////////////////////////////////////////


// const students = ['Luiz', 'Maria', 'João'];
// console.log(students);              // => ['Luiz', 'Maria', 'João']
// const removed = students.pop();  // Remove the last element of the array
// console.log(removed);               // => 'João'
// console.log(students);              // => ['Luiz', 'Maria']

///////////////////////////////////////////////////////////////////////


// const students = ['Luiz', 'Maria', 'João'];
// console.log(students);              // => ['Luiz', 'Maria', 'João']
// students.unshift('Luiza');  // Add new element at the beginning of the array
// students.unshift('Fabio');  // Add new element at the beginning of the array
// students.unshift('Luana');  // Add new element at the beginning of the array
// console.log(students);   // => ['Luana', 'Fabio', 'Luiza', 'Luiz', 'Maria', 'João']


///////////////////////////////////////////////////////////////////////


// const students = ['Luiz', 'Maria', 'João'];
// console.log(students);              // => ['Luiz', 'Maria', 'João']

// students.push('Luiza');  // Add new element at the end of the array
// students.push('Fabio');  // Add new element at the end of the array
// students.push('Luana');  // Add new element at the end of the array
// console.log(students);   // => ['Luiz', 'Maria', 'João', 'Luiza', 'Fabio', 'Luana']



///////////////////////////////////////////////////////////////////////


// const students = ['Luiz', 'Maria', 'João'];
// console.log(students);                // => ['Luiz', 'Maria', 'João']
// console.log(students.length);         // => 3

// students[students.length] = 'Luiza';  // Add new element at the end of the array
// students[students.length] = 'Fabio';  // Add new element at the end of the array
// students[students.length] = 'Luana';  // Add new element at the end of the array
// console.log(students);                // => ['Luiz', 'Maria', 'João', 'Luiza', 'Fabio', 'Luana']
// console.log(students.length);         // => 6




///////////////////////////////////////////////////////////////////////


// const students = ['Luiz', 'Maria', 'João'];
// students[0] = 'Eduardo';  // Change the value of the first element of the array
// students[3] = 'Luiza';    // Add new element at the end of the array
// console.log(students);    // => ['Eduardo', 'Maria', 'João', 'Luiza']


///////////////////////////////////////////////////////////////////////

// const students = ['Luiz', 'Maria', 'João'];
// console.log(students);     // => ['Luiz', 'Maria', 'João']
// console.log(students[0]);  // => Luiz
// console.log(students[1]);  // => Maria
// console.log(students[2]);  // => João

