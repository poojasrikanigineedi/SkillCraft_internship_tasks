let display = document.getElementById("display");

function one(value)
{
    display.value += value;
}

function two(value)
{
    display.value += value;
}

function three(value)
{
    display.value += value;
}

function four(value)
{
    display.value += value;
}

function five(value)
{
    display.value += value;
}

function six(value)
{
    display.value += value;
}

function seven(value)
{
    display.value += value;
}

function eight(value)
{
    display.value += value;
}

function nine(value)
{
    display.value += value;
}

function zero(value)
{
    display.value += value;
}


function addition(value)
{
    display.value += value;
}

function subtraction(value)
{
    display.value += value;
}

function multiplication(value)
{
    display.value += value;
}

function division(value)
{
    display.value += value;
}

function decimal(value)
{
    display.value += value;
}

function mod(value)
{
    display.value += value;
}


function clearDisplay()
{
    display.value = "";
}

function removeLast()
{
    display.value = display.value.slice(0, -1);
}
let bracketCount = 0;

function bracket()
{
    let lastChar = display.value.slice(-1);

    if (
        display.value === "" ||
        lastChar === "+" ||
        lastChar === "-" ||
        lastChar === "*" ||
        lastChar === "/" ||
        lastChar === "%"
    )
    {
        display.value += "(";
        bracketCount++;
    }
    else if (bracketCount > 0)
    {
        display.value += ")";
        bracketCount--;
    }
    else
    {
        display.value += "(";
        bracketCount++;
    }
}
function calculate()
{
    try
    {
        let expression = display.value.replace(/x/g, "*");
        display.value = eval(expression);
    }

    catch
    {
        display.value = "Error";
    }
}