var to_verify = new Array(9);

function F11(table_digits) {
    for (let i = 0; i < 9; i++) {
        to_verify[i] = table_digits[i].split(' ').map(item => parseInt(item, 10));
    }
    return to_verify;
}

// HTML formatting, CSS part in main.html
function F12() {
    let htmlString = "<table>";
    
    for (let i = 0; i < 9; i++) {
        htmlString += "<tr>";
        for (let j = 0; j < 9; j++) {
            htmlString += "<td>" + to_verify[i][j] + "</td>";
        }
        htmlString += "</tr>";
    }
    htmlString += "</table>";
    
    document.body.innerHTML += htmlString;
}