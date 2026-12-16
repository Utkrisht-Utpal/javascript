
// const promiseOne = new Promise ((resolve, reject)=> {
//     setTimeout(() => {
//         console.log("Async Task is complete!");
//         resolve();
//     }, 2000)
// });

// const { reject } = require("async");

// promiseOne.then(() => {
//     console.log("Promise One is complete!!")
// });

// // Promise of user returning in resolve
// const promiseUser = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve({userName: "Utpal", email: "utkrishtutpal1@gmail.com"})
//     }, 1500);
// })

// promiseUser.then((data) => {
//     console.log(data.userName);
//     console.log(data.email);
// })

// // Promise
// const promiseFour = new Promise((resolve, reject) => {
//     setTimeout(()=> {
//         const error = true;
//         (!error) ? resolve({userName: "Utkrisht", email: "utkrishtutpal1@gmail.com"}) : reject("Execution Failed");
//     },2000)
// })

// promiseFour.then((data) =>  data.userName)
//             .then((username) => {console.log(username)})
//             .catch((err) => {
//                 console.log(err)
//             })
//             .finally(() => {
//                 console.log("Program finally Ran")
//             })


// // Async Awaits
// async function usePromise () {
//     try{
//         const response = await promiseFour;
//         console.log(response);
//     }
//     catch (err){
//         console.log(err);
//     }
//     finally{
//         console.log("This would run no matter what!")
//     }
// }
// usePromise();



const urlUser = 'https://jsonplaceholder.typicode.com/users';
const gitUser = 'https://api.github.com/users/utkrisht-utpal'

// // Get user data using then 
// fetch(gitUser)
// .then((data) => data.json())
// .then((userData) => console.log(userData))
// .catch((err) => console.log(`Program didn't run: ${err}`));


// // Async Function for fetching data
// async function getAllUser(){
//     try {
//         const userData = await fetch('https://jsonplaceholder.typicode.com/users');
//         const data = await userData.json();
//         console.log(data)
//     }
//     catch(error) {
//         console.log(error);
//     }
// }
// getAllUser();


// async function githubUserData () {
//     try {
//         const response = await fetch(gitUser);
//         const data = await response.json();
//         console.log(data.bio)
//     }
//     catch (err){
//         console.log(err)
//     }
// }
// githubUserData();


// fetch(gitUser)
// .then((response) => response.json())
// .then((data) => console.log(data.twitter_username))
// .catch((err) => console.log(err))

// // Fake fetch data process

function jsonData() {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            resolve(
                {
                    "login": "Utkrisht-Utpal",
                    "name": "Utkrisht Utpal",
                    "company": null,
                    "blog": "https://utkrishts-portfolio.webflow.io/",
                    "location": "Muzaffarpur",
                    "email": "utkrishtutpal1@gmail.com",
                    "hireable": "yes",
                    "bio": "Passionate about technology, programming, photography, and fitness. Eager to learn, explore gadgets, and improve creatively. Fluent in English, Hindi.",
                    "twitter_username": "no_thing64",
                    "public_repos": 21,
                    "followers": 8,
                    "following": 6,
                })
            reject("User Dat not found!")
        }, 5000)
    }) 
}

async function getJs () {
    try{
        console.log("ready");
        const data = await jsonData();
        console.log("did it run?")
        console.log(`Name of the user is ${data.name}.`)
    }
    catch (error) {
        console.log(error);
    }
}

getJs();