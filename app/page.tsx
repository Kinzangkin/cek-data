"use client";

import React, { useState } from "react";
import ExcelUploader from "./components/ExcelUploader";
import BeritaAcaraPreview from "./components/BeritaAcaraPreview";
import { findDataByFriske, BeritaAcaraData } from "./utils/excel";
import { Search, Printer } from "lucide-react";
import * as XLSX from "xlsx";

export default function Home() {
  const [workbook, setWorkbook] = useState<XLSX.WorkBook | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentData, setCurrentData] = useState<BeritaAcaraData | null>(null);
  const [denda, setDenda] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  const handleDataLoaded = (wb: XLSX.WorkBook) => {
    setWorkbook(wb);
    setError(null);
  };

  const handleSearch = () => {
    if (!workbook) {
      setError("Please upload an Excel file first.");
      return;
    }
    const result = findDataByFriske(workbook, searchQuery);
    if (result) {
      setCurrentData(result);
      setError(null);
    } else {
      setCurrentData(null);
      setError(`Nomor Friske "${searchQuery}" not found.`);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8 print:hidden">

        <header className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-black">Berita Acara Generator</h1>
          <p className="text-black">Upload Excel & Generate Payment Documents</p>
        </header>

        {/* Section 1: Upload */}
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg text-black font-semibold mb-4">1. Upload Data Source</h2>
          <ExcelUploader onDataLoaded={handleDataLoaded} />
          {workbook && (
            <p className="text-green-600 text-center mt-2 text-sm">
              ✅ Workbook loaded successfully.
            </p>
          )}
        </section>

        {/* Section 2: Search & Configure */}
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg text-black font-semibold mb-4">2. Find Data & Parameters</h2>
          <div className="flex gap-4 flex-wrap items-end">
            <div className="flex-1 min-w-[300px]">
              <label className="block text-sm font-medium text-black mb-1">Nomor Friske</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-black" />
                <input
                  type="text"
                  placeholder="e.g. 2025.DSUT.1.001"
                  className="pl-10 w-full p-2 border border-gray-300 text-black rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
            </div>

            <div className="w-48">
              <label className="block text-sm font-medium text-black mb-1">Denda (Optional)</label>
              <input
                type="number"
                className="w-full p-2 border border-gray-300 text-black rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={denda}
                onChange={(e) => setDenda(Number(e.target.value))}
              />
            </div>

            <button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
            >
              Search
            </button>
          </div>
          {error && <p className="text-red-600 mt-2">{error}</p>}
        </section>

        {/* Section 3: Actions */}
        {currentData && (
          <section className="flex justify-end">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition-shadow shadow-lg"
            >
              <Printer className="w-5 h-5" />
              Print Document / Save as PDF
            </button>
          </section>
        )}
      </div>

      {/* Preview Area (Visible in Print) */}
      {currentData && (
        <div className="mt-8 print:mt-0">
          <BeritaAcaraPreview
            data={currentData}
            denda={denda}
          />
        </div>
      )}
    </main>
  );
}
