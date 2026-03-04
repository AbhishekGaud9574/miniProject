let container = document.querySelector('.container');

container.addEventListener('click', (e) => {
  // if(e.target.className=='container'){ 
  //   e.target.style.textDecoration = 'none'
  // }

  if (e.target.classList.contains('listItems')) {

    e.target.style.textDecoration = 'line-through'
  }
})