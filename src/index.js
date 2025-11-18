let now = 0;
let intervalId = null;

function updateAnalogClock() {
    now++;
    let secondDeg = (now % 60) * 6;
    let minuteDeg = (now % 3600) * 0.1;
    let hourDeg = (now % 43200) * 0.008333;

    document.getElementById('secondHand').style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
    document.getElementById('minuteHand').style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
    document.getElementById('hourHand').style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
}

function startAnalogClock() {
    stopAnalogClock();
    intervalId = setInterval(updateAnalogClock, 1000);
}

function stopAnalogClock() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

function resetAnalogClock() {
    stopAnalogClock();
    now = 0;
    updateAnalogClock();
    startAnalogClock();
}

let hours = 0;
let minutes = 0;
let seconds = 0;
let digitalIntervalId = null;

function updateDigitalClock() {
    seconds++;
    
    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }
    
    if (minutes >= 60) {
        minutes = 0;
        hours++;
    }
    
    const format = (num) => num < 10 ? '0' + num : num;
    document.getElementById('stationarClock').textContent = `${format(hours)}:${format(minutes)}:${format(seconds)}`;
}

function startDigitalClock() {
    stopDigitalClock();
    digitalIntervalId = setInterval(updateDigitalClock, 1000);
}

function stopDigitalClock() {
    if (digitalIntervalId) {
        clearInterval(digitalIntervalId);
        digitalIntervalId = null;
    }
}

function resetDigitalClock() {
    stopDigitalClock();
    hours = 0;
    minutes = 0;
    seconds = 0;
    document.getElementById('stationarClock').textContent = '00:00:00';
    startDigitalClock();
}

function stopAllClocks() {
    stopAnalogClock();
    stopDigitalClock();
}

function startAllClocks() {
    startAnalogClock();
    startDigitalClock();
}

function resetAllClocks() {
    resetAnalogClock();
    resetDigitalClock();
}

startAllClocks();

document.getElementById("stop").addEventListener("click", stopAllClocks);
document.getElementById("continue").addEventListener("click", startAllClocks);
document.getElementById("again").addEventListener("click", resetAllClocks);