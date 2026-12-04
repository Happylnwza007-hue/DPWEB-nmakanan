
document.getElementById("calculator").addEventListener("submit", function(e) {
    e.preventDefault();

    let a = document.getElementById("left").value;
    let b = document.getElementById("right").value;
    let op = document.getElementById("operator").value;

    if (!/^\d+$/.test(a) || !/^\d+$/.test(b)) {
        alert("Error :(");
        return;
    }

    a = Number(a);
    b = Number(b);

    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) {
        alert("Error :(");
        return;
    }

    if ((op === "/" || op === "%") && b === 0) {
        alert("It's over 9000!");
        return;
    }

    let result;

    switch (op) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/": result = a / b; break;
        case "%": result = a % b; break;
    }

    alert(result);
    console.log(result);
});

setInterval(function() {
    alert("Please, use me...");
}, 30000);
