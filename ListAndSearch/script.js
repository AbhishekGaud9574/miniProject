

let searchInput = document.querySelector('#searchInput');
let userContainer = document.querySelector('.userContainer');

const users = [
  {
    profileUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhLxvkiI0Vo4nZ7pfENkUoFJW0yMbWcqkgJw&s",
    name: "John doe",
    email: "john123@gmail.com"
  },
  {
    profileUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXv_ArD2FOOFLLBNeFGouPvh9COKYbFG2QxQ&s",
    name: "Brandon mufalli",
    email: "brandon456@gmail.com"
  },
  {
    profileUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXjJ2C54ia4L5g-61BCAwHQNIL-RCicSHvPw&s",
    name: "Valenci dsouza",
    email: "valenci789@gmail.com"
  },
  {
    profileUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtoakkRpE0nbO7m2Ca4KDuWSGxdGUnrz4Euw&s",
    name: "Michael felix",
    email: "michael254@gmail.com"
  },
]


function renderUsers(arr){
  userContainer.innerHTML='';
  arr.map((obj)=>{
    let {profileUrl,name,email}=obj;
    let divElem=document.createElement('div');
    divElem.className='userItems';
    divElem.innerHTML=`
    <img src=${profileUrl}/>
    <div class="userDetails">
            <h3>${name}</h3>
            <p>${email}</p>
          </div>`
          userContainer.append(divElem)
  })
}
renderUsers(users);

const handleSearch=(e)=>{
  let searchValue=e.target.value;
  let filteredUsers=users.filter(obj=>{
    return (
      obj.name.toLowerCase().includes(searchValue.toLowerCase()) || 
      obj.email.toLowerCase().includes(searchValue.toLowerCase())
    )
  })
  renderUsers(filteredUsers);
}

searchInput.addEventListener('input',handleSearch)























// users.map((obj) => {
//   let { profileUrl, name, email } = obj;
//   let divElem = document.createElement('div');
//   divElem.className = 'userItems';
//   divElem.innerHTML = `
//   <img src=${profileUrl} alt=""/>
//   <div class="userDetails">
//     <h3>${name}</h3>
//     <p>${email}</p>
//   </div>
          
//   `
//   userContainer.append(divElem)
// })

// function renderUsers(arr) {
//   userContainer.innerHTML = ''
//   arr.map((obj) => {
//     let { profileUrl, name, email } = obj;
//     let divElem = document.createElement('div');
//     divElem.className = 'userItems';
//     divElem.innerHTML = `
//   <img src=${profileUrl} alt=""/>
//   <div class="userDetails">
//     <h3>${name}</h3>
//     <p>${email}</p>
//   </div>
//   `
//     userContainer.append(divElem);
//   })
// }
// renderUsers(users);

// const handleSearch = (e) => {
//   let searchValue = e.target.value;
//   let filteredUsers = users.filter(obj => {
//     return (obj.name.toLowerCase().includes(searchValue.toLowerCase()) ||
//       obj.email.toLowerCase().includes(searchValue.toLowerCase()))
//   });
//   renderUsers(filteredUsers)
// }
// searchInput.addEventListener('input', handleSearch);