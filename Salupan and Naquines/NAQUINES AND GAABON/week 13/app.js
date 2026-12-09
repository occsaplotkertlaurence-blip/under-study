// Array of five objects with exactly the same property names
const students = [
  { id: 1, name: "Jojo Barangot", program: "BSIT", grade: 90},
  { id: 2, name: "Kent Dalagan", program: "BSCS", grade: 85 },
  { id: 3, name: "Pj Sadicon", program: "BSIS", grade: 88 },
  { id: 4, name: "Edrian Catian", program: "BSIT", grade: 79 },
  { id: 5, name: "Rio Sismar", program: "BSCS", grade: 92 }
];

let nextId = 6; // id for the next added record

const recordBody = document.getElementById("recordBody");
const editSelect = document.getElementById("editSelect");
const status = document.getElementById("status");

// stop typed text from being read as HTML
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function showStatus(message, isError) {
  status.textContent = message;
  status.className = isError ? "status error" : "status";
}

// Displays every record as a row, or an empty-state message
function renderTable(list) {
  let html = "";

  if (list.length === 0) {
    html = '<tr class="empty-row"><td colspan="6">No records yet. Add a student below.</td></tr>';
  } else {
    for (let i = 0; i < list.length; i++) {
      html += "<tr>";
      html += "<td>" + i + "</td>"; // array index
      html += "<td>" + list[i].id + "</td>";
      html += "<td>" + escapeHtml(list[i].name) + "</td>";
      html += "<td>" + list[i].program + "</td>";
      html += "<td>" + list[i].grade + "</td>";
      html += '<td><button type="button" class="remove-btn" data-index="' + i + '">Remove</button></td>';
      html += "</tr>";
    }
  }
  recordBody.innerHTML = html;

  // keep the Edit dropdown in sync with the list
  let options = "";
  for (let i = 0; i < list.length; i++) {
    options += '<option value="' + i + '">' + i + " - " + escapeHtml(list[i].name) + "</option>";
  }
  editSelect.innerHTML = options;
}

// Add: validate, push a new record, re-render
document.getElementById("addForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("nameInput").value.trim();
  const program = document.getElementById("programInput").value;
  const rawGrade = document.getElementById("gradeInput").value.trim();
  const grade = Number(rawGrade);

  if (name === "" || rawGrade === "" || Number.isNaN(grade) || grade < 0 || grade > 100) {
    showStatus("Enter a name and a grade from 0 to 100.", true);
    return;
  }

  students.push({ id: nextId, name: name, program: program, grade: grade });
  nextId++;

  renderTable(students);
  showStatus("Added " + name + ".", false);
  this.reset();
});

// Edit: change one property (grade) of the chosen record, re-render
document.getElementById("editBtn").addEventListener("click", function () {
  const rawGrade = document.getElementById("editGrade").value.trim();
  const grade = Number(rawGrade);

  if (students.length === 0) {
    showStatus("There is no record to edit.", true);
    return;
  }
  if (rawGrade === "" || Number.isNaN(grade) || grade < 0 || grade > 100) {
    showStatus("Enter a new grade from 0 to 100.", true);
    return;
  }

  const index = Number(editSelect.value);
  students[index].grade = grade;

  renderTable(students);
  showStatus("Updated " + students[index].name + "'s grade to " + grade + ".", false);
  document.getElementById("editGrade").value = "";
});

// Remove: splice(index, 1) removes exactly one record, then re-render
recordBody.addEventListener("click", function (event) {
  if (!event.target.classList.contains("remove-btn")) return;

  const index = Number(event.target.dataset.index);
  const removed = students.splice(index, 1);

  renderTable(students); // rows are rebuilt, so every index is correct again
  showStatus("Removed " + removed[0].name + ".", false);
});

renderTable(students);