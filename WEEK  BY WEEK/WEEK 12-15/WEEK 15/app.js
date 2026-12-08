// Step 2: one exercise each using for, while, and do...while

// for loop - the count is known (exactly 1 to 10)
let forHtml = "";
for (let i = 1; i <= 10; i++) {
    forHtml += i + " ";
}
document.getElementById("forOutput").innerHTML = "Numbers 1 to 10: " + forHtml;
console.log("for loop: " + forHtml);

// while loop - the data decides (we don't know how many times until savings reach 1000)
let savings = 100;
let months = 0;
let whileHtml = "";
while (savings < 1000) {
    savings = savings * 2;
    months++;
    whileHtml += "Month " + months + ": " + savings + "<br>";
}
document.getElementById("whileOutput").innerHTML =
    "Start 100, doubles each month until 1000:<br>" + whileHtml;
console.log("while loop took " + months + " months");

// do...while - runs at least once before testing (counting digits works even for 0)
let number = 0;
let digits = 0;
let temp = number;
do {
    digits++;
    temp = Math.floor(temp / 10);
} while (temp > 0);
document.getElementById("doWhileOutput").innerHTML =
    "The number " + number + " has " + digits + " digit(s).";
console.log("do...while digits: " + digits);


// Step 3 & 4: multiplication table using a nested loop, rendered as an HTML table
const numberInput = document.getElementById("numberInput");
const generateBtn = document.getElementById("generateBtn");
const multiTable = document.getElementById("multiTable");
const tableMessage = document.getElementById("tableMessage");

generateBtn.addEventListener("click", function () {
    const n = Number(numberInput.value);

    if (numberInput.value === "" || n < 1 || n > 12) {
        tableMessage.textContent = "Please enter a number from 1 to 12.";
        multiTable.innerHTML = "";
        return;
    }

    // build one string inside the loop
    let html = "<table class='multi-table'>";

    // header row
    html += "<tr><th>x</th>";
    for (let col = 1; col <= n; col++) {
        html += "<th>" + col + "</th>";
    }
    html += "</tr>";

    // outer loop = rows, inner loop = columns
    for (let row = 1; row <= n; row++) {
        html += "<tr><th>" + row + "</th>";
        for (let col = 1; col <= n; col++) {
            if (row === col) {
                html += "<td class='diagonal'>" + (row * col) + "</td>";
            } else {
                html += "<td>" + (row * col) + "</td>";
            }
        }
        html += "</tr>";
    }
    html += "</table>";

    // assign to the page ONCE, outside the loop
    multiTable.innerHTML = html;
    tableMessage.textContent = "Multiplication table for 1 to " + n;
    console.log("Generated table for " + n);
});


// Step 5: loop over an array of records and list them
const students = [
    {id: 1, fullName: "Villanueva, Angelo", course: "BSIT"},
    {id: 2, fullName: "Bautista, Jasmine", course: "BSIT"},
    {id: 3, fullName: "Mendoza, Carlo", course: "BSCS"},
    {id: 4, fullName: "Fernandez, Bea", course: "BSIS"},
    {id: 5, fullName: "Ramirez, Mark", course: "BSIT"}
];

let listHtml = "";
for (let i = 0; i < students.length; i++) { // use < not <=
    listHtml += "<li>" + students[i].fullName +
        " <span class='record-course'>(" + students[i].course + ")</span></li>";
}
document.getElementById("recordList").innerHTML = listHtml;
console.log("Listed " + students.length + " records");


// Step 6: debugging exercise - corrected versions

// Fix 1: infinite loop - added i++ so the condition eventually becomes false
let i = 1;
let fixOne = "";
while (i <= 5) {
    fixOne += i + " ";
    i++;
}
document.getElementById("fixOneOutput").innerHTML = "Fixed output: " + fixOne;

// Fix 2: off-by-one - changed <= to < so we stop at the last index
const fruits = ["Apple", "Mango", "Banana"];
let fixTwo = "";
for (let j = 0; j < fruits.length; j++) {
    fixTwo += fruits[j] + " ";
}
document.getElementById("fixTwoOutput").innerHTML = "Fixed output: " + fixTwo;