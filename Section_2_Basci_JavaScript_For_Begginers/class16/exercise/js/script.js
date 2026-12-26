// let number = prompt("Enter a number: ");
// number = Number(number);

const number = Number(prompt("Enter a number: "));
const numberTitle = document.getElementById("number-title");
const text = document.getElementById("text");

// numberTitle.textContent = number;
numberTitle.innerHTML = number;
text.innerHTML = '';
text.innerHTML += `<p>The square root of ${number} is: <b>${number ** (0.5)}</b></p>`;
text.innerHTML += `<p>The ${number} is integer: <b>${Number.isInteger(number)}</b></p>`;
text.innerHTML += `<p>The ${number} is NaN: <b>${isNaN(number)}</b></p>`;
text.innerHTML += `<p>The ${number} is finite: <b>${Number.isFinite(number)}</b></p>`;
text.innerHTML += `<p>Rounding the number ${number} up: <b>${Math.ceil(number)}</b></p>`;
text.innerHTML += `<p>Rounding the number ${number} down: <b>${Math.floor(number)}</b></p>`;
text.innerHTML += `<p>The number ${number} with two decimal places: <b>${number.toFixed(2)}</b></p>`;
