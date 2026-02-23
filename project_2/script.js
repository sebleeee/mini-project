document.getElementById("startBtn").onclick = function() {

    let score = 0;

    let sleep = Number(prompt("How many hours do you sleep per day?"));
    let music = prompt("Do you enjoy music? (yes/no)");
    let tired = prompt("Do you get tired? (yes/no)");
    let math = Number(prompt("What is 5 + 3?"));

    if (sleep >= 4) {
        score = score + 1;
    }

    if (music.toLowerCase() === "yes") {
        score = score + 1;
    }

    if (tired.toLowerCase() === "yes") {
        score = score + 1;
    }

    if (math === 8) {
        score = score + 1;
    }

    if (score >= 3) {
        alert("You are definitely human!");
    } else if (score >= 1) {
        alert("Half human, half robot!");
    } else {
        alert("Robot detected!");
    }
};