"use strict";

// let tableTwoFavorFruitList = ["Mango", "Dragonfruit", "Strawberry", "Blueberry"];


// tableTwoFavorFruitList.forEach( fruit => {
//     // console.log(`${fruit}`);
//     let content = "";
//     content += `
//             <li>${fruit}</li>

//     `;
//     document.querySelector(".fruitList").innerHTML += content;
// });


const fruitListContent = document.querySelector(".fruitList");

let content = "";

const fruits = ["Apple", "Banana", "Orange", "Mango"];

fruits.forEach(fruit => {
  content += `<li>${fruit}</li>`;
});

fruitListContent.innerHTML = content;
