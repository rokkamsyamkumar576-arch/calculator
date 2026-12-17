const display = document.querySelector("#display");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let firstNumber = null;
let currentOperator = null;
let startNewNumber = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function enterNumber(number) {
  if (startNewNumber || currentInput === "0") {
    currentInput = number;
    startNewNumber = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function enterDecimal() {
  if (startNewNumber) {
    currentInput = "0";
    startNewNumber = false;
  }
  if (!currentInput.includes(".")) {
    currentInput += ".";
    updateDisplay();
  }
}

function calculate() {
  if (currentOperator === null || firstNumber === null) return;

  const secondNumber = Number(currentInput);
  let result;

  switch (currentOperator) {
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
      result = secondNumber === 0 ? "Cannot divide by zero" : firstNumber / secondNumber;
      break;
  }

  currentInput = typeof result === "number" ? String(Number(result.toFixed(8))) : result;
  firstNumber = null;
  currentOperator = null;
  startNewNumber = true;
  updateDisplay();
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) {
    enterNumber(button.dataset.number);
  } else if (button.dataset.operator) {
    firstNumber = Number(currentInput);
    currentOperator = button.dataset.operator;
    startNewNumber = true;
  } else if (button.dataset.action === "decimal") {
    enterDecimal();
  } else if (button.dataset.action === "equals") {
    calculate();
  } else if (button.dataset.action === "clear") {
    currentInput = "0";
    firstNumber = null;
    currentOperator = null;
    startNewNumber = false;
    updateDisplay();
  }
});