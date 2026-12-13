"use strict";
// const bodyText = document.querySelector('.bodyText');
// console.log("hi, this is from javascript!")

// bodyText.textContent = "hi there! i am Utpal, The focused one..."

// let x = 7
// let arrayOne = [10, 20, 30, "This is", `an`,'Array', "of", `${x} elements.`]
// console.log(arrayOne);

// const arrayTwo = arrayOne.join(" ");
// console.log(arrayTwo)

// const numberList = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

// // For Each Method 
// console.log(numberList.length)
// numberList.forEach((e)=> {
//     console.log(e)
// })


// // Map Method
// const tripled = numberList.map(num => num * 3)
// console.log(tripled.join(", "))

// const prices = [100, 200, 300];
// const withGST = prices.map(p => {
//     return { price: p, gstPrice: p * 1.18 };
// });
// console.log(withGST);

// withGST.forEach((e) => {
//     console.log(`The price is ${e.price} and with GST(18%) the price is ${e.gstPrice}.`)
// });


// // Filter Method
// const evenNumbers = numberList.filter(n => {
//     return n % 2 == 0;
// })
// evenNumbers.forEach(e => console.log(e))

// const found = evenNumbers.find(n => n > 2);
// console.log(found)

// const include = evenNumbers.includes(4);
// console.log(include)

// console.log(numberList)
// console.log(...numberList)


// // Objects
// var name = "Utkrisht"
// const person = {
//     name: "Utpal",
//     age: 19,
//     Skills: ["HTML", "CSS", "Javascript", "React.js", "Express.js"],
//     Course: "BE CSE (Fullstack Development)",
//     greet: () => {
//         console.log(`Hello ${this.name}.`);
//     }
// }
// console.log(person.Skills.join(" — "))
// person.greet();


// // JSON
// let user = {
//     name: "Utpal",
//     age: 21
// };

// // Convert object into JSON
// let data = JSON.stringify(user);

// console.log(data)

// // Backend receives JSON and parses it
// let receivedData = JSON.parse(data);

// console.log(receivedData);



// (() => {console.log("Hello")})() //IIFE


// // ## Revision

// let x = 100;
// console.log(x);

// x = 200;
// console.log(x)

// {
//     let y = 300
//     console.log(`Inside block: ${y}`);

//     y = 500;
//     console.log(y);
// }

// let y = 400;
// console.log(y)

// {
//     console.log(y)
//     y = 1000
// }

// console.log(y)


// // # Class and Object 

// class Student {
//     constructor(name = "Utpal", grade =12){
//         this.Sname = name;
//         this.grade = grade;
//     }

//     attendance() {
//         console.log(`${this.Sname} is present in ${this.grade}.`)
//     }
// }

// class studentDetails extends Student {
//     constructor(phone, age = 19){
//         super();
//         this.phone = phone;
//         this.age = age;
//     }

//     forDetails() {
//         console.log(`The student is ${this.age} years old and student's Phone number is ${this.phone} of ${this.Sname}.`)
//     }

//     attendance() {
//         super.attendance();
//         console.log("This is another function")
//     }
// }

// const student1 = new Student(undefined, "University")
// student1.attendance()

// const student2 = new studentDetails(8709819911, undefined)
// student2.forDetails()
// student2.attendance()


// // # Asynchronous JavaScript


// setTimeout(() => {
//     console.log("Hello world");
//     setTimeout(() => {
//         console.log("After 1 second");
//     }, 1000)
// }, 2000)


// // Promises
// const talk = true;
// const love = true;
// const reason = true;

// function one() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (talk == true) {
//                 resolve("I am talking to my hubby")
//             }
//             else reject("Statement not found")
//         }, 2000)
//     })
// }

// function two() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (love == true) {
//                 resolve("He is so much lovable...")
//             }
//             else reject("Statement not found")
//         }, 3000)
//     })
// }

// function three() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (reason == true) {
//                 resolve("Because he looks like a teddy bear")
//             }
//             else reject("Statement not found")
//         }, 1000)
//     })
// }

// one().then(data => console.log(data))
//      .catch(err => console.log(err))
//      .then(() => two())
//      .then(data => console.log(data))
//      .catch(err => console.log(err))
//      .then(() => three())
//      .then(data => console.log(data))
//      .catch(err => console.log(err))


// // Async Await

// const talkH = true;
// const talkW = false;

// function one() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (talkH == true) {
//                 resolve("I am talking to my hubby")
//             }
//             else reject("Statement not found")
//         }, 6000)
//     })
// }

// function two() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (talkW == true) {
//                 resolve("I am talking to my wifey")
//             }
//             else reject("Statement not found")
//         }, 2000)
//     })
// }

// async function getData() {
//     try {
//         const hubby = await one();
//         console.log(hubby)

//         const wifey = await two();
//         console.log(wifey)
//     }

//     catch (err){
//         console.log(err)
//     }
// }

// getData();

// (async function getUserData() {
//     console.log("Data is fetching")
//     try {
//         let raw = await fetch('https://randomuser.me/api/');
//         console.log(`The api gave status: ${raw.status}.`)
//         console.log(`The request was ${raw.type} type.`)
//         let data = await raw.json()
//         console.log("Data fetched successfully")
//         console.log(data);
//         console.log(data?.info?.version);
//         console.log("This is the data of the person: ");
//         console.log(`The name of the person is ${data?.results[0]?.name?.title} ${data?.results[0]?.name?.first} ${data?.results[0]?.name?.last} and ${data?.results[0]?.gender === "female" ? "She" : "He" } is a ${data?.results[0]?.gender} and lives in ${data?.results[0]?.location?.street?.name}, ${data?.results[0]?.location?.city}, ${data?.results[0]?.location?.state}, ${data?.results[0]?.location?.country}.`)
//     }

//     catch (error) {
//         console.log(`This is error: ${error}`)
//     }
// })()


// //Events and event handling
// const input = document.querySelectorAll("input");
// const submitbtn = document.querySelector(".submitbtn");

// input.forEach((field) => field.addEventListener('click', () => {
//     console.log("You clicked it once!!")
// }))

// input.forEach((field) => field.addEventListener('dblclick', () => {
//     console.log("You clicked it twice!!")
// }))

// input.forEach((field) => field.addEventListener('mouseleave', () => {
//     console.log("You left the field!")
// }))

// input.forEach((field) => field.addEventListener('change', (event) => {
//     console.log(event.target.value)
// }))


function createMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5));
console.log(triple(3));