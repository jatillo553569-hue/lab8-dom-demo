//include it here all the id's

const title = document.getElementById("title");
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const output = document.getElementById("output");

//query selector
const description = document.querySelector(".description");
const button = document.querySelector("#btnClick");

//event handler
button.addEventListener("click", function() {
    //visual content
    button.textContent = "Clicked";

    let name = nameInput.value;
    let age = ageInput.value; 

    output.innerHTML += "<p style= 'color:green;'> button was clicked </p>";

    //loss equality
    if (age== 18) {
        output.innerHTML += "<p style= 'color:blue;'> you are 18 years old (LOOSE)</p>";
    }

    else{
         output.innerHTML += "<p style= 'color:red;'> you are not 18 years old (LOOSE)</p>";
    }

    //strict equality "Most recommended and used by the industry"
    if (age ===18) {
        output.innerHTML += "<p style= 'color:blue; '> you are 18 years old!(STRICT)</p>";
    }

    else {
        output.innerHTML += "<p style='color:red;'> You are 18 years old! (STRICT)</p>";
    }

    if (name != "") {
        output.innerHTML += "<p style= 'color:purple;'> Hello, " + name + " I'm " + age + "! </p>"  
    }
    else {
        output.innerHTML += "<p style= 'colo:black; '> Please enter your name! </p>"
    }

});