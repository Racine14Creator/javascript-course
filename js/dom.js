function addNumbers(num1, num2) {
    const sum = num1 + num2;
    console.log("The sum of " + num1 + " and " + num2 + " is: " + sum);
}

// Getting data
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const submitBtn = document.getElementById("submitButton");

function handleValidation(nameEl, emailEl, phoneEl) {
    const nameValue = nameEl.value.trim();
    const emailValue = emailEl.value.trim();
    const phoneValue = phoneEl.value.trim();

    if (nameValue !== "" && emailValue !== "" && phoneValue !== "") {
        console.log("All the fields are filled in");
        console.log(JSON.stringify({ name: nameValue, email: emailValue, phone: phoneValue }));
        return true;
    }

    console.log("You need to fill in all the fields!");
    return false;
}

// Live input value for student name
nameInput.addEventListener("input", function (event) {
    const nameValue = event.target.value.trim();
    console.log("Current name value:", nameValue);
});

// Validate when Register / Submit is clicked
submitBtn.addEventListener("click", function (event) {
    event.preventDefault(); // Prevents page reload if inside a <form>
    handleValidation(nameInput, emailInput, phoneInput);
});

// alert("Testing!");