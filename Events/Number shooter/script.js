let container = document.querySelector('.container');
let NumberCircle = 50;
let timerValue = document.querySelector('.timerValue');
let targetValue = document.querySelector('.targetValue');
let scoreValue = document.querySelector('.scoreValue');
let timer = 60

restartGame()
function restartGame() {
  timerReset();
  startTimer();
  generateTarget()
  generateNumber()
  scoreValue.innerHTML = 0;
}

function timerReset() {
  timer = 60;
  timerValue.innerHTML = timer;
}
timerReset()

function startTimer() {
  setInterval(() => {
    if (timer <= 0) {
      container.innerHTML = `
    <div>Game Over <button onclick=restartGame()>Reset Game</button></div>`
      return;
    }
    timer--;
    timerValue.innerHTML = timer;
  }, 1000)
}


function generateNumber() {
  container.innerHTML = '';
  for (let i = 1; i < NumberCircle; i++) {
    let divElem = document.createElement('div');
    divElem.className = 'circles';

    divElem.innerHTML = Math.ceil(Math.random() * 10);
    container.append(divElem);
  }
}
generateNumber()

function generateTarget() {
  target = Math.ceil(Math.random() * 10);
  targetValue.innerText = target;
}
generateTarget()

container.addEventListener('click', function (e) {
  if (e.target.className == 'circles') {
    let targetNumber = Number(targetValue.innerText);
    let number = Number(e.target.innerText)
    targetValue.innerHTML = e.target.textContent
    if (targetNumber == number) {
      let sv = Number(scoreValue.innerText);
      sv += 10;
      scoreValue.innerText = sv
    }
    generateTarget()
  }
})