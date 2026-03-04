// // async function fetchData() {
// //   let response = await fetch("https://jsonplaceholder.typicode.com/users");
// //   console.log(await response.json());
// // }
// // fetchData();


// let addInput = document.querySelector('#addInput');
// let addBtn = document.querySelector('.addBtn')
// let listContainer = document.querySelector('.listContainer');



// let API = "https://68d3a7c2214be68f8c66abe0.mockapi.io/api/v1/todos";
// //fetch data
// async function fetchData() {
//   let response = await fetch(API);
//   let data = await response.json();

//   if (data) {
//     listContainer.innerHTML = '';
//     data.forEach(obj => {
//       let divElem = document.createElement('div');
//       divElem.className = 'list';
//       divElem.innerHTML = `
//       <p class="paraText">${obj.text}</p>
//       <input type="text" placeholder="update your task" id="editText" value='${obj.text}'/>
//       <div>
//       <button class="editBtn">Edit</button>
//       <button class="saveBtn">Save</button>
//       <button class="deleteBtn">Delete</button>
//       </div>
//       `

//       //deleteBtn
//       let deleteBtn = divElem.querySelector('.deleteBtn');
//       deleteBtn.addEventListener('click', function () {
//         deleteData(obj.id);
//       })


//       let paraText = divElem.querySelector('.paraText');
//       let editText = divElem.querySelector('#editText');

//       //saveBtn
//       let saveBtn = divElem.querySelector('.saveBtn');
//       saveBtn.addEventListener('click', async function () {
//         let editValue = editText.value;
//         let response = await updateData(obj.id, editValue);
//         if (response.status === 200) {
//           fetchData();
//           editBtn.style.display = 'inline';
//           saveBtn.style.display = 'none';
//           editText.style.display = 'none';
//           paraText.style.display = 'inline';
//         }
//       })

//       // editBtn
//       let editBtn = divElem.querySelector('.editBtn');
//       editBtn.addEventListener('click', function () {
//         saveBtn.style.display = 'inline';
//         editBtn.style.display = 'none';
//         paraText.style.display = 'none';
//         editText.style.display = 'inline';
//       })

//       listContainer.append(divElem)
//     });
//   }
// }
// fetchData();


// addBtn.addEventListener('click', postData);


// //post data
// async function postData() {
//   let value = addInput.value;
//   // console.log(value);

//   let objData = {
//     text: value.trim(),
//   }

//   let response = await fetch(API, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(objData),
//   })
//   if (response.status === 201) {
//     fetchData();
//     addInput.value = '';
//   }
// }



// //update data
// async function updateData(id, value) {

//   let objData = {
//     text: value.trim(),
//   }

//   let response = await fetch(`${API}/${id}`, {
//     method: 'PUT',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(objData),
//   })
//   return response;
// }



// //delete data
// async function deleteData(id) {
//   let response = await fetch(`${API}/${id}`, {
//     method: 'DELETE',
//   })
//   if (response.status === 200) {
//     // alert("data is deleted successfully!");
//     fetchData();
//   }
// }


