const arrayOne = ['Utpal', 'Aman', 'Deven', 'Sushant'];
const numArray = [1, 2, 3, 4, 5]
// console.log(arrayOne);

// // Push - add elements at last of the array
// arrayOne.push('Rishabh');
// console.log(arrayOne);

// //  Pop - Delete element from last of the array
// arrayOne.pop();
// console.log(arrayOne);

// // .length - defines the length of the array
// console.log(arrayOne.length);

// // Unshift - add element at starting
// arrayOne.unshift("Utkrisht");
// console.log(arrayOne);

// // Shift - remove element from starting starting
// arrayOne.shift();
// console.log(arrayOne);

// // .join - It adds the array elements and converts it into string
// const joinArray = arrayOne.join();
// console.log(joinArray);

// // Slice - It takes out a copy of given array elements
// const sliceArray = arrayOne.slice(0, 3);
// console.log(sliceArray);
// console.log(arrayOne);

// // Splice - It takes out given array elements, modifies the array
// const spliceArray = arrayOne.splice(1, 2);
// console.log(spliceArray);
// console.log(arrayOne);

// map - it is ued to do operations on all array elements at once
// const mapArray = numArray.map(num => num * num)
// console.log(numArray);
// console.log(mapArray);

// // filter - it is used to return only specific elements which meets the criteria
// const filterArray = numArray.filter(num => num % 2 === 0);
// console.log(numArray);
// console.log(filterArray);

// // find - it is used to return the first matching element from the array
// const findArray = numArray.find(num => num % 2 === 0);
// console.log(numArray);
// console.log(findArray);

// // includes - it returns boolean value of whether a given element is present in the array or not
// console.log(typeof(numArray.includes(7)));

// // reduce - it is used to return 
// const reduceArray = numArray.reduce(
//     (acc, curr) => acc + curr,
//     0);
// console.log(numArray);
// console.log(reduceArray);

// const human = [
//     {
//         name: "Utpal",
//         age: 19,
//         branch: {
//             bName: "CSE",
//             specialization: "Fullstack"
//         } 
//     },
//     {
//         name: "Vivek",
//         age: 22,
//         branch: "ECE"
//     },
//     {
//         name: "Riya",
//         age: 21,
//         branch: "BioTech"
//     },
//     {
//         name: "Sushant",
//         age: 21,
//         branch: {
//             bName: "CSE",
//             specialization: "Fullstack"
//         } 
//     },
//     {
//         name: "Ayush",
//         age: 20,
//         branch: {
//             bName: "CSE",
//         } 
//     }
// ]

// console.log(human.filter(
//     person => person.branch.specialization === "Fullstack"
// ));

// const {
//    name,
//    ...otherDetails
// } = 
// {
//    name: "Utpal",
//    age: 20,
//    city: "Patna"
// };

// // console.log(name, otherDetails);
// const user = {
//    name: "Old Name",
//    age: 20
// };

// const updated = {
//    ...user,
//    name: "New Name"
// };
// console.log(updated.name)

const users = [
    {
        name: "Utpal",
        age: 20
    },
    {
        name: "Priya",
        age: 22
    },
    {
        name: "Utkrisht",
        age: 19
    },
    {
        name: "Ronak",
        age: 21
    },
    {
        name: "Harsh",
        age: 23
    },
    {
        name: "Vivek",
        age: 23
    }
]

// users.forEach(ele => {
//     console.log(`Student name is ${ele.name} and age is ${ele.age}.`);
// });

const Student = {
    name: "Utpal",
    age: 20,
    course: "CSE"
}

// const [first, second, third] = users;
// console.log(first.name);

// const names = users.map(data => data.name);
// console.log(names);

const arr = ["Utkrisht", "Utpal"];
const [fname, lname] = arr;
console.log(lname)