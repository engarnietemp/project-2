// Helper for F31
function extractRow(to_verify, line_number) {
   return to_verify[line_number];
}

// Helper for F32
function extractColumn(to_verify, column_number) {
   let extracted_column = [];
   
   for (let i = 0; i < 9; i++) {
       extracted_column.push(to_verify[i][column_number]);
   }
   return extracted_column;
}

// Helper for F33
function extractRegion(to_verify, region_number) {
   let extracted_region = [];
   
   const startRow = Math.floor(region_number / 3) * 3;
   const startCol = (region_number % 3) * 3;

   for (let i = 0; i < 3; i++) {
       for (let j = 0; j < 3; j++) {
           extracted_region.push(to_verify[startRow + i][startCol + j]);
       }
   }
   return extracted_region;
}

// Centralized display function
function displayErrors(errorType, errorNumber, values) {
    let errorMessage = `${errorType} ${errorNumber} incorrect`;
    
    let tableHTML = '<table style="display: inline-table; border-collapse: collapse; margin-left: 10px; vertical-align: middle;"><tr>';
    for (let i = 0; i < values.length; i++) {
        tableHTML += `<td style="border: 1px solid #333; padding: 4px; text-align: center; width: 30px;">${values[i]}</td>`;
    }
    tableHTML += '</tr></table>';
    
    console.log(`${errorMessage}     ${values.join('  ')}`);
    document.body.innerHTML += `<div style="font-family: monospace; margin: 5px 0; display: flex; align-items: center;">
        <span>${errorMessage}</span>
        ${tableHTML}
    </div>`;
}

function F31(to_verify) {
   for (let i = 0; i < 9; i++) {
       let row = extractRow(to_verify, i);
       if (!F21(row)) {
           displayErrors("Line", i + 1, row);
       }
   }
}

function F32(to_verify) {
   for (let i = 0; i < 9; i++) {
       let column = extractColumn(to_verify, i);
       if (!F21(column)) {
           displayErrors("Column", i + 1, column);
       }
   }
}

function F33(to_verify) {
   for (let i = 0; i < 9; i++) {
       let region = extractRegion(to_verify, i);
       if (!F21(region)) {
           displayErrors("Region", i + 1, region);
       }
   }
}