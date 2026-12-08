// Step 1: start from the Week 13 record table
// array of objects - all records use the SAME property names
const students = [
    { id: 1, fullname: "Kert Laurence Saplot", course: "BSIT", year: 1 }, // 0
    { id: 2, fullname: "Jaspher James Obliosca", course: "BSIT", year: 1 }, // 1
    { id: 3, fullname: "Kent Dalagan", course: "BSCS", year: 2 }, // 2
    { id: 4, fullname: "Brent Quipanes", course: "BSIS", year: 3 }, // 3 
    { id: 5, fullname: "Jojo Barangot", course: "BSIT", year: 2 } // 4
];

let nextId = 6; // id for the next new record

// get the elements from index.html
const tableBody = document.getElementById("tableBody");
const message = document.getElementById("message");
const nameInput = document.getElementById("nameInput");
const courseInput = document.getElementById("courseInput");
const yearInput = document.getElementById("yearInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const sortAscBtn = document.getElementById("sortAscBtn");
const sortDescBtn = document.getElementById("sortDescBtn");
const sortNameBtn = document.getElementById("sortNameBtn");

// display every record in the list as a row
function renderTable(list) {
    tableBody.innerHTML = "";

    if (list.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='5' class='empty-state'>No records to show.</td></tr>";
        return;
    }

    for (let i = 0; i < list.length; i++) {
        tableBody.innerHTML +=
            "<tr>" +
            "<td>" + list[i].id + "</td>" +
            "<td>" + list[i].fullName + "</td>" +
            "<td>" + list[i].course + "</td>" +
            "<td>" + list[i].year + "</td>" +
            "<td><button class='btn-remove' onclick='removeRecord(" + list[i].id + ")'>Remove</button></td>" +
            "</tr>";
    }
}

// show the records, applying the search box if it has text
function showRecords() {
    const keyword = searchInput.value.trim().toLowerCase();

    if (keyword === "") {
        message.textContent = "Showing all " + students.length + " records.";
        renderTable(students);
        return;
    }

    // Step 4: filter by name, case-insensitive
    const filtered = students.filter(p => p.fullName.toLowerCase().includes(keyword));
    console.log("Filter array using filter it will return an array: ", filtered);

    if (filtered.length === 0) {
        message.textContent = "No record found for \"" + searchInput.value + "\".";
    } else {
        message.textContent = "Found " + filtered.length + " record(s).";
    }
    renderTable(filtered);
}

// Step 2: Add button - push a new record from the form, then re-render
addBtn.addEventListener("click", function () {
    if (nameInput.value === "" || courseInput.value === "" || yearInput.value === "") {
        alert("Please fill in all fields.");
        return;
    }

    students.push({
        id: nextId,
        fullName: nameInput.value,
        course: courseInput.value,
        year: Number(yearInput.value)
    });
    console.log("Push: ", students);
    nextId++;

    nameInput.value = "";
    courseInput.value = "";
    yearInput.value = "";

    showRecords();
});

// Step 3: Remove button - use findIndex to locate the record, then splice it out
function removeRecord(id) {
    const at = students.findIndex(p => p.id === id);
    console.log("Search object using findIndex it will return an index: ", at);

    // findIndex returns -1 when nothing matches - never treat that as a real index
    if (at === -1) {
        alert("Record not found.");
        return;
    }

    students.splice(at, 1); // remove only ONE record
    console.log("splice remove: ", students);
    showRecords();
}

// Step 4: search box - re-filter every time the user types
searchInput.addEventListener("input", showRecords);

// Step 5: sort buttons
// default sort() is alphabetical, which breaks numbers, so give a compare function
sortAscBtn.addEventListener("click", function () {
    students.sort((a, b) => a.id - b.id);
    console.log("Sort ascending: ", students);
    showRecords();
});

sortDescBtn.addEventListener("click", function () {
    students.sort((a, b) => b.id - a.id);
    console.log("Sort descending: ", students);
    showRecords();
});

sortNameBtn.addEventListener("click", function () {
    students.sort((a, b) => a.fullName.localeCompare(b.fullName));
    console.log("Sort alphabetical: ", students);
    showRecords();
});

// Step 6: quick tests in the console - existing, missing, ascending, descending
const found = students.find(p => p.id === 2);
console.log("Test existing - find id 2: ", found);
const missing = students.find(p => p.id === 99);
console.log("Test missing - find id 99: ", missing); // undefined
const missingIndex = students.findIndex(p => p.id === 99);
console.log("Test missing - findIndex id 99: ", missingIndex); // -1

// show the table on first load
showRecords();