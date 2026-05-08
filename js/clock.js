let alarmInterval = null;

function stopAlarmCheck() {
    if (alarmInterval) {
        clearInterval(alarmInterval);
        alarmInterval = null;
    }
}

document.getElementById("clearAlarmBtn").addEventListener("click", () => {
    stopAlarmCheck();
    document.getElementById("status").innerHTML = "⏹️ Alarm cleared!";
    document.getElementById("status").style.color = "#ffaa66";
    console.log("Alarm cleared by user");
});

let alarmSet = document.querySelector("button").addEventListener("click", () => {
    let audio = new Audio("http://127.0.0.1:3000/alarm.mp4?vscode-livepreview=true");

    let hour = document.querySelector("#hour").value;
    let minute = document.querySelector("#minute").value;
    let second = document.querySelector("#second").value;

    // ==================== VALIDATION START ====================
    let isValid = true;
    let errorMessage = "";

    if (hour === "" || minute === "" || second === "") {
        isValid = false;
        errorMessage = "❌ Please fill all fields (Hour, Minute, Second)!";
    }
    else if (isNaN(hour) || isNaN(minute) || isNaN(second)) {
        isValid = false;
        errorMessage = "❌ Please enter valid numbers only! (No letters allowed)";
    }
    else {
        let h = parseInt(hour);
        let m = parseInt(minute);
        let s = parseInt(second);

        if (h < 1 || h > 12) {
            isValid = false;
            errorMessage = "❌ Hour must be between 1 and 12!";
        }
        else if (m < 0 || m > 59) {
            isValid = false;
            errorMessage = "❌ Minute must be between 0 and 59!";
        }
        else if (s < 0 || s > 59) {
            isValid = false;
            errorMessage = "❌ Second must be between 0 and 59!";
        }
    }

    if (!isValid) {
        document.getElementById("status").innerHTML = errorMessage;
        document.getElementById("status").style.color = "#ff6666";
        console.log(errorMessage);
        return;
    }
    // ==================== VALIDATION END ====================

    let ampm = document.querySelector("#ampm").value;

    // ✅ FIXED: Convert hour to number first
    let convertedHour = parseInt(hour);
    if (ampm === "PM" && convertedHour !== 12) {
        convertedHour = convertedHour + 12;
    } else if (ampm === "AM" && convertedHour === 12) {
        convertedHour = 0;
    }

    let paddedHour = String(convertedHour).padStart(2, '0');
    let paddedMinute = String(minute).padStart(2, '0');
    let paddedSecond = String(second).padStart(2, '0');

    let alarmString = `${paddedHour}:${paddedMinute}:${paddedSecond}`;

    console.log("User set time at " + alarmString);
    document.getElementById("status").innerHTML = `✅ Alarm set for ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')} ${ampm}`;
    document.getElementById("status").style.color = "#0ff";

    // ✅ FIXED: Clear previous interval before starting new one
    if (alarmInterval) clearInterval(alarmInterval);

    alarmInterval = setInterval(() => {
        let now = new Date();

        let currentHour12 = now.getHours() % 12 || 12;
        let currentHour12Padded = String(currentHour12).padStart(2, '0');
        let currentMinute = String(now.getMinutes()).padStart(2, '0');
        let currentSecond = String(now.getSeconds()).padStart(2, '0');
        let currentString = `${currentHour12Padded}:${currentMinute}:${currentSecond}`;

        let displayTime = now.toLocaleTimeString();
        let clock = document.querySelector(".clock");
        if (clock) {
            clock.textContent = displayTime;
        }

        if (currentString === alarmString) {
            console.log("🔥 ALARM MATCHED!");
            audio.play();
            alert("ALARM! 🔔\nAlarm rings at " + displayTime);
            stopAlarmCheck();
        }
    }, 1000);
});