"use client";

import React, { useState } from "react";
import { Upload } from "lucide-react";
import * as XLSX from "xlsx";
import { parseExcel } from "../utils/excel";

interface ExcelUploaderProps {
    onDataLoaded: (data: XLSX.WorkBook) => void;
}

export default function ExcelUploader({ onDataLoaded }: ExcelUploaderProps) {
    const [loading, setLoading] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        setError(null);
        setFileName(file.name);

        try {
            const data = await parseExcel(file);
            onDataLoaded(data);
        } catch (err) {
            console.error(err);
            setError("Failed to parse Excel file. Make sure it is a valid format.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors bg-white">
            <label className="flex flex-col items-center justify-center cursor-pointer h-32">
                <Upload className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-500 font-medium">
                    {loading
                        ? "Processing..."
                        : fileName
                            ? `Uploaded: ${fileName}`
                            : "Click to upload angga.xlsx"}
                </span>
                <input
                    type="file"
                    accept=".xlsx, .xls"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={loading}
                />
            </label>
            {error && <p className="text-red-500 text-xs mt-2 text-center">{error}</p>}
        </div>
    );
}
