// const { createElement } = require("react");
let containerdiv = document.querySelector('.container');

const createBtn = document.querySelector('.btn');
const gridInput = document.querySelector('.grid-input');


const squareDiv = document.querySelector('.square');

createBtn.addEventListener('click', () => {

    const gridInputValue = parseInt(gridInput.value);
    // containerdiv.innerHTML = ''; // Clear previous grid items
    squareDiv.style.display = 'flex';
    let squareDivsize = 1000;
    squareDiv.style.width = `${squareDivsize}`;

    squareDiv.style.flexWrap = 'wrap';
    for (let i = 0; i < gridInputValue*gridInputValue; i++) {
        let div = document.createElement('div');
        div.classList.add('grid-item');
        const divSize = squareDivsize / gridInputValue;
        div.style = `width: ${divSize}px; height: ${divSize}px; aspect-ratio: 1 / 1;
        border: 1px solid black; background-color:cyan; color: red; 
        margin-right: 0px; box-sizing: border-box;`;
        
        squareDiv.appendChild(div);
        div.addEventListener('mouseover', () => {
            div.style.backgroundColor = 'red';
        });
        div.addEventListener('mouseout', () => {
            div.style.backgroundColor = 'green';
        });

    }
    //  



});



