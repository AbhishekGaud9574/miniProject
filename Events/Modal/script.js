let openBtn = document.querySelector('.openBtn');
let modalContent = document.querySelector('.modalContent')
let modalContainer = document.querySelector('.modalContainer')

openBtn.addEventListener('click', function () {
  modalContainer.style.display = 'flex'
})

modalContainer.addEventListener('click', function (e) {
  if (e.target.className == 'modalContainer') {
    modalContainer.style.display = 'none'
  }
})