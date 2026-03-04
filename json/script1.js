// //callback function
// function getData(data, callback) {
//   setTimeout(() => {
//     console.log(data);
//     if (callback) {
//       callback();
//     }
//   }, 2000)
// }

// getData('1st data', () => {
//   getData('2nd data');
// })


// //promise
// let p1 = new Promise((resolve, reject) => {
//   // resolve({
//   //   name: 'abhishek',
//   // })
//   reject("something went wrong")
// })

// //when data will come then it run
// p1.then((data) => {
//   console.log(data);
// }).catch((err) => {
//   console.log(err);
// })


// // using asyn with promise
// let p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     // resolve({
//     //   name: 'abhishek gaud',
//     // })
//     reject("something went wrong...")
//   }, 3000)
// })
// p2.then((data) => {
//   console.log(data);
// }).catch((err) => {
//   console.log(err);
// })


// function fetchData() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve({
//         name: 'pearl v puri',
//       });
//     }, 3000)
//   })
// }

// function fetchData2() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve({
//         name: 'john doe',
//       });
//     }, 3000)
//   })
// }

// fetchData()
//   .then((data) => {
//     console.log("1st data", data);
//     return fetchData2();
//   })
//   .then((data) => {
//     console.log('2nd data', data);
//     return fetchData();
//   })
//   .then((data) => {
//     console.log('1st data', data);
//   })
//   .catch((err) => {
//     console.log("something went wrong", err);
//   })

//using async function make easy to use promise 
function getData(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        name: 'lakshaya',
        age: 22,
        data
      })
    }, 1000)
  })
}

// async function fetchData() {
//   try {
//     let data1 = await getData(1);
//     console.log(data1);
//     let data2 = await getData(2);
//     console.log(data2);
//     let data3 = await getData(3);
//     console.log(data3);
//     let data4 = await getData(4);
//     console.log(data4);
//   } catch (err) {
//     console.log("something went wrong", err);
//   }
// }
// fetchData()


// invoke function 
(async function () {
  try {
    let data1 = await getData(1);
    console.log(data1);
    let data2 = await getData(2);
    console.log(data2);
    let data3 = await getData(3);
    console.log(data3);
    let data4 = await getData(4);
    console.log(data4);
  } catch (err) {
    console.log("something went wrong", err);
  }
})()
// fetchData()
