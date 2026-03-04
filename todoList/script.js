let addInput = document.querySelector('#addInput');
let listContainer = document.querySelector(".listContainer");
let addBtn = document.querySelector('.addBtn');

let list = []

function renderList(arr) {
  listContainer.innerHTML = '';
  arr.map((obj) => {
    let divElem = document.createElement('div');
    divElem.className = 'list';
    divElem.innerHTML = `
    <p>${obj.text}</p>
  `
    let btnElem = document.createElement('button');
    btnElem.innerText = '❌';
    divElem.appendChild(btnElem);
    divElem.onclick = () => {
      handleDeleteList(obj.id)
    }
    listContainer.append(divElem);
  })
}
renderList(list)

const handleAddList = () => {
  if (addInput.value == "") {
    alert("please enter something to add");
  } else {
    let obj = {
      id: Date.now(),
      text: addInput.value
    }
    list.unshift(obj);
    renderList(list)
    addInput.value = '';
  }
}
addBtn.addEventListener('click', handleAddList);

function handleDeleteList(id) {
  let filteredList = list.filter((obj) => {
    return obj.id !== id;
  })
  list = filteredList;
  renderList(filteredList)
}
