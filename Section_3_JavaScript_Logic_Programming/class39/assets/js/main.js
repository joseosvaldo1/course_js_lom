const paragraphs = document.querySelector('.paragraphs');
const ps = paragraphs.querySelectorAll('p');

const bodyStyles = getComputedStyle(document.body);
const bodyBackgroundColor = bodyStyles.backgroundColor;

console.log(bodyBackgroundColor);

for(const p of ps){
   p.style.backgroundColor = bodyBackgroundColor;
   p.style.color="#FFFFFF";
}


