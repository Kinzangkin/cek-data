"use client";

import React from "react";
import { terbilang } from "../utils/terbilang";

interface BeritaAcaraPreviewProps {
    data: {
        nomorFriske: string;
        nilaiPekerjaan: number;
        uraianPekerjaan: string;
        fungsi: string;
        tglKontrak: string;
        penyediaJasa: string;
        noKhs: string;
        directorName: string;
        directorTitle: string;
    };
    denda?: number;
}

export default function BeritaAcaraPreview({
    data,
    denda = 0,
}: BeritaAcaraPreviewProps) {
    const {
        nomorFriske,
        nilaiPekerjaan, // Gross
        uraianPekerjaan,
        fungsi,
        tglKontrak,
        penyediaJasa,
        noKhs,
        directorName,
        directorTitle
    } = data;

    // Nilai Pekerjaan = Bruto (Line 1)
    const gross = nilaiPekerjaan;

    // Base = Gross / 1.11
    const base = gross / 1.11;
    const ppn = base * 0.11;
    const pph = base * 0.015;

    const totalBayar = gross - ppn - pph - denda;

    // Format currency
    const fmt = (n: number) =>
        new Intl.NumberFormat("id-ID", {
            style: "decimal",
            minimumFractionDigits: 0,
        }).format(n);

    const today = new Date();
    const dateString = today.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <div className="bg-white p-12 max-w-[210mm] mx-auto text-black font-sans text-sm leading-relaxed print:w-full print:max-w-none print:shadow-none print:p-0">

            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="font-bold underline text-lg">BERITA ACARA PEMBAYARAN</h1>
                <p className="font-bold">No. {nomorFriske}</p>
            </div>

            <div className="space-y-4 text-justify">
                <p>Berdasarkan hasil pemeriksaan pekerjaan :</p>

                {/* Project Title Block */}
                <div className="text-center font-bold px-8">
                    <p className="uppercase">{uraianPekerjaan}</p>
                    <p className="uppercase">FUNGSI {fungsi}</p>
                    <p className="uppercase">PT. PLN (PERSERO) UID SULUTTENGGO</p>
                </div>

                <p>
                    Yang diselenggarakan oleh pelaksana <span className="font-bold uppercase">{penyediaJasa}</span>, sesuai
                    Perjanjian No. <span className="font-bold">{noKhs}</span>{/* KHS */}
                    <br className="hidden print:block" />
                    tanggal <span className="font-bold">{tglKontrak}</span> dan Kontrak Rinci
                    No. <span className="font-bold">{nomorFriske}</span> tanggal <span className="font-bold">{dateString}</span> untuk pembayaran,
                    berpendapat sebagai berikut.
                </p>

                <p>
                    Berdasarkan Berita Acara Serah Terima Barang Nomor : 0 Tanggal {dateString} dan menurut ketentuan-ketentuan sesuai Perjanjian dan Kontrak Rinci tersebut di atas, maka pelaksanaan pekerjaan pengadaan barang/jasa termaksud berhak atas pembayaran sebagai berikut :
                </p>

                {/* Calculation Block */}
                <div className="pl-4 pr-12 mt-4 space-y-1">
                    <div className="flex justify-between items-center">
                        <div className="w-1/3">- Nilai Pekerjaan</div>
                        <div className="w-4 text-center">:</div>
                        <div className="flex-1 flex justify-between">
                            <span></span>
                            <span>= Rp</span>
                        </div>
                        <div className="w-32 text-right font-medium">{fmt(gross)}</div>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="w-1/3 pl-2">dikurangi</div>
                        <div className="w-4 text-center"></div>
                        <div className="flex-1"></div>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="w-1/3">- PPn</div>
                        <div className="w-4 text-center">:</div>
                        <div className="flex-1 flex justify-between px-8 text-xs">
                            <span>11% x {fmt(base)}</span>
                            <span>= Rp</span>
                        </div>
                        <div className="w-32 text-right font-medium">{fmt(ppn)}</div>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="w-1/3">- PPh pasal 22</div>
                        <div className="w-4 text-center">:</div>
                        <div className="flex-1 flex justify-between px-8 text-xs">
                            <span>1,5% x {fmt(base)}</span>
                            <span>= Rp</span>
                        </div>
                        <div className="w-32 text-right font-medium">{fmt(pph)}</div>
                    </div>

                    <div className="flex justify-between items-center border-b border-black pb-1">
                        <div className="w-1/3">- Denda Keterlambatan</div>
                        <div className="w-4 text-center">:</div>
                        <div className="flex-1 flex justify-between">
                            <span></span>
                            <span>= Rp</span>
                        </div>
                        <div className="w-32 text-right font-medium">{fmt(denda)}</div>
                    </div>

                    <div className="flex justify-between items-center pt-1 font-bold">
                        <div className="w-1/3">Nilai yang dibayarkan</div>
                        <div className="w-4 text-center"></div>
                        <div className="flex-1 flex justify-between">
                            <span></span>
                            <span>= Rp</span>
                        </div>
                        <div className="w-32 text-right font-bold text-base">{fmt(totalBayar)}</div>
                    </div>

                    <div className="flex mt-4">
                        <div className="w-32 flex-shrink-0">Terbilang</div>
                        <div className="italic font-medium capitalize flex-1">
                            {terbilang(Math.floor(totalBayar))} Rupiah
                        </div>
                    </div>
                </div>

                <p className="mt-8">
                    Demikian Berita Acara ini dibuat dengan sesungguhnya, untuk dapat digunakan seperlunya.
                </p>

                {/* Signatures */}
                <div className="mt-16 flex justify-between items-start text-center">
                    <div className="w-1/2 flex flex-col items-center">
                        <p className="uppercase font-bold mb-1">{penyediaJasa}</p>
                        <p className="uppercase mb-24">{directorTitle}</p>
                        <p className="font-bold underline uppercase">{directorName}</p>
                    </div>
                    <div className="w-1/2 flex flex-col items-center">
                        <p className="mb-1">Manado,</p>
                        <p className="uppercase font-bold">PT. PLN (PERSERO) UID SULUTTENGGO</p>
                        <p className="uppercase mb-24">GENERAL MANAGER</p>
                        <p className="font-bold uppercase">ATMOKO BASUKI</p>
                    </div>
                </div>

                <div className="mt-12 text-xs text-gray-400 print:hidden text-center">
                    (Note: Adjust scale in print preview if signatures are truncated)
                </div>
            </div>
        </div>
    );
}
