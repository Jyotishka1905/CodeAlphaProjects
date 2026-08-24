let currentNumber = "";
let previousNumber = "";
let operation = null;

const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");

function updateDisplay() {
    currentDisplay.textContent = currentNumber || "0";

    if (operation && previousNumber) {
        previousDisplay.textContent =
            `${previousNumber} ${getOperatorSymbol(operation)}`;
    } else {
        previousDisplay.textContent = "";
    }
}

function appendNumber(number) {
    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    if (number === "." && currentNumber === "") {
        currentNumber = "0";
    }

    currentNumber += number;
    updateDisplay();
}

function chooseOperator(selectedOperation) {
    if (currentNumber === "" && previousNumber === "") {
        return;
    }

    if (currentNumber !== "" && previousNumber !== "") {
        calculate();
    }

    if (currentNumber !== "") {
        previousNumber = currentNumber;
        currentNumber = "";
    }

    operation = selectedOperation;
    updateDisplay();
}

function calculate() {
    if (previousNumber === "" || currentNumber === "" || !operation) {
        return;
    }

    const firstNumber = parseFloat(previousNumber);
    const secondNumber = parseFloat(currentNumber);

    let result;

    switch (operation) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentDisplay.textContent = "Cannot divide by 0";
                previousDisplay.textContent = "";
                currentNumber = "";
                previousNumber = "";
                operation = null;
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    currentNumber = String(
        Math.round((result + Number.EPSILON) * 100000000) / 100000000
    );

    previousNumber = "";
    operation = null;

    updateDisplay();
}

function clearCalculator() {
    currentNumber = "";
    previousNumber = "";
    operation = null;
    updateDisplay();
}

function deleteNumber() {
    currentNumber = currentNumber.slice(0, -1);
    updateDisplay();
}

function getOperatorSymbol(operator) {
    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    return symbols[operator];
}

document.addEventListener("keydown", (event) => {
    const key = event.key;

    if ((key >= "0" && key <= "9") || key === ".") {
        appendNumber(key);
    }

    if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        deleteNumber();
    }

    if (key === "Escape" || key.toLowerCase() === "c") {
        clearCalculator();
    }
});

updateDisplay();