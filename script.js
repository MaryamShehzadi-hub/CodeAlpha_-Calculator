
const display = document.getElementById("display");
const historyList = document.getElementById("history-list");

function appendValue(value) {
    if (display.value === "Error" || display.value === "Cannot divide by zero") {
        display.value = "";
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    const expression = display.value;

    if (expression.trim() === "") {
        return;
    }

    if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
        display.value = "Error";
        return;
    }

    try {
        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            display.value = "Cannot divide by zero";
            return;
        }

        const finalResult = Number(result.toFixed(10));

        addHistory(expression, finalResult);
        display.value = finalResult;

    } catch {
        display.value = "Error";
    }
}

function addHistory(expression, result) {
    if (historyList.children.length === 1 &&
        historyList.children[0].textContent === "No calculations yet") {
        historyList.innerHTML = "";
    }

    const item = document.createElement("li");
    item.textContent = expression + " = " + result;

    historyList.prepend(item);
}

function clearHistory() {
    historyList.innerHTML = "<li>No calculations yet</li>";
}

function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const themeButton = document.getElementById("theme-toggle");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "🌙";
    } else {
        themeButton.textContent = "☀️";
    }
}

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9.+\-*/%]$/.test(key)) {
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape") {
        clearDisplay();
    }
});
