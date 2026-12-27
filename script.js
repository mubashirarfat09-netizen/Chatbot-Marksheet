// Chatbot
const chatBox = document.getElementById("chatBox");
const userMessage = document.getElementById("userMessage");
const sendBtn = document.getElementById("sendBtn");

function addMessage(sender, message) {
    const bubble = document.createElement("p");
    bubble.textContent = sender + ": " + message;
    chatBox.appendChild(bubble);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const message = userMessage.value.trim();
    if (!message) return;

    addMessage("You", message);
    const text = message.toLowerCase();
    let reply = "Sorry, I don't understand. Type help.";

    if (/\b(hi|hello|hey|salam)\b/.test(text)) {
        reply = "Hello! How can I help you?";
    } else if (text.includes("name")) {
        reply = "My name is Smart Chatbot.";
    } else if (text.includes("marksheet")) {
        reply = "Enter your name and marks for all five subjects, then click Generate Marksheet.";
    } else if (text.includes("help")) {
        reply = "You can ask me about my name, marksheet or result.";
    } else if (text.includes("result")) {
        reply = "The marksheet calculates your total, percentage, grade and Pass/Fail result.";
    } else if (text.includes("thank")) {
        reply = "You're welcome!";
    }

    addMessage("Bot", reply);
    userMessage.value = "";
    userMessage.focus();
}

sendBtn.addEventListener("click", sendMessage);
userMessage.addEventListener("keydown", function (event) {
    if (event.key === "Enter") sendMessage();
});

// Marksheet
document.getElementById("calculateBtn").addEventListener("click", function () {
    const name = document.getElementById("studentName").value.trim();
    const subjects = ["english", "maths", "computer", "physics", "chemistry"];
    const inputs = subjects.map(id => document.getElementById(id));
    const result = document.getElementById("result");

    if (!name || inputs.some(input =>
        input.value === "" || !input.checkValidity()
    )) {
        result.textContent = "Enter your name and marks from 0 to 100 for every subject.";
        return;
    }

    const marks = inputs.map(input => Number(input.value));
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const percentage = (total / 500) * 100;
    const passed = marks.every(mark => mark >= 40);

    let grade = "F";
    if (passed) {
        if (percentage >= 90) grade = "A+";
        else if (percentage >= 80) grade = "A";
        else if (percentage >= 70) grade = "B";
        else if (percentage >= 60) grade = "C";
        else if (percentage >= 50) grade = "D";
        else grade = "E";
    }

    result.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Marksheet Result";
    result.appendChild(heading);

    const lines = [
        "Student Name: " + name,
        "Total Marks: " + total + " / 500",
        "Percentage: " + percentage.toFixed(2) + "%",
        "Grade: " + grade,
        "Result: " + (passed ? "PASS" : "FAIL")
    ];

    lines.forEach(line => {
        const p = document.createElement("p");
        p.textContent = line;
        result.appendChild(p);
    });
});