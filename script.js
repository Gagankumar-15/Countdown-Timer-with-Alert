let timerInterval;

// Function to play a long beep (repeats 5 times)
function playLongBeep() {
    const beep = document.getElementById("beepSound");

    let count = 0;
    const repeat = setInterval(() => {
        beep.currentTime = 0;  // restart from beginning
        beep.play();
        count++;

        if (count >= 5) {   // beep 5 times
            clearInterval(repeat);
        }
    }, 1000); // every 1 sec
}

function startTimer() {
    let timeLeft = Number(document.getElementById("seconds").value);
    const display = document.getElementById("display");

    if (timeLeft <= 0) {
        alert("Please enter a valid number of seconds.");
        return;
    }

    display.textContent = timeLeft;

    // Ask for notification permission
    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        display.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);

            // Show notification
            if (Notification.permission === "granted") {
                new Notification("Timer Finished!", {
                    body: "Your countdown has completed.",
                });
            }

            // Long beep alarm
            playLongBeep();

            alert("Time's up!");
        }
    }, 1000);
}
