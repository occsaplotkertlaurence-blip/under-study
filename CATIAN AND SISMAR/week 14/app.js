// Replace with your Week 13 records
const students = [
  { id: 1, name: "Santos, Maria", course: "BSIT", year: 1 },
  { id: 2, name: "Reyes, John", course: "BSCS", year: 2 },
  { id: 3, name: "Mendoza, Carlo", course: "BSIT", year: 1 },
  { id: 4, name: "Garcia, Liza", course: "BSIS", year: 3 },
  { id: 5, name: "Bautista, Mark", course: "BSIT", year: 2 }
];

// Current sort choice (null = insertion order)
let currentSort = null;

const $ = (id) => document.getElementById(id);

function render() {
  const term = $("searchInput").value.trim();

  // filter returns ALL matches, not only the first
  const shown = students.filter((s) =>
    s.name.toLowerCase().includes(term.toLowerCase())
  );

  // Sort a copy so the original keeps its insertion order
  const list = [...shown];
  if (currentSort) list.sort(currentSort);

  $("tableBody").replaceChildren();

  list.forEach((s) => {
    const row = $("tableBody").insertRow();
    [s.id, s.name, s.course, s.year].forEach((value) => {
      row.insertCell().textContent = value;
    });

    const button = document.createElement("button");
    button.className = "btn";
    button.textContent = "Remove";
    button.addEventListener("click", () => removeStudent(s.id));
    row.insertCell().appendChild(button);
  });

  $("message").textContent =
    list.length === 0 ? `No record found for ${term}` : "";
}

// Add: push a new record, then re-render
function addStudent() {
  const name = $("nameInput").value.trim();
  const course = $("courseInput").value.trim();
  const year = Number($("yearInput").value);

  if (!name || !course || !Number.isInteger(year) || year < 1) {
    $("message").textContent = "Enter a name, course, and valid year.";
    return;
  }

  const id = Math.max(0, ...students.map((s) => s.id)) + 1;
  students.push({ id, name, course, year });

  $("nameInput").value = "";
  $("courseInput").value = "";
  $("yearInput").value = "";
  $("searchInput").value = "";
  render();
}

// Remove: findIndex, then splice
function removeStudent(id) {
  const index = students.findIndex((s) => s.id === id);

  // Compare with -1, because index 0 is a valid position
  if (index !== -1) {
    students.splice(index, 1);
    render();
  }
}

function setSort(compare) {
  currentSort = compare;
  render();
}

$("addBtn").addEventListener("click", addStudent);
$("searchInput").addEventListener("input", render);

// Numeric comparators
$("sortAscBtn").addEventListener("click", () => setSort((a, b) => a.id - b.id));
$("sortDescBtn").addEventListener("click", () => setSort((a, b) => b.id - a.id));

// Alphabetical comparator
$("sortNameBtn").addEventListener("click", () => setSort((a, b) => a.name.localeCompare(b.name)));

render();