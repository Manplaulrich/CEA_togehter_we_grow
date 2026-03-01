const { SerialPort } = require("serialport");

const port = new SerialPort({
    path: "COM1",
    baudRate: 9600
});

port.on("open", () => console.log("Connected to COM1"));
port.on("data", data => console.log("Received:", data.toString()));