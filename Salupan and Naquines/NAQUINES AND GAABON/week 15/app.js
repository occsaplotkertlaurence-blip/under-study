const $ = (id) => document.getElementById(id);

// FOR: the count is known (exactly 5 times)
let forText = "";
for (let i = 1; i <= 5; i++) {
  forText += i + " ";
}
$("forOutput").textContent = "for: " + forText;

// WHILE: the data decides when to stop (double until 100 or more)
let value = 1;
let whileText = "";
while (value < 100) {
  whileText += value + " ";
  value *= 2;
}
$("whileOutput").textContent = "while: " + whileText;

// DO...WHILE: must run at least once before testing
let count = 3;
let doText = "";
do {
  doText += count + " ";
  count--;
} while (count > 0);
$("doOutput").textContent = "do...while: " + doText;

// Multiplication table using a nested loop
$("generateBtn").addEventListener("click", () => {
  const input = $("numberInput").value.trim();

  if (input === "") {
    $("tableOutput").textContent = "Please enter a number.";
    return;
  }

  const number = Number(input);
  let html = "<table>";

  for (let i = 1; i <= 10; i++) {          // rows
    const cells = [number, "×", i, "=", number * i];
    html += "<tr>";
    for (let j = 0; j < cells.length; j++) { // columns
      html += `<td>${cells[j]}</td>`;
    }
    html += "</tr>";
  }

  $("tableOutput").innerHTML = html + "</table>"; // assign once
});

// Loop over an array of records
const students = [
  { name: "Sismar, Rio", course: "BSIT" },
  { name: "Dalagan, Kent", course: "BSCS" },
  { name: "Catian, Edrian", course: "BSIT" }
];

let listText = "";
for (let i = 0; i < students.length; i++) {
  listText += `<li>${students[i].name} - ${students[i].course}</li>`;
}
$("recordList").innerHTML = listText;