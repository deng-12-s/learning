// Display element
const display = document.getElementById('display');

// Append number to display
function appendNumber(num) {
    if (num === '.' && display.value.includes('.')) {
        return; // Prevent multiple decimal points
    }
    display.value += num;
}

// Append operator to display
function appendOperator(operator) {
    if (display.value === '') return; // Don't allow operator at start
    
    const lastChar = display.value[display.value.length - 1];
    
    // Prevent multiple operators in a row
    if (['+', '-', '*', '/'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
    } else {
        display.value += operator;
    }
}

// Clear the display
function clearDisplay() {
    display.value = '';
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculateResult() {
    try {
        // Evaluate the expression
        const result = eval(display.value);
        
        // Check if result is a valid number
        if (isNaN(result) || !isFinite(result)) {
            display.value = 'Error';
            return;
        }
        
        // Round to 10 decimal places to avoid floating point errors
        display.value = Math.round(result * 10000000000) / 10000000000;
    } catch (error) {
        display.value = 'Error';
    }
}

// Allow keyboard input
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault();
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculateResult();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});