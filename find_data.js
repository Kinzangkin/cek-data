const XLSX = require('xlsx');

const TARGET_ID = "2025.DSUT.1.001";
const TARGET_VAL = "2025.DSUT.1.001"; // exact string

try {
    const workbook = XLSX.readFile('angga.xlsx');
    let found = false;

    console.log("Searching for:", TARGET_ID);

    workbook.SheetNames.forEach(sheetName => {
        const sheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        data.forEach((row, rIndex) => {
            row.forEach((cell, cIndex) => {
                const searchStr = String(cell).trim();
                if (searchStr.includes("2025.DSUT.1.001")) {
                    console.log(`\n!!! FOUND in Sheet "${sheetName}" at Row ${rIndex}, Col ${cIndex} !!!`);
                    console.log("Row Data:", JSON.stringify(row));
                    found = true;

                    // Also print headers (Row 0 or 1 typically)
                    console.log("Header (Row 0):", JSON.stringify(data[0]));
                    console.log("Header (Row 1):", JSON.stringify(data[1]));
                }
            });
        });
    });

    if (!found) {
        console.log("ID NOT FOUND in any sheet.");
    }

} catch (e) {
    console.error(e);
}
