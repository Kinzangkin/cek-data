const XLSX = require('xlsx');

try {
    const workbook = XLSX.readFile('angga.xlsx');

    // Find MKR sheet
    let mkrSheetName = workbook.SheetNames.find(n => n.toLowerCase().includes("mkr"));
    if (!mkrSheetName) mkrSheetName = workbook.SheetNames[0]; // Fallback to first sheet

    console.log(`Scanning Sheet: "${mkrSheetName}" for potential IDs (Column A/B)...`);

    const sheet = workbook.Sheets[mkrSheetName];
    const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    console.log("\n--- Sample Nomor Friske ---");
    // Skip header (row 0), take next 20 rows
    let count = 0;
    for (let i = 1; i < data.length; i++) {
        const row = data[i];
        if (!row || row.length === 0) continue;

        // Check Col 0 (A) and Col 1 (B)
        const col0 = row[0];
        const col1 = row[1];

        // Simple heuristic: looks like an ID (contains dots or numbers/letters, not just "No")
        if (col0 && String(col0).length > 5) {
            console.log(`Row ${i + 1}: ${col0} (Column A)`);
            count++;
        } else if (col1 && String(col1).length > 5) {
            console.log(`Row ${i + 1}: ${col1} (Column B)`);
            count++;
        }

        if (count >= 10) break;
    }

    if (count === 0) {
        console.log("No obvious IDs found in first 20 rows.");
        console.log("Header Row:", data[0]);
        console.log("Row 1:", data[1]);
    }

} catch (e) {
    console.error("Error:", e.message);
}
