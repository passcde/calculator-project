const dispaly = document.getElementById("display");

function appendValue(value) {
     dispaly.value += value;
}

function clearDisplay() {
    dispaly.value += value;
}

function clearDisplay() {
    dispaly.value = "";
}

function deleteLast() {
    dispaly.value = dispaly.value.slice(0, -1);
}

function calculateResult() {
    try {
        dispaly.value = eval(display.value);
    } catch {
        display.value = "syntaxError";
    }
}