const display = document.getElementById("display");

function addOnscreen(input)
{
    display.value += input;
}
function clearDisp()
{
    display.value = "";
}

function calculate()
{
    try {
        display.value =eval(display.value);
    } catch (error) {
        display.value = "ERROR";
    }
}
