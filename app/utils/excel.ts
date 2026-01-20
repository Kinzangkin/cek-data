import * as XLSX from "xlsx";

export interface BeritaAcaraData {
    nomorFriske: string;
    nilaiPekerjaan: number;
    uraianPekerjaan: string;
    fungsi: string;
    tglKontrak: string;
    penyediaJasa: string;
    noKhs: string;
    directorName: string;
    directorTitle: string;
}

export const parseExcel = async (file: File): Promise<XLSX.WorkBook> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const data = e.target?.result;
            if (data) {
                const workbook = XLSX.read(data, { type: "binary" });
                resolve(workbook);
            } else {
                reject(new Error("Failed to read file"));
            }
        };
        reader.onerror = (err) => reject(err);
        reader.readAsBinaryString(file);
    });
};

export const findDataByFriske = (
    workbook: XLSX.WorkBook,
    searchFriske: string
): BeritaAcaraData | null => {
    const normalizedSearch = searchFriske.trim().toLowerCase();

    // 1. Find Sheets
    let mkrSheetName = workbook.SheetNames.find(n => n.toLowerCase().includes("mkr") || n.includes("Sheet1")); // Fallback
    let dbmSheetName = workbook.SheetNames.find(n => n.toLowerCase().includes("dbm") || n.includes("Sheet2")); // Fallback

    // Heuristic: Check Content if names are generic
    if (!mkrSheetName || !dbmSheetName) {
        // Simple fallback: just take 1st and 2nd for now, or scan for headers
        mkrSheetName = workbook.SheetNames[0];
        dbmSheetName = workbook.SheetNames[1];
    }

    const mkrSheet = workbook.Sheets[mkrSheetName!];
    const dbmSheet = workbook.Sheets[dbmSheetName!] || workbook.Sheets[workbook.SheetNames[1]]; // Fallback

    const mkrData = XLSX.utils.sheet_to_json(mkrSheet, { header: 1 }) as any[][];
    const dbmData = XLSX.utils.sheet_to_json(dbmSheet, { header: 1 }) as any[][];

    // 2. Search in MKR
    let mkrRow: any[] | null = null;
    // Start from row 1 (skip header)
    for (let i = 0; i < mkrData.length; i++) {
        const row = mkrData[i];
        // Column A (0) or B (1) or C(2)? 
        // Previous analysis: "2025.DSUT.1.001" found. 
        // Let's check all cols for safety or stick to Col A/B.

        // Check specific columns first for ID
        const col0 = row[0] ? String(row[0]).trim().toLowerCase() : "";
        const col1 = row[1] ? String(row[1]).trim().toLowerCase() : "";
        const col2 = row[2] ? String(row[2]).trim().toLowerCase() : "";

        if (col0 === normalizedSearch || col1 === normalizedSearch || col2 === normalizedSearch) {
            mkrRow = row;
            break;
        }
    }

    if (!mkrRow) return null;

    // 3. Extract MKR Data
    // Based on Plan/Image:
    // KR: F (Idx 5) -> Uraian
    // KR: G (Idx 6) -> Nilai
    // KR: E (Idx 4) -> Fungsi
    // KR: H (Idx 7) -> Tgl Kontrak
    // KR: J (Idx 9) -> Penyedia Jasa
    // KR: K (Idx 10) -> No KHS

    const uraianPekerjaan = mkrRow[5] || "-";

    // Nilai Handling
    let nilaiPekerjaan = 0;
    const rawNilai = mkrRow[6];
    if (typeof rawNilai === 'number') {
        nilaiPekerjaan = rawNilai;
    } else if (typeof rawNilai === 'string') {
        nilaiPekerjaan = parseFloat(rawNilai.replace(/[^0-9.-]+/g, ""));
    }

    const fungsi = mkrRow[4] || "-";
    const tglKontrak = parseExcelDate(mkrRow[7]);
    const penyediaJasa = mkrRow[9] || "-";
    const noKhs = mkrRow[10] ? String(mkrRow[10]).trim() : "";

    // 4. Lookup DBM using No KHS
    let directorName = "_____________________";
    let directorTitle = "DIREKTUR"; // Default

    if (noKhs) {
        for (let j = 0; j < dbmData.length; j++) {
            const row = dbmData[j];
            // DBM: KHS matches Column D (Index 3)?
            // Image: "KHS AMD harus lengkap, pakai kolom D"
            // Let's assume Col D is Index 3.
            const dbmKey = row[3] ? String(row[3]).trim() : "";

            if (dbmKey && (dbmKey === noKhs || dbmKey.includes(noKhs) || noKhs.includes(dbmKey))) {
                // Found!
                // KHS: K (Index 10) -> Dir Name
                // KHS: L (Index 11) -> Dir Title
                directorName = row[10] || directorName;
                directorTitle = row[11] || directorTitle;
                break;
            }
        }
    }

    return {
        nomorFriske: mkrRow[0] || searchFriske, // Use Col 0 as proper ID display?
        nilaiPekerjaan,
        uraianPekerjaan,
        fungsi,
        tglKontrak,
        penyediaJasa,
        noKhs,
        directorName,
        directorTitle
    };
};

function parseExcelDate(value: any): string {
    if (!value) return "-";
    // Excel serial date handling? Or raw string.
    // If number > 20000, probably serial date.
    if (typeof value === 'number') {
        const date = new Date((value - (25567 + 2)) * 86400 * 1000);
        // approximate excel date conversion, requires caution.
        // Better to return raw string if unsure, or use basic formatter.
        // Let's try to just return it if it looks like a string, else format.
        return new Date(Math.round((value - 25569) * 86400 * 1000)).toLocaleDateString("id-ID", {
            day: "numeric", month: "long", year: "numeric"
        });
    }
    return String(value);
}
