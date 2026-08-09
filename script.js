```javascript
let currentAngle = 0;
let movementCount = 0;
let tracking = false;

function setAngle(angle) {

    tracking = false;

    currentAngle = angle;

    movementCount++;

    document.getElementById("movingPanel").style.transform =
        "rotate(" + (angle - 45) + "deg)";

    document.getElementById("angle").innerText =
        angle + "°";

    document.getElementById("mode").innerText =
        "MANUAL";

    document.getElementById("status").innerText =
        "🟢 Panel moved to " + angle + "°";

    updateEfficiency();
    updateMoves();
}


function autoTrack() {

    tracking = true;

    document.getElementById("mode").innerText =
        "AUTO TRACKING";

    document.getElementById("status").innerText =
        "☀️ Tracking the Sun...";

    trackSun();
}


function trackSun() {

    if (!tracking) {
        return;
    }

    let newAngle =
        Math.floor(Math.random() * 91);

    currentAngle = newAngle;

    movementCount++;

    document.getElementById("movingPanel").style.transform =
        "rotate(" + (newAngle - 45) + "deg)";

    document.getElementById("angle").innerText =
        newAngle + "°";

    updateEfficiency();
    updateMoves();

    setTimeout(trackSun, 3000);
}


function updateEfficiency() {

    let difference = Math.abs(45 - currentAngle);

    let efficiency =
        100 - (difference * 0.6);

    efficiency =
        Math.max(50, Math.round(efficiency));

    document.getElementById("efficiency").innerText =
        efficiency + "%";
}


function updateMoves() {

    document.getElementById("moves").innerText =
        movementCount;
}


function resetPanel() {

    tracking = false;

    currentAngle = 0;

    movementCount++;

    document.getElementById("movingPanel").style.transform =
        "rotate(-45deg)";

    document.getElementById("angle").innerText =
        "0°";

    document.getElementById("mode").innerText =
        "MANUAL";

    document.getElementById("status").innerText =
        "🔄 Panel reset";

    updateEfficiency();
    updateMoves();
}
```
