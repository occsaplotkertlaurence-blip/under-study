// get the elements by their id
let nameInput = document.getElementById("name");
let scoreInput = document.getElementById("score");
let checkBtn = document.getElementById("checkBtn");
let output = document.getElementById("output");

checkBtn.addEventListener("click", () => {
    // read both inputs
    let name = nameInput.value.trim();
    let scoreText = scoreInput.value.trim();

    // validate: name must not be empty
    if (name === "") {
        output.textContent = "Please enter your name.";
        output.className = "error";
        return;
    }

    // validate: score must not be empty
    if (scoreText === "") {
        output.textContent = "Please enter your score.";
        output.className = "error";
        return;
    }

    // input.value is text even for a number field, so wrap it in Number()
    let score = Number(scoreText);

    // validate: score must be from 0 to 100
    if (score < 0 || score > 100) {
        output.textContent = "Score must be from 0 to 100.";
        output.className = "error";
        return;
    }

    // everything is valid, so compute the result
    let remark = "";
    if (score >= 75) {
        remark = "PASSED";
    } else {
        remark = "FAILED";
    }

    // textContent is the safe way to write text into the page
    output.textContent = name + ", your score is " + score + ". You " + remark + "!";
    output.className = "success";
});