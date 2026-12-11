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


setTimeout(() => {
    console.log("Hello world");
    setTimeout(() => {
        console.log("After 1 second");
    }, 1000)
}, 2000)