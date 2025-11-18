let now = 0;
let intervalId = null;
const stopBtn = document.getElementById("stop")
const continueBtn = document.getElementById("continue")
const startAgainBtn = document.getElementById("again")

function updateClock() {

    now ++;

    let secondDeg = (now % 60) * 6;
    let minuteDeg = (now % 3600) * 0.1;
    let hourDeg = (now % 43200) * 0.008333;

    document.getElementById('secondHand').style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
    document.getElementById('minuteHand').style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
    document.getElementById('hourHand').style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
}

function startClock() {
    stopClock();
    intervalId = setInterval(updateClock, 1000);
}

function stopClock() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

function resetClock() {
    stopClock();
    now = 0;
    updateClock(); 
    startClock();
}

startClock();

stopBtn.addEventListener("click", stopClock);
continueBtn.addEventListener("click", startClock);
startAgainBtn.addEventListener("click", resetClock);