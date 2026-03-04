// let grandParent = document.querySelector('.grandParent');
// let parent = document.querySelector('.parent');
// let child = document.querySelector('.child');

// grandParent.addEventListener('click', function () {
//   console.log("grand parent");
// }, false)
// parent.addEventListener('click', function (e) {
//   console.log("click on parent");
//   console.log(e.target);
//   console.log(e.currentTarget);
//   console.log(e.this);
//   e.stopPropagation()
// }, true)
// child.addEventListener('click', function (e) {
//   console.log("click on child");
//   e.stopPropagation()
// }, true)


let container = document.querySelector(".container");
// container.childNodes.forEach((e) => {
//   e.addEventListener('click',function(){
//     console.log(e.innerText);
//   })
// })

container.addEventListener('click',function(e){
  let targetElem=e.target;
  if(targetElem.className=='box'){
    console.log(targetElem.textContent);
  }
})

