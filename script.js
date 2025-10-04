const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
const operators = ['+', '-', '*', '/'];

buttons.forEach(button => {
  const value = button.dataset.value;
  const action = button.dataset.action;

  button.addEventListener('click', () => {
    if (action === 'clear') {
      currentInput = '';
    } else if (action === 'delete') {
      currentInput = currentInput.slice(0, -1);
    } else if (action === 'calculate') {
      try {
        if (isValidExpression(currentInput)) {
          currentInput = eval(currentInput).toString();
        } else {
          currentInput = 'Error';
        }
      } catch {
        currentInput = 'Error';
      }
    } else if (value) {
      const lastChar = currentInput.slice(-1);
      if (operators.includes(value)) {
        if (currentInput === '' || operators.includes(lastChar)) {
          return;
        }
      }
      currentInput += value;
    }

    updateDisplay();
  });
});

function updateDisplay() {
  display.textContent = currentInput || '0';
}

function isValidExpression(expr) {
  return /^[0-9.+\-*/]+$/.test(expr) && !/[+\-*/]{2,}/.test(expr);
}
