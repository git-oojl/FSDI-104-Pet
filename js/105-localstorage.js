$("#saveData").click(function(e){
    e.preventDefault();
        //1. Get the data from the input
        let username = $("#userName").val().trim();

        //2. Save to localStorage
        localStorage.setItem("usernameKey", username);

        //3. Clear the form
        document.querySelector("form").reset();

        //4. Alert
        alert("Good job! Data saved.")
});

// Get Data
$("#getData").click(function(e){
    e.preventDefault();

    // 1. Get the data from the local storage
    let storageValue = localStorage.getItem("usernameKey");
    alert(storageValue);

    // 2. Display the data in the paragraph
    $("#paragraph").text(storageValue);
});

$("#deleteData").click(function(e){
        e.preventDefault();

        let confirmation = confirm("Are you sure?");

        if(confirmation){
            localStorage.clear();
        }
});

