const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const value = button.innerHTML;
        if (value === 'AC') {
            display.value = '';
        } else if (value === 'DEL') {
            display.value = display.value.slice(0, -1);
        } else if (value === '=') {
            try {
                display.value = eval(display.value);
            } catch (e) {
                display.value = 'Error';
            }
        } else {
            display.value += value;
        }
    });
});
document.addEventListener('keydown', (e) => {
    if (e.key == 'Escape') {
        display.value = ' ';
    } else if (e.key === 'Backspace') {
        display.value.slice(0, -1);
    } else if (e.key === 'Enter' || e.key === '=') {
        try {
            display.value = eval(display.value);
        }
        catch (e) {
            display.value = 'Error';
        }
    } else if ('0123456789.+*/%'.includes(e.key)) {
        display.value += e.key;
    }
});


