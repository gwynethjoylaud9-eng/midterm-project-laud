const lessonChecks = document.querySelectorAll(".lessonCheck");

let quizScore = 0;

lessonChecks.forEach(check => {
check.addEventListener("change", updateProgress);
});

function calculateScore(){

quizScore = 0;

const answers = document.querySelectorAll("input[type='radio']:checked");

answers.forEach(answer=>{
quizScore += Number(answer.value);
});

document.getElementById("quizResult").innerText =
"Your Score: " + quizScore + " / 10";

updateProgress();

}

function updateProgress(){

let completedLessons = 0;

lessonChecks.forEach(check=>{
if(check.checked){
completedLessons++;
}
});

let lessonProgress = (completedLessons / lessonChecks.length) * 50;

let quizProgress = (quizScore / 10) * 50;

let totalProgress = lessonProgress + quizProgress;

document.getElementById("progressFill").style.width =
totalProgress + "%";

document.getElementById("progressText").innerText =
Math.round(totalProgress) + "% Completed";

}