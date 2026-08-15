/* Simple Variable */

let name = "Fernanda";
let age = 34;
let lastname = "Murillo";
let email = "fmurillo@sdgku.edu";

/* Key Concept: Interpolation */

console.log(`Hello, my name is ${name}, and I am ${age} years old.`);

let name2 = "Waltuh";
let age2 = 52;
let lastname2 = "White";
let email2 = "ww@abq.edu";

// Print second person's information
console.log(`Hello, my name is ${name2}, and I am ${age2} years old.`);


// 1. Define an object literal

let person1 = {
    name: "José",
    lastname: "Ortiz",
    age: 100,
    email: "jose.ortizosuna@cesunbc.edu.mx"
};

console.log(person1.name);
console.log(person1.lastname);
console.log(person1.age);
console.log(person1.email);

// Print using interpolation
console.log(
    `Hello, my name is ${person1.name} ${person1.lastname}, I am ${person1.age} years old, and my email is ${person1.email}.`
);

// Add a new property to the object
person1.isStudent = false;

// Create a product object

let product = {
    name: "apple",
    price: 4.55,
    inStock: true
};

console.log(`Product: ${product.name} costs $${product.price}. In stock: ${product.inStock}.`);

// Exercise 3: Display the product name in the p element of the HTML
let item = document.getElementById("item");
item.textContent = `${product.name}`;

let product1 = {
    name: "apple",
    price: 4.55,
    inStock: true
};

let product2 = {
    name: "orange",
    price: 4.55,
    inStock: true
};

let product3 = {
    name: "banana",
    price: 4.55,
    inStock: true
};

let list = document.getElementById("list");

// Final version shown in the later screenshots.
list.textContent = `${product1.name} ${product2.name} ${product3.name}`;

// Earlier class example shown in the screenshots used list items instead:
// list.innerHTML = `<li>${product1.name}</li>
//                   <li>${product2.name}</li>
//                   <li>${product3.name}</li>`;
