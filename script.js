const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const clearBtn = document.querySelector(".clear");
const equalBtn = document.querySelector(".equal");
const deleteBtn = document.querySelector(".delete");


let expression = "";

function updateDisplay(){
    display.value = expression;
}

function appendValue(value){
    expression += value;
    updateDisplay();
}

function clearDisplay(){
    expression = "";
    updateDisplay();
}

function deleteLast(){
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate(){
    expression = eval(expression).toString();
    updateDisplay();
}

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        const value = button.textContent;

        if(value === "AC"){

            clearDisplay();

        }else if(value === "⌫"){

            deleteLast();

        }else if(value === "="){

            calculate();

        }else{

            appendValue(value);

        }

    });

});