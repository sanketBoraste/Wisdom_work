
const display = document.getElementById("display");

// Add arithmetic operator
function addOperator(operator) {
    display.value += operator;
    display.focus();
}

// Clear text area
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    let expression = display.value;
    let operators = ["+", "-", "*", "/", "%"];
    let operator = "";
    let result;

    // Find arithmetic operator
    for (let i = 0; i < operators.length; i++) {
        if (expression.includes(operators[i])) {
            operator = operators[i];
            break;
        }
    }

    if (operator === "") {
        display.value = "Invalid Expression";
        return;
    }

    // Separate two numbers
    let numbers = expression.split(operator);

    if (numbers.length !== 2 ||
        numbers[0].trim() === "" ||
        numbers[1].trim() === "") {
        display.value = "Invalid Expression";
        return;
    }

    let num1 = Number(numbers[0]);
    let num2 = Number(numbers[1]);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        display.value = "Invalid Expression";
        return;
    }

    // Perform arithmetic operation
    switch (operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            result = num1 / num2;
            break;

        case "%":
            result = num1 % num2;
            break;
    }

    if (!Number.isFinite(result)) {
        display.value = "Error";
    } else {
        display.value = result;
    }
}
