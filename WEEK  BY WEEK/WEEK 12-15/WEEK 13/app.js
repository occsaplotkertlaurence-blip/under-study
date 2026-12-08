// Step 1: domain - student records

// Step 2: array of five objects with the SAME property names (keys are case sensitive)
const students = [
    { id: "2026-006", name: "Kert Laurence Saplot", course: "BSIT", year: 1 },
    { id: "2026-007", name: "Jaspher James Obliosca", course: "BSIT", year: 1 },
    { id: "2026-008", name: "Kent Dalagan", course: "BSCS", year: 2 },
    { id: "2026-009", name: "Brent Quipanes", course: "BSIS", year: 3 },
    { id: "2026-0010", name: "Jojo Barangot", course: "BSIT", year: 2 }
];

console.log("Number of records: " + students.length);
console.log("Access first record name: " + students[0].name);

// get the elements from index.html
const tableBody = document.getElementById("tableBody");
const idInput = document.getElementById("idInput");
const nameInput = document.getElementById("nameInput");
const courseInput = document.getElementById("courseInput");
const yearInput = document.getElementById("yearInput");
const addBtn = document.getElementById("addBtn");
const editRecord = document.getElementById("editRecord");
const editProperty = document.getElementById("editProperty");
const editValue = document.getElementById("editValue");
const editBtn = document.getElementById("editBtn");

// Step 3: display every record as a row, with an empty-state message
function renderTable(list) {
    tableBody.innerHTML = "";

    if (list.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='6' class='empty-state'>No records yet. Add a student above.</td></tr>";
    } else {
        for (let i = 0; i < list.length; i++) {
            tableBody.innerHTML +=
                "<tr>" +
                "<td>" + (i + 1) + "</td>" +
                "<td>" + list[i].id + "</td>" +
                "<td>" + list[i].name + "</td>" +
                "<td>" + list[i].course + "</td>" +
                "<td>" + list[i].year + "</td>" +
                "<td><button class='btn-remove' onclick='removeRecord(" + i + ")'>Remove</button></td>" +
                "</tr>";
        }
    }

    renderEditOptions(list);
}

// fill the Edit dropdown with the current records
function renderEditOptions(list) {
    editRecord.innerHTML = "";
    for (let i = 0; i < list.length; i++) {
        editRecord.innerHTML += "<option value='" + i + "'>" + (i + 1) + ". " + list[i].name + "</option>";
    }
}

// Step 4: Add button pushes a new record and re-renders
addBtn.addEventListener("click", function () {
    if (idInput.value === "" || nameInput.value === "" || courseInput.value === "" || yearInput.value === "") {
        alert("Please fill in all fields.");
        return;
    }

    const newStudent = {
        id: idInput.value,
        name: nameInput.value,
        course: courseInput.value,
        year: Number(yearInput.value)
    };

    students.push(newStudent);
    console.log("Length after insert: " + students.length);

    // clear the form
    idInput.value = "";
    nameInput.value = "";
    courseInput.value = "";
    yearInput.value = "";

    renderTable(students);
});

// Step 5: Edit control changes one property of a chosen record
editBtn.addEventListener("click", function () {
    const index = Number(editRecord.value);
    const property = editProperty.value;

    // check the index exists before reading it
    if (students.length === 0 || index >= students.length) {
        alert("No record selected.");
        return;
    }
    if (editValue.value === "") {
        alert("Please enter a new value.");
        return;
    }

    students[index][property] = editValue.value;
    console.log("Record " + index + " " + property + " after update: " + students[index][property]);

    editValue.value = "";
    renderTable(students);
});

// Step 6: Remove control using splice(index, 1)
function removeRecord(index) {
    console.log("Removing: " + students[index].name);
    students.splice(index, 1); // remove only ONE item at this index
    console.log("Length after remove: " + students.length);
    renderTable(students); // re-render so the row numbers and indexes stay correct
}

// show the table on first load
renderTable(students);