// js/seedReports.js
// Membuat data awal reports sesuai 7 karyawan dan 2 supervisor.
// Jalankan lewat halaman seed-reports.html.

import { db } from "./firebase.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

const seedButton = document.querySelector("#seedReportsBtn");
const resultBox = document.querySelector("#resultBox");

const reports = [
  {
    reportId: "R001",
    employeeId: "K001",
    employeeName: "Zaky Ralf Mulya A",
    title: "Pengecekan Kelistrikan",
    description: "Pengecekan panel listrik utama dan dokumentasi hasil inspeksi.",
    status: "REVISI",
    revisionNote: "Foto kurang jelas, mohon lampirkan foto bagian panel dengan pencahayaan yang lebih terang.",
    date: "2026-01-13",
    spvId: "S001",
    spvName: "Supervisor 1",
    attachmentUrls: [],
    fileCount: 1
  },
  {
    reportId: "R002",
    employeeId: "K002",
    employeeName: "Aldo Ferdiansyah",
    title: "Maintenance Mesin CNC",
    description: "Perawatan rutin mesin produksi dan pengecekan komponen utama.",
    status: "PENDING",
    revisionNote: "",
    date: "2026-01-12",
    spvId: "S001",
    spvName: "Supervisor 1",
    attachmentUrls: [],
    fileCount: 1
  },
  {
    reportId: "R003",
    employeeId: "K003",
    employeeName: "Nazwa Fatia Ivanka",
    title: "Laporan Produksi Harian",
    description: "Rekap hasil produksi harian dan kendala operasional ringan.",
    status: "DISETUJUI",
    revisionNote: "",
    date: "2026-01-11",
    spvId: "S002",
    spvName: "Supervisor 2",
    attachmentUrls: [],
    fileCount: 0
  },
  {
    reportId: "R004",
    employeeId: "K004",
    employeeName: "Aqshal Syauq Abdul",
    title: "Inspeksi Gudang Produksi",
    description: "Pemeriksaan kebersihan area gudang dan stok bahan produksi.",
    status: "PENDING",
    revisionNote: "",
    date: "2026-01-14",
    spvId: "S001",
    spvName: "Supervisor 1",
    attachmentUrls: [],
    fileCount: 2
  },
  {
    reportId: "R005",
    employeeId: "K005",
    employeeName: "Andi Aryanto",
    title: "Pemeriksaan Panel Listrik",
    description: "Pemeriksaan kondisi panel listrik dan jalur kabel utama.",
    status: "REVISI",
    revisionNote: "Deskripsi pekerjaan masih kurang lengkap, mohon tambahkan detail bagian yang diperiksa.",
    date: "2026-01-15",
    spvId: "S002",
    spvName: "Supervisor 2",
    attachmentUrls: [],
    fileCount: 1
  },
  {
    reportId: "R006",
    employeeId: "K006",
    employeeName: "Kamila Nurrisa",
    title: "Pengecekan Area Produksi",
    description: "Pengecekan kondisi area produksi sebelum proses kerja dimulai.",
    status: "DISETUJUI",
    revisionNote: "",
    date: "2026-01-16",
    spvId: "S001",
    spvName: "Supervisor 1",
    attachmentUrls: [],
    fileCount: 1
  },
  {
    reportId: "R007",
    employeeId: "K007",
    employeeName: "Chika Nur Padiah",
    title: "Laporan Kebersihan Mesin",
    description: "Pembersihan mesin produksi dan pengecekan kondisi setelah digunakan.",
    status: "PENDING",
    revisionNote: "",
    date: "2026-01-17",
    spvId: "S002",
    spvName: "Supervisor 2",
    attachmentUrls: [],
    fileCount: 1
  }
];

async function seedReports() {
  try {
    if (!seedButton || !resultBox) {
      console.error("Elemen tombol atau resultBox tidak ditemukan.");
      return;
    }

    seedButton.disabled = true;
    seedButton.textContent = "Sedang membuat data...";
    seedButton.classList.add("opacity-70");

    resultBox.innerHTML = "⏳ Mengirim data reports ke Firestore...";

    for (const report of reports) {
      const reportRef = doc(db, "reports", report.reportId);

      await setDoc(reportRef, {
        ...report,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      console.log(`Berhasil membuat report: ${report.reportId} - ${report.employeeName}`);
    }

    resultBox.innerHTML = `
      ✅ Berhasil!<br>
      Data <b>reports</b> sudah dibuat / diperbarui di Firestore.<br><br>
      Sekarang laporan sudah sesuai dengan K001 sampai K007.
    `;

    seedButton.textContent = "Data Reports Berhasil Dibuat";
  } catch (error) {
    console.error("Gagal membuat reports:", error);

    resultBox.innerHTML = `
      ❌ Gagal membuat data reports.<br><br>
      Pesan error:<br>
      <b>${error.message}</b>
    `;

    seedButton.disabled = false;
    seedButton.textContent = "Coba Lagi";
    seedButton.classList.remove("opacity-70");
  }
}

if (seedButton) {
  seedButton.addEventListener("click", seedReports);
} else {
  console.error("Tombol #seedReportsBtn tidak ditemukan di seed-reports.html");
}