// alert("Hello, World!");


const age = 5;
const name = "Germain";
console.log("This name has " + name.length + " characters.");


// Array (Range from Excel)
const fruits = ["Apple", "Banana", "Cherry"];
console.log("The fruits are : " + fruits);


const ictClass = [{ name: "Germain", age: 5, country: "USA" }, { name: "John", age: 10, country: "Canada" }];

console.log("This is my ICT Class: " + JSON.stringify(ictClass));

// Add data into the array
ictClass.push({ name: "Jane", age: 15, country: "UK" });

console.log("This is my ICT Class after adding Jane: " + JSON.stringify(ictClass));

// Displaying only one student's data
console.log("The first student is: " + JSON.stringify(ictClass[0]));


// IF condition

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a child.");
}


// Event Listener
const btn = document.getElementById("button");

btn.addEventListener("click", function () {
    // alert("Button clicked!");

    document.getElementById("demo").innerHTML = "The button was clicked!";

    document.querySelector('h1').style.color = "red";

    document.getElementById("div").style.display = "block";
});