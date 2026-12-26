const elements = [
    {tag: 'p', text: 'Phrase 1'},           // => index: 0
    {tag: 'div', text: 'Phrase 2'},         // => index: 1
    {tag: 'footer', text: 'Phrase 3'},      // => index: 2
    {tag: 'section', text: 'Phrase 4'},     // => index: 3
];

const container = document.querySelector('.container');
const div = document.createElement('div');

for(let i = 0; i < elements.length; i++){
    let {tag, text} = elements[i];
    let createdTag = document.createElement(tag);
    let createdText = document.createTextNode(text);
    createdTag.appendChild(createdText);
    // createdTag.innerHTML = text;
    // createdTag.innerText = text;
    createdTag.appendChild(createdText);

    div.appendChild(createdTag);
}


container.appendChild(div);
