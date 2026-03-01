let lightOn = false;
let doorLocked = true;
let securityActive = false;
let alarmActive = false;

let socket;

// WebSocket connection with auto-reconnect
function connectWebSocket() {
    socket = new WebSocket("ws://localhost:8080");

    socket.onopen = function () {
        console.log("Connected to serial WebSocket");
    };

    socket.onmessage = function (event) {
        const data = event.data.trim().split(",");

        if (data.length >= 4) {
            let temperature = data[0];
            let humidity = data[1];
            let gas = data[2];
            let ldr = data[3];

            document.getElementById("tempValue").textContent = temperature;
            document.getElementById("humidityValue").textContent = humidity;
            document.getElementById("gasValue").textContent = gas;
            document.getElementById("ldrValue").textContent = ldr;
        }
    };

    socket.onerror = function () {
        console.log("WebSocket error — retrying...");
    };

    socket.onclose = function () {
        console.log("WebSocket closed — reconnecting...");
        setTimeout(connectWebSocket, 3000);
    };
}

// Start WebSocket
connectWebSocket();

// Toggle Light
function toggleLight() {
    lightOn = !lightOn;
    let lightStatus = document.getElementById("lightStatus");
    lightStatus.textContent = lightOn ? "ON" : "OFF";
    lightStatus.style.color = lightOn ? "green" : "red";
}

// Change temperature (UI only)
function changeTemp(value) {
    let tempElement = document.getElementById("tempValue");
    let heaterElement = document.getElementById("heaterValue");

    tempElement.textContent = value;

    let currentHeater = parseInt(heaterElement.textContent);

    if (currentHeater > value) {
        heaterElement.textContent = value;
    }
}

// Heater change (UI only)
function heaterchange(value) {
    let tempElement = document.getElementById("tempValue");
    let heaterElement = document.getElementById("heaterValue");

    let currentTemp = parseInt(tempElement.textContent);

    if (value <= currentTemp) {
        heaterElement.textContent = value;
    } else {
        heaterElement.textContent = currentTemp;
        console.log("Heater cannot exceed temperature!");
        alert("Heater setting cannot be higher than the temperature!");
    }
}

// Door toggle
function toggleDoor() {
    doorLocked = !doorLocked;
    let doorStatus = document.getElementById("doorStatus");
    doorStatus.textContent = doorLocked ? "Locked" : "Unlocked";
    doorStatus.style.color = doorLocked ? "green" : "red";
}

// Security toggle
function toggleSecurity() {
    securityActive = !securityActive;
    let securityStatus = document.getElementById("securityStatus");
    securityStatus.textContent = securityActive ? "Active" : "Inactive";
    securityStatus.style.color = securityActive ? "green" : "red";
}

// Login session check
const username = localStorage.getItem("userName");

if (!username) {
    window.location.href = "login.html";
} else {
    document.getElementById("welcomeText").textContent =
        "Welcome, " + username;
}

// Logout
function logout() {
    localStorage.removeItem("userName");
    window.location.href = "login.html";
}