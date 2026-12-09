//array single type array
const subjects = ["Programming 1", "Computing Fundamentals", "Data Structures", "Discrete Mathematics", "Networking Basics"];

//access single type
console.log("Index 0: " + subjects[0]); // access data in index 0 which is Programming 1
console.log("Length of an Array : " + subjects.length); //length before insert
subjects.push("Web Development"); //insert
console.log("Length of After insert an Array : " + subjects.length); //length after insert
console.log("Access newly added value in index 5: " + subjects[5]);
subjects.pop(); //remove last index
console.log("pop last index: " + subjects.length);

//update
subjects[2] = "Algorithms";
console.log("Index 2 after update: " + subjects[2]); // access data in index 2 which is Algorithms
subjects[2] = "Data Structures"; //set it back so the page starts with the original list

// multi array
const grades = [
    [90, 85, 88], // index 0
    [78, 82, 80], // index 1
    [95, 91, 93]  // index 2
];

console.log("access multi line array index 1 and index 2: " + grades[1][2]);

// object type array
const students = [
    {
        firstname: "Adrian",
        lastname: "Naquines",
    },
    {
        firstname: "Peter",
        lastname: "Gaabon",
    }
];

console.log("object array index 0: " + students[0].firstname + " " + students[0].lastname);

// object describing one student
const student = {
    name: "Angelica Cruz",
    id: "2026-00123",
    program: "BSIT",
    year: "1st Year",
    units: 23
};

console.log("Student name (dot notation): " + student.name);
console.log("Student year (bracket notation): " + student["year"]);

// ----- display on the webpage -----
const subjectList = document.getElementById("subjectList");
const profile = document.getElementById("profile");

// build the output string once, then assign it to the element
function renderSubjects() {
    let html = "";
    for (let i = 0; i < subjects.length; i++) {
        html += "<li>" + subjects[i] + "</li>";
    }
    subjectList.innerHTML = html;
}

function renderProfile() {
    let html = "";
    html += '<p class="profile-line"><span class="profile-label">Name:</span> ' + student.name + "</p>";
    html += '<p class="profile-line"><span class="profile-label">ID:</span> ' + student.id + "</p>";
    html += '<p class="profile-line"><span class="profile-label">Program:</span> ' + student.program + "</p>";
    html += '<p class="profile-line"><span class="profile-label">Year:</span> ' + student.year + "</p>";
    html += '<p class="profile-line"><span class="profile-label">Units:</span> ' + student.units + "</p>";
    profile.innerHTML = html;
}

// button 1: change one array element, then re-render the list
document.getElementById("changeSubjectBtn").addEventListener("click", function () {
    subjects[2] = "Web Development"; //update index 2
    renderSubjects();
});

// button 2: update one object property, then re-render the profile
document.getElementById("updateProfileBtn").addEventListener("click", function () {
    student.year = "2nd Year"; //update property
    renderProfile();
});

renderSubjects();
renderProfile();