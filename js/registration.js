// Pet objects using object literal structure
let pet1 = {
    name: "Walter",
    age: 5,
    gender: "Male",
    service: "Full Grooming",
    breed: "Golden Retriever"
};

let pet2 = {
    name: "Tato",
    age: 3,
    gender: "Male",
    service: "Bath",
    breed: "Pug"
};

let pet3 = {
    name: "Rocky",
    age: 7,
    gender: "Male",
    service: "Nail Trim",
    breed: "German Shepherd"
};

// Pet constructor
function Pet(name, age, breed, gender, service) {
    this.name = name;
    this.age = age;
    this.breed = breed;
    this.gender = gender;
    this.service = service;
}

let pet4 = new Pet("Max", 2, "Poodle", "Male", "Bath");
let pet5 = new Pet("Luna", 4, "Beagle", "Female", "Nail Trim");
let pet6 = new Pet("Buddy", 6, "Labrador", "Male", "Full Grooming");

// Display one pet as a row in the table
function displayRow(pet) {
    let petTableBody = document.getElementById("petTableBody");

    let row = document.createElement("tr");

    row.innerHTML = `<td>${pet.name}</td>
        <td>${pet.age}</td>
        <td>${pet.breed}</td>
        <td>${pet.gender}</td>
        <td>${pet.service}</td>
        <td><button class="btn btn-danger delete-btn">Delete</button></td>`;

    // Delete functionality
    row.querySelector(".delete-btn").addEventListener("click", function() {
        row.remove();
    });

    petTableBody.appendChild(row);
}

// Display the starting pets in the table
function displayPets() {
    let pets = [pet1, pet2, pet3, pet4, pet5, pet6];

    for (let i = 0; i < pets.length; i++) {
        displayRow(pets[i]);
    }
}

function registerPet(event) {
    // Prevent browser refresh
    event.preventDefault();

    // Get the values from the form
    let name = document.getElementById("petName").value;
    let age = document.getElementById("petAge").value;
    let breed = document.getElementById("petBreed").value;
    let gender = document.getElementById("petGender").value;
    let service = document.getElementById("petService").value;

    // Basic validation
    if (name === "" || age === "" || breed === "" || gender === "" || service === "") {
        alert("Please complete all fields.");
        return;
    }

    // Create a new pet using the constructor and print it in the console
    let pet = new Pet(name, age, breed, gender, service);
    console.log(pet);

    // Display the new pet in the table
    displayRow(pet);

    // Clear the form
    document.getElementById("petForm").reset();
}

displayPets();
