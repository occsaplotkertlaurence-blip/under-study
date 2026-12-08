// array - five subjects
const subjects = [
    "Introduction to Computing",
    "Readings in Philippine History",
    "Understanding the Self",
    "Art Appreciation",
    "NSTP 1"
];

// object - one student
const student = {
    name: "Rio Sismar",
    studentId: "2026-1045",
    course: "BSCS",
    section: "1-A",
    email: "riosismar@school.edu"
};

let subjectsList = document.getElementById("subjects");
let studentCard = document.getElementById("studentCard");
let swapSubjectBtn = document.getElementById("swapSubject");
let editStudentBtn = document.getElementById("editStudent");

// show the array as a numbered list
const showSubjects = () => {
    subjectsList.innerHTML = "";

    for (const subject of subjects) {
        const li = document.createElement("li");
        li.className = "subject";
        li.innerText = subject;
        subjectsList.appendChild(li);
    }
};

// show the object as labelled lines
const showStudent = () => {
    studentCard.innerHTML = "";

    // use the literal key name in quotes: student['name']
    const labels = {
        name: "Name",
        studentId: "Student ID",
        course: "Course",
        section: "Section",
        email: "Email"
    };

    for (const key in labels) {
        const p = document.createElement("p");
        p.className = "line";
        p.innerText = labels[key] + ": " + student[key];
        studentCard.appendChild(p);
    }
};

// button 1: replace the LAST subject (final index is length minus one)
swapSubjectBtn.addEventListener("click", () => {
    const lastIndex = subjects.length - 1;
    subjects[lastIndex] = "Programming 1";
    console.log("Last subject is now: " + subjects[lastIndex]);
    showSubjects();
});

// button 2: update one property of the object
editStudentBtn.addEventListener("click", () => {
    student['section'] = "1-B";
    console.log("Section is now: " + student['section']);
    showStudent();
});

// first load
showSubjects();
showStudent();