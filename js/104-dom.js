function updateElement() {
    // Button test
    // alert("Clicked");

    // Method 1: Id
    let title = document.getElementById("title");

        // 1.1 Update the <h2> text (the title)
        
        // textContent
        //title.textContent = "textContent"

        //innerHTML
        title.innerHTML = ` <i> InnerHTML</i>`;

    // Method 2: Class
    let pList = document.getElementsByClassName("p-text")
    pList[0].style.color = "blue";
    pList[1].style.color = "red";
}

function addElement(){
    //alert("Clicked!");

    // 1. Get the input field
    let elementValue = document.getElementById("element").value;

    let list = document.getElementById("list");

        list.innerHTML +=  ` <li> ${elementValue} </li> `;

    //alert(elementValue);
}