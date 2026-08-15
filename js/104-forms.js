// Object Constructor: The blueprint to create mult. objects with same structure
function Person(valueName, valueAge){
    this.name = valueName;
    this.age = valueAge;

}

function registerPerson(event){
    //Prevent browser refresh
    event.preventDefault()

    // Testing the function and button connection
    console.log("Connected!");

    // #1. Get both values

    let name = document.getElementById("personName").value;
    let age = document.getElementById("personAge").value;

    // #2. Use values
    // How to create an object using the constructor
    let user = new Person(name, age);
    console.log(user);

    //#3 Display the object in a table
    let body = document.getElementById("body");

    let row = document.createElement("tr");

    row.innerHTML = ` 
    <td>${user.name}</td>
    <td>${user.age}</td>
    <td> <button class="btn btn-danger delete-btn"> Delete </button> </td>`;

    // Delete functionality
    row.querySelector(".delete-btn").addEventListener("click", function(){
        row.remove();
    });

    body.appendChild(row);
    

    //#4 Clear form

    personForm.reset();
}