const form = document.getElementById("registrationForm");
const errorList = document.getElementById("errors");
const result = document.getElementById("result");

form.addEventListener("submit", (event) => {
    event.preventDefault(); // prevents the page from reloading

    // read all values
    const fullname = document.getElementById("fullname").value.trim();
    const ageText = document.getElementById("age").value.trim();
    const course = document.getElementById("course").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const agree = document.getElementById("agree").checked; // .checked gives true or false

    // collect all errors here, then show them together
    const errors = [];

    // required field: full name
    if (fullname.length <= 3) {
        errors.push("Full name must be more than 3 characters");
    }

    // numeric range: check the raw text first, because Number('') returns 0
    if (ageText === "") {
        errors.push("Age is required");
    } else {
        const age = Number(ageText); // input values arrive as text, so convert
        if (age < 16 || age > 60) {
            errors.push("Age must be from 16 to 60");
        }
    }

    // selection condition: a course must be chosen
    if (course === "") {
        errors.push("Please select a course");
    }

    // radio: one gender must be selected
    if (gender === null) {
        errors.push("Please select a gender");
    }

    // checkbox: must be checked
    if (agree === false) {
        errors.push("You must accept the terms and conditions");
    }

    // clear old output
    errorList.innerHTML = "";
    result.innerText = "";

    if (errors.length > 0) {
        // show the error list
        for (const message of errors) {
            const li = document.createElement("li");
            li.innerText = message;
            errorList.appendChild(li);
        }
    } else {
        // computed result: estimated birth year
        const age = Number(ageText);
        const birthYear = new Date().getFullYear() - age;

        result.innerText = "Success! " + fullname + " (" + gender.value + ") is registered in " +
            course + ". Estimated birth year: " + birthYear;
    }
});