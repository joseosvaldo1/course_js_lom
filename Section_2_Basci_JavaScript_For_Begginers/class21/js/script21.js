
function myEscope() {
    const form = document.querySelector(".form");
    const result = document.querySelector(".result");

    const people = [];

    // form.onsubmit = function(event){
    //     event.preventDefault();

    //     alert(1);
    //     console.log("It was send!")
    // };

    // let counter = 1;
    // function receiveEventForm(event){
    //     event.preventDefault();
    //     console.log(`Form was not send! ${counter}`);
    //     counter++;
    // }

    function receiveEventForm(event) {
        event.preventDefault();

        const name = form.querySelector('.name');
        const surname = form.querySelector('.surname');
        const weight = form.querySelector('.weight');
        const height = form.querySelector('.height');

        // function createPerson(name, surname, weight, height) {
        //     return { name, surname, weight, height };
        // }

        // const person = createPerson(name, surname, weight, height);

        // people.push(person);

        // console.log(people);

        // result.innerHTML += `
        //     <p>${person.name} ${person.surname}
        //     ${person.weight} ${person.height}</p>
        // `;


        people.push({
            name: name.value,
            surname: surname.value,
            weight: weight.value,
            height: height.value
        });

        console.log(people);

        result.innerHTML += `<p>${name.value}, ${surname.value}, ` +
        `${weight.value}, ${height.value}</p>`;

    }

    form.addEventListener('submit', receiveEventForm);
}

myEscope();
