const RATE_PER_UNIT = 1500;   // pesos per unit
const IRREGULAR_FEE = 500;    // extra fee for irregular students

// Pure function: takes raw values (strings / booleans), returns { errors, fee }
function validateRegistration(data) {
  const errors = [];

  // Required text: username, length 4-10 after trimming
  const username = data.username.trim();
  if (username === "") {
    errors.push("Username is required.");
  } else if (username.length < 4 || username.length > 10) {
    errors.push("Username must be 4 to 10 characters.");
  }

  // Required password, minimum length
  if (data.password === "") {
    errors.push("Password is required.");
  } else if (data.password.length < 8) {
    errors.push("Password must be at least 8 characters.");
  }

  // Number: check the RAW string is not empty BEFORE converting (Number("") is 0)
  let units = NaN;
  if (data.units.trim() === "") {
    errors.push("Units enrolled is required.");
  } else {
    units = Number(data.units);
    if (Number.isNaN(units) || !Number.isInteger(units)) {
      errors.push("Units must be a whole number.");
    } else if (units < 1 || units > 24) {
      errors.push("Units must be between 1 and 24.");
    }
  }

  // Selection conditions: a program must be chosen, a status picked, terms accepted
  if (data.program === "") errors.push("Please select a program.");
  if (data.status === "") errors.push("Please choose an enrollment status.");
  if (data.terms !== true) errors.push("You must accept the terms and conditions.");

  // Computed result (only when valid)
  let fee = null;
  if (errors.length === 0) {
    fee = units * RATE_PER_UNIT + (data.status === "Irregular" ? IRREGULAR_FEE : 0);
  }
  return { errors, fee };
}

// ---- Browser wiring ----
if (typeof document !== "undefined") {
  const form = document.getElementById("registrationForm");
  const message = document.getElementById("message");
  const errorList = document.getElementById("errors");
  const result = document.getElementById("result");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the page from reloading and clearing fields

    const checkedStatus = document.querySelector('input[name="status"]:checked');
    const data = {
      username: document.getElementById("username").value,
      password: document.getElementById("password").value,
      units: document.getElementById("units").value,           // kept as text until validated
      program: document.getElementById("program").value,
      status: checkedStatus ? checkedStatus.value : "",
      terms: document.getElementById("terms").checked          // .checked, not .value
    };

    const { errors, fee } = validateRegistration(data);

    // Reset output, then show all errors together
    message.textContent = "";
    result.textContent = "";
    errorList.innerHTML = "";

    if (errors.length > 0) {
      errors.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        errorList.appendChild(li);
      });
    } else {
      message.textContent = "Success! Welcome, " + data.username.trim() + ".";
      result.textContent = "Total fees: PHP " + fee.toLocaleString();
    }
  });
}

if (typeof module !== "undefined") module.exports = { validateRegistration };