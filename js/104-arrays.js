//1. Define an array
let namesList = ["Fernanda", "Khaleel", "Lina", "Jose"];

//2. Access to an element
namesList[0]; // Fernanda
namesList[3];


//----- EXERCISE -----//
/* Create an array with your 5 favorite movies and print each of them in a console.log */

//             0          1          2          3          4
let moviesList = ["Empire Strikes Back", "Coraline", "Raiders of the Lost Ark", "The Shining", "Princess Mononoke"];

console.log(moviesList[0]);
console.log(moviesList[1]);
console.log(moviesList[2]);
console.log(moviesList[3]);
console.log(moviesList[4]);


// Interpolation ` ${moviesList[0]} `
console.log(` ${moviesList[0]}, ${moviesList[1]}, ${moviesList[2]}.... `);


//3. How many elements we have in the array? -> length
namesList.length;
console.log(namesList.length);

//----- EXERCISE -----// Create an array named numbersList with 5 different numbers.
let numbersList = [11, 23, 36, 67, 299];

// Print each number in the console.
console.log(numbersList[0]);
console.log(numbersList[1]);
console.log(numbersList[2]);
console.log(numbersList[3]);
console.log(numbersList[4]);

// Print the length of your array in the console.
console.log(numbersList.length);

// ===== RECAP ===== //

// 1. Define the array -> can be string, numeric, or objects
//                 0          1          2
let fruitsList = ["Apple", "Banana", "Orange"];
let pricesList = [12.22, 1.33, 4.55];


// 2. Access to the values of the array -> use the position/index
// Print in the console the second fruit and the second price
console.log(fruitsList[1]);
console.log(pricesList[1]);


console.log("\n=== For Loop ===");

// 4. How to travel the array? -> for loop
let coursesList = ["Math 1", "Math 2", "Math 3"];

for(let i = 0; i < coursesList.length; i++){
    console.log(coursesList[i]);
}

//=== Objects in the Array ===

let studentsList = [
    {
        name: "Jose",
        course: 104
    },
    {
        name: "Lina",
        course: 104
    },
    {
        name: "Khaleel",
        course: 104
    }
];

console.log("=== Array of Objects ===");

// Print the second object name
console.log(studentsList[1].name);

//---- EXERCISE -----// Create an array called gamesList with 3 game objects.

let gamesList = [
    {
        title: "Minecraft",
        platform: "PC"
    },
    {
        title: "Team Fortress 2",
        platform: "Nintendo Switch"
    },
    {
        title: "Elden Ring",
        platform: "PlayStation"
    }
];

// Print the first game's title.
console.log(gamesList[0].title);

// Print the second game's platform.
console.log(gamesList[1].platform);

// Print the third game's title.
console.log(gamesList[2].title);

// Print the total number of games.
console.log(gamesList.length);