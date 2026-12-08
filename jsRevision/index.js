"use strict";
const bodyText = document.querySelector('.bodyText');
console.log("hi, this is from javascript!")

bodyText.textContent = "hi there! i am Utpal, The focused one..."

let x = 7
let arrayOne = [10, 20, 30, "This is", `an`,'Array', "of", `${x} elements.`]
console.log(arrayOne);

const arrayTwo = arrayOne.join(" ");
console.log(arrayTwo)

const numberList = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

// For Each Method 
console.log(numberList.length)
numberList.forEach((e)=> {
    console.log(e)
})


// Map Method
const tripled = numberList.map(num => num * 3)
console.log(tripled.join(", "))

const prices = [100, 200, 300];
const withGST = prices.map(p => {
    return { price: p, gstPrice: p * 1.18 };
});
console.log(withGST);

withGST.forEach((e) => {
    console.log(`The price is ${e.price} and with GST(18%) the price is ${e.gstPrice}.`)
});


// Filter Method
const evenNumbers = numberList.filter(n => {
    return n % 2 == 0;
})
evenNumbers.forEach(e => console.log(e))

const found = evenNumbers.find(n => n > 2);
console.log(found)

const include = evenNumbers.includes(4);
console.log(include)

const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

const count = fruits.reduce((acc, fruit) => {
    console.log(`List: ${fruit}`)
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});


// ## Revision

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