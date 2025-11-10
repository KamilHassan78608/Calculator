let input_Box = document.getElementById("input");
let operand = "+";
let firstValue, secondValue, resultValue;

const doclear = () => {
    input_Box.value = ""
    firstValue = ""
    secondValue = ""
    resultValue = ""
};

const getElement = (e) => {
    input_Box.value = input_Box.value + e.innerText
}

const doadd = () => {
    firstValue = input_Box.value;
    operand = "+";
    input_Box.value = "";
}
const dosub = () => {
    firstValue = input_Box.value;
    operand = "-";
    input_Box.value = "";
}
const doMultiply = () => {
    firstValue = input_Box.value;
    operand = "*";
    input_Box.value = "";
}
const doDivide = () => {
    firstValue = input_Box.value;
    operand = "/";
    input_Box.value = "";
}



const dooper = () => {
    secondValue = input_Box.value;
    if (operand == "+") {
        resultValue = parseInt(firstValue) + parseInt(secondValue);
        input_Box.value = resultValue;
    }
    else if(operand == "-"){
        resultValue = parseInt(firstValue) - parseInt(secondValue);
        input_Box.value = resultValue;
    }
    else if(operand == "*"){
        resultValue = parseInt(firstValue) * parseInt(secondValue);
        input_Box.value = resultValue;
    }
    else if(operand == "/"){
        resultValue = parseInt(firstValue) / parseInt(secondValue);
        input_Box.value = resultValue;
    }
}