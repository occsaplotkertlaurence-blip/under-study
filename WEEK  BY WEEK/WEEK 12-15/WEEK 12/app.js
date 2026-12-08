// array - list of subjects (at least five)
const subjects = ["Programming 1", "Computer Fundamentals", "Mathematics", "Purposive Communication", "Physical Education"];

// access single value
console.log("Index 1: " + subjects[1]); // Computer Fundamentals
console.log("Length of an Array: " + subjects.length);

// pure object - one student
const student = {
    firstname: "Kert",
    lastname: "Saplot",
    course: "BSIT",
    year: 1
};

// access object
console.log("Access object type: " + student.firstname);

// get the elements from index.html
const subjectList = document.getElementById("subjectList");
const studentProfile = document.getElementById("studentProfile");
const changeSubjectBtn = document.getElementById("changeSubjectBtn");
const updateStudentBtn = document.getElementById("updateStudentBtn");

// display the array as a numbered list
function renderSubjects() {
    subjectList.innerHTML = "";
    for (let i = 0; i < subjects.length; i++) { // last index is length - 1
        subjectList.innerHTML += "<li class='subject-item'>" + subjects[i] + "</li>";
    }
}

// display the object as labelled lines
function renderProfile() {
    studentProfile.innerHTML =
        "<p class='profile-line'><span class='profile-label'>First name:</span> " + student.firstname + "</p>" +
        "<p class='profile-line'><span class='profile-label'>Last name:</span> " + student.lastname + "</p>" +
        "<p class='profile-line'><span class='profile-label'>Course:</span> " + student.course + "</p>" +
        "<p class='profile-line'><span class='profile-label'>Year:</span> " + student.year + "</p>";
}

// button 1 - update one array element then re-render
changeSubjectBtn.addEventListener("click", function () {
    subjects[1] = "Data Structures";
    console.log("Index 1 after update: " + subjects[1]);
    renderSubjects();
});

// button 2 - update one object property then re-render
updateStudentBtn.addEventListener("click", function () {
    student.lastname = "Paruhinog";
    console.log("Access last name after update: " + student.lastname);
    renderProfile();
});

// show on first load
renderSubjects();
renderProfile();