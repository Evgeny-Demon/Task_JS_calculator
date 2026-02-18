let lastOperand = 0;
let operation = null;

const inputWindow = document.getElementById('inputWindow');


document.getElementById('btn_clr').addEventListener('click', function () {
    lastOperand = 0;
    operation = null;
    inputWindow.value = '';
})

document.getElementById('btn_1').addEventListener('click', function () {
    
    inputWindow.value += '1';
})

document.getElementById('btn_2').addEventListener('click', function () {
    
    inputWindow.value += '2';
})

document.getElementById('btn_3').addEventListener('click', function () {
    
    inputWindow.value += '3';
})

document.getElementById('btn_4').addEventListener('click', function () {
    
    inputWindow.value += '4';
})

document.getElementById('btn_5').addEventListener('click', function () {
    
    inputWindow.value += '5';
})

document.getElementById('btn_6').addEventListener('click', function () {
    
    inputWindow.value += '6';
})

document.getElementById('btn_7').addEventListener('click', function () {
    
    inputWindow.value += '7';
})

document.getElementById('btn_8').addEventListener('click', function () {
    
    inputWindow.value += '8';
})

document.getElementById('btn_9').addEventListener('click', function () {
    
    inputWindow.value += '9';
})

document.getElementById('btn_0').addEventListener('click', function () {
    
    inputWindow.value += '0';
})

//сумма
document.getElementById('btn_sum').addEventListener('click', function () {
    lastOperand = inputWindow.value;
    operation = 'sum';
    inputWindow.value = '';
    console.log(lastOperand);
    console.log(operation);
})

//разность
document.getElementById('btn_difference').addEventListener('click', function () {
    lastOperand = inputWindow.value;
    operation = 'difference';
    inputWindow.value = '';
    console.log(lastOperand);
    console.log(operation);
})

//умножение
document.getElementById('btn_multiplication').addEventListener('click', function() {
    lastOperand = inputWindow.value;
    operation = 'multiplication';
    inputWindow.value = '';
    console.log(lastOperand);
    console.log(operation);    
})

//деление
document.getElementById('btn_division').addEventListener('click', function() {
    lastOperand = inputWindow.value;
    operation = 'division';
    inputWindow.value = '';
    console.log(lastOperand);
    console.log(operation);    
})

//корень
document.getElementById('btn_root').addEventListener('click', function() {
    lastOperand = inputWindow.value;
    inputWindow.value += '√';
    operation = 'root';
    console.log(lastOperand);
    console.log(operation);
})

//равно
document.getElementById('btn_calc').addEventListener('click', function () {
    
    if (operation === 'sum') {
        const result = parseInt(inputWindow.value) + parseInt(lastOperand);
        lastOperand = 0;
        operation = null;
        console.log(result);
        inputWindow.value = result;
    };

    if (operation === 'difference') {
        const result = parseInt(lastOperand) - parseInt(inputWindow.value);
        lastOperand = 0;
        peration = null;
        console.log(result);
        inputWindow.value = result;
    };

    if (operation === 'multiplication') {
        const result = parseInt(inputWindow.value) * parseInt(lastOperand);
        lastOperand = 0;
        operation = null;
        console.log(result);
        inputWindow.value = result;
    };

    if (operation === 'division') {
        const result = parseInt(lastOperand) / parseInt(inputWindow.value);
        lastOperand = 0;
        operation = null;
        console.log(result);
        inputWindow.value = result;
    };

    if (operation === 'root') {
        const result = Math.sqrt(parseInt(lastOperand));
        lastOperand = 0;
        operation = null;
        console.log(result);
        inputWindow.value = result;
    };
})







