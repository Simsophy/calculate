alert("Thanks for 50 upvotes! 🎉");

window.onload = () => {
    /* ===============================
       ELEMENT SELECTION
    =============================== */
    const themeToggle = document.getElementById('theme-toggle'); // checkbox
    const body = document.body;
    const expressionDisplay = document.getElementById('expression'); // shows expression
    const resultDisplay = document.getElementById('result');         // shows result
    const buttons = document.querySelectorAll('.buttons button');   // all buttons

    /* ===============================
       VARIABLES
    =============================== */
    let expression = '';   // current expression string
    let result = '';       // current result string
    let lastInput = '';    // last key or button pressed

    /* ===============================
       LIVE CALCULATION FUNCTION
    =============================== */
    function calculateLive() {
        try {
            const formattedExpression = expression.replace(
                /(\d+)%/g,
                (_, num) => num / 100
            );
            result = eval(formattedExpression).toString();
        } catch {
            result = '';
        }
    }

    /* ===============================
       THEME TOGGLE
    =============================== */
    themeToggle.addEventListener('change', () => {
        body.classList.toggle('dark');
        const themeText = document.querySelector('.theme-text');
        themeText.textContent = themeToggle.checked
            ? "Switch to light"
            : "Switch to dark";
    });

    /* ===============================
       BUTTON CLICK HANDLING
    =============================== */
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.textContent;

            if (value === 'AC') {
                expression = '';
                result = '';
                lastInput = '';
            } else if (value === '=') {
                try {
                    const formattedExpression = expression.replace(
                        /(\d+)%/g,
                        (_, num) => num / 100
                    );
                    result = eval(formattedExpression).toString();
                } catch {
                    result = 'Error';
                }
            } else if (['+', '-', '*', '/'].includes(value)) {
                if (!['+', '-', '*', '/'].includes(lastInput) && expression !== '') {
                    expression += value;
                    lastInput = value;
                }
            } else if (value === '%') {
                if (/\d$/.test(expression)) {
                    expression += '%';
                    lastInput = value;
                }
            } else { // numbers, dot, brackets
                expression += value;
                lastInput = value;
            }

            if (value !== 'AC' && value !== '=') {
                calculateLive();
            }

            // Update display
            expressionDisplay.textContent = expression;
            resultDisplay.textContent = result;

            // Add/remove 'long' class if needed
            if (expression.length > 10 || result.length > 10) {
                expressionDisplay.classList.add('long');
                resultDisplay.classList.add('long');
            } else {
                expressionDisplay.classList.remove('long');
                resultDisplay.classList.remove('long');
            }
        });
    });

    /* ===============================
       KEYBOARD INPUT HANDLING
    =============================== */
    document.addEventListener('keydown', (e) => {
        const key = e.key;

        // Numbers
        if (!isNaN(key)) {
            expression += key;
            lastInput = key;
        }
        // Operators
        else if (['+', '-', '*', '/'].includes(key)) {
            if (!['+', '-', '*', '/'].includes(lastInput) && expression !== '') {
                expression += key;
                lastInput = key;
            }
        }
        // Decimal
        else if (key === '.') {
            expression += '.';
            lastInput = '.';
        }
        // Percentage
        else if (key === '%') {
            if (/\d$/.test(expression)) {
                expression += '%';
                lastInput = '%';
            }
        }
        // Brackets
        else if (key === '(' || key === ')') {
            expression += key;
            lastInput = key;
        }
        // Enter = calculate
        else if (key === 'Enter') {
            e.preventDefault();
            try {
                const formattedExpression = expression.replace(
                    /(\d+)%/g,
                    (_, num) => num / 100
                );
                result = eval(formattedExpression).toString();
            } catch {
                result = 'Error';
            }
        }
        // Backspace = delete
        else if (key === 'Backspace') {
            expression = expression.slice(0, -1);
            lastInput = expression.slice(-1);
        }
        // Escape = clear all
        else if (key === 'Escape') {
            expression = '';
            result = '';
            lastInput = '';
        } else {
            return; // ignore other keys
        }

        // Live calculation while typing
        if (key !== 'Enter' && key !== 'Escape') {
            calculateLive();
        }

        // Update screen
        expressionDisplay.textContent = expression;
        resultDisplay.textContent = result;

        // Add/remove 'long' class for big numbers
        if (expression.length > 10 || result.length > 10) {
            expressionDisplay.classList.add('long');
            resultDisplay.classList.add('long');
        } else {
            expressionDisplay.classList.remove('long');
            resultDisplay.classList.remove('long');
        }
    });
};
