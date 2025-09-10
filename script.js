let currentInput = "";
let operator = "";
let firstNumber = "";

// Append number
function appendNumber(number) {
  currentInput += number;
  document.getElementById("display").value = currentInput;
}

// Decimal point
function appendDecimal() {
  if (!currentInput.includes(".")) {
    currentInput += ".";
    document.getElementById("display").value = currentInput;
  }
}

// Set operator
function setOperator(op) {
  if (currentInput === "") return;
  firstNumber = currentInput;
  operator = op;
  currentInput = "";
}

// Calculate result
function calculate() {
  if (currentInput === "" || firstNumber === "") return;

  let result;
  const num1 = parseFloat(firstNumber);
  const num2 = parseFloat(currentInput);

  switch (operator) {
    case "+": result = num1 + num2; break;
    case "-": result = num1 - num2; break;
    case "*": result = num1 * num2; break;
    case "/": result = num2 === 0 ? "Error" : num1 / num2; break;
    default: return;
  }

  document.getElementById("display").value = result;
  currentInput = result.toString();
  operator = "";
  firstNumber = "";
}

// Clear display
function clearDisplay() {
  currentInput = "";
  operator = "";
  firstNumber = "";
  document.getElementById("display").value = "";
}

// Backspace
function backspace() {
  currentInput = currentInput.slice(0, -1);
  document.getElementById("display").value = currentInput;
}

// Percentage
function percentage() {
  if (currentInput !== "") {
    currentInput = (parseFloat(currentInput) / 100).toString();
    document.getElementById("display").value = currentInput;
  }
}
