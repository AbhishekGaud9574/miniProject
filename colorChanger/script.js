let randomBtn = document.querySelector(".randomBtn");
let inputColor = document.querySelector("#inputColor");
let applyBtn = document.querySelector(".applyBtn");
let currentColorValue = document.querySelector(".currentColorValue");
let container = document.querySelector(".container");

const colorChange = (color) => {
  container.style.backgroundColor = color;
  currentColorValue.innerText = color;
}

const colorArray = ['red', 'pink', 'yellow', 'gray', 'orange', 'black', 'white', 'green', 'blue'];

const generateRandomColor = () => {
  let randomNumber = Math.floor(Math.random() * colorArray.length)
  let color = colorArray[randomNumber];
  return color;
}


const handleRandomBtn = () => {
  let color = generateRandomColor();
  colorChange(color)
}
randomBtn.addEventListener('click', handleRandomBtn);



const handleApplyBtn = () => {
  let color = inputColor.value;
  colorChange(color);
}
applyBtn.addEventListener('click', handleApplyBtn);

