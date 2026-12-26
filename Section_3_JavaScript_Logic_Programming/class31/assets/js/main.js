// const h1 = document.querySelector('.container h1');
// const date = new Date();

// function getDayOfWeekName(dayOfWeek) {
//     let dayOfWeekName;
//     switch (dayOfWeek) {
//         case 0:
//             dayOfWeekName = "Sunday";
//             return dayOfWeekName;
//         case 1:
//             dayOfWeekName = "Monday";
//             return dayOfWeekName;
//         case 2:
//             dayOfWeekName = "Tuesday";
//             return dayOfWeekName;
//         case 3:
//             dayOfWeekName = "Wednesday";
//             return dayOfWeekName;
//         case 4:
//             dayOfWeekName = "Thursday";
//             return dayOfWeekName;
//         case 5:
//             dayOfWeekName = "Friday";
//             return dayOfWeekName;
//         case 6:
//             dayOfWeekName = "Saturday";
//             return dayOfWeekName;
//         default:
//             dayOfWeekName = "Invalid day";
//             return dayOfWeekName;
//     }

// }

// function getMonthName(month) {
//     let monthName;
//     switch (month) {
//         case 0:
//             monthName = "January";
//             return monthName;
//         case 1:
//             monthName = "February";
//             return monthName;
//         case 2:
//             monthName = "March";
//             return monthName;
//         case 3:
//             monthName = "April";
//             return monthName;
//         case 4:
//             monthName = "May";
//             return monthName;
//         case 5:
//             monthName = "June";
//             return monthName;
//         case 6:
//             monthName = "July";
//             return monthName;
//         case 7:
//             monthName = "August";
//             return monthName;
//         case 8:
//             monthName = "September";
//             return monthName;
//         case 9:
//             monthName = "October";
//             return monthName;
//         case 10:
//             monthName = "November";
//             return monthName;
//         case 11:
//             monthName = "December";
//             return monthName;
//         default:
//             monthName = "Invalid month";
//             return monthName;
//     }
// }

// function formatDate(date) {
//     const dayOfWeek = date.getDay();
//     const month = date.getMonth();
//     const dayOfMonth = date.getDate();
//     const year = date.getFullYear();
//     return (
//         `${getDayOfWeekName(dayOfWeek)}, ${dayOfMonth} of ${getMonthName(month)}
//         of ${year} ${date.getHours().toString().padStart(2, '0')}:
//         ${date.getMinutes().toString().padStart(2, '0')}`
//     );
// }

// h1.innerHTML = formatDate(date);


//////////////////////////////////////////////////////////////////////
// const h1 = document.querySelector('.container h1');
// const date = new Date();
// const options = {
//     dateStyle: 'full',
// };

// h1.innerHTML = date.toLocaleDateString('pt-BR', options);


///////////////////////////////////////////////////////////////////////

// const h1 = document.querySelector('.container h1');
// const date = new Date();
// const options = {
//     dateStyle: 'full',
//     timeStyle: 'short',
// };

// h1.innerHTML = date.toLocaleString('pt-BR', options);


////////////////////////////////////////////////////////////////////////

const h1 = document.querySelector('.container h1');
const date = new Date();

h1.innerHTML = date.toLocaleString('pt-BR', {dateStyle: 'full', timeStyle: 'short'});



