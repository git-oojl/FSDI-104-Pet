// $("p").hide();
// $("p").html("<b>Changed!</b>");

// JS Approach
// Create the function
// Connect the function in the onclick
// function triggerEventButton(){
//    alert("Hello CH70")
// }

//JQuery approach
// Creathe the function selecting the button by its id
//selector  .action 
$("#triggerEventButton").click(function(){
        alert("Hello guys!");
});

// 1. hide
$("#hideButton").click(function(){
    $("p").hide();
});

// 2. show
$("#showButton").click(function(){
    $("p").show();
});

// 3. toggle
$("#toggleButton").click(function(){
    $("p").toggle();
});

// 4. change text
$("#changeTextButton").click(function(){
    $("p").text("This is the new text");
});

// 5. add css
$("#addCSSButton").click(function(){
    $("p")
        .css("border", "solid 20px red")
        .css("color", "lime");
});

// 6. apply css class
$("#applyCSSClassButton").click(function(){
    $("p").addClass("text");
});