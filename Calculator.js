let isCalculated = false; 

function appendToDisplay(value) {
    const result = document.getElementById("result");
    const expression = document.getElementById("expression");
    const operators = ["+", "-", "×", "÷"];
    
    if (isCalculated) {
        result.textContent = value;
        expression.textContent = "";
        isCalculated = false;
        return;
    } 
    
    if (result.textContent === "0" && !operators.includes(value)) {
        result.textContent = value;
        return;      
    } 
     const lastChar = result.textContent.slice(-1);

    if (operators.includes(value)) {
        if(result.textContent === "0" || result.textContent === "") {
            return;
        } if (operators.includes(lastChar)) {
        result.textContent = result.textContent.slice(0, -1) + value;
        return;
        } 
    }  

    if (value === ".") {
        let lastSegment = result.textContent;

        for (const op of operators) {
            const parts = lastSegment.split(op);
            lastSegment = parts[parts.length -1];    
        }
        if(lastSegment.includes(".")) {
            return;
        }
    }

    result.textContent += value;
}
function clearDisplay() {
    const expression = document.getElementById("expression");
    const result = document.getElementById("result");

    expression.textContent = "";
    result.textContent = "0";
}
function backspace() {
    const result = document.getElementById("result");
    result.textContent = result.textContent.slice(0, -1);

    if(result.textContent === "") {
        result.textContent = "0";
    }
}
function calculateResult() {
    const expression = document.getElementById("expression");
    const result = document.getElementById("result");
    let checkText = result.textContent;
    
    checkText = checkText.replaceAll("×", "*").replaceAll("÷", "/");

    try {
        expression.textContent = result.textContent + " =";
        
        const calculation = eval(checkText);
        result.textContent = calculation;
        
        isCalculated = true;
    } catch(error) {
        result.textContent = "Error";
    }   
}
function toggleSign() {
    const result = document.getElementById("result");
    let currentText = result.textContent;

    if (!currentText || currentText === "0") {
        return;
    } 
    if (currentText.startsWith("-")) {
        result.textContent = currentText.slice(1);
    } else {
        result.textContent = "-" + currentText;
    }
}

function percentage() {
    const result = document.getElementById("result");

    result.textContent = parseFloat(result.textContent) / 100;
}