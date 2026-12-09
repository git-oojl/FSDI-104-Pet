// Service constructor
function Service(name, description, price){
    this.name = name;
    this.description = description;
    this.price = price;
}

// Get saved services from local storage
let services = JSON.parse(localStorage.getItem("services")) || [];

// Select the form using jQuery
// The action will be submit
$("#servicesForm").submit(function(event){
    event.preventDefault();

    // 1. Get the values
    let name = $("#serviceName").val().trim();
    let description = $("#serviceDescription").val().trim();
    let price = $("#servicePrice").val();

    // Clear old validation styles
    $("#serviceName").css("border", "");
    $("#serviceDescription").css("border", "");
    $("#servicePrice").css("border", "");

    // 2. Validate the values
    if(name === ""){
        $("#serviceName").css("border", "2px solid red");
        alert("Please enter the service name.");
    }else if(description === ""){
        $("#serviceDescription").css("border", "2px solid red");
        alert("Please enter the service description.");
    }else if(price === "" || Number(price) <= 0){
        $("#servicePrice").css("border", "2px solid red");
        alert("Please enter a valid price.");
    }else{
        // 3. Create the service object
        let service = new Service(name, description, price);
        services.push(service);

        // 4. Save the services in local storage
        localStorage.setItem("services", JSON.stringify(services));

        // 5. Clear the form
        this.reset();

        alert("Service registered and saved.");
    }
});

// Dark mode
$("#changeMode").click(function(){
    $("body").toggleClass("dark-mode");

    const isDark = $("body").hasClass("dark-mode");

    if(isDark){
        $("#changeMode").text("Change it back");
    } else {
        $("#changeMode").text("Change mode");
    }
});
