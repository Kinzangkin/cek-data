const XLSX = require('xlsx');

try {
    const workbook = XLSX.readFile('angga.xlsx');
    console.log("Found Sheets:", workbook.SheetNames);

    workbook.SheetNames.forEach(name => {
        const sheet = workbook.Sheets[name];
        // Get dimensions
        const range = XLSX.utils.decode_range(sheet['!ref']);
        console.log(`\nSheet: "${name}" has range ${sheet['!ref']} (${range.e.r + 1} rows)`);

        // Print first row (headers)
        const headers = [];
        for (let C = range.s.c; C <= range.e.c; ++C) {
            const cell = sheet[XLSX.utils.encode_cell({ r: 0, c: C })];
            headers.push(cell ? cell.v : `UNKNOWN_COL_${C}`);
        }
        console.log("Headers (Row 1):", headers.slice(0, 15)); // First 15 cols

        // Print 2nd row (data sample)
        const row2 = [];
        for (let C = range.s.c; C <= range.e.c; ++C) {
            const cell = sheet[XLSX.utils.encode_cell({ r: 1, c: C })];
            row2.push(cell ? cell.v : null);
        }
        console.log("Row 2 Sample:", row2.slice(0, 15));
    });

} catch (e) {
    console.error(e);
}
