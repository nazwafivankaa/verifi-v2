// js/seedReports.js
// DEBUG VERSION

console.log("✅ seedReports.js berhasil terpanggil");

import { db } from "./firebase.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

console.log("✅ Firebase Firestore module berhasil di-import");

const reports = [
  {
    reportId: "R001",
    employeeId: "K001",
    employeeName: "Andi Karyawan",
    title: "Pengecekan Kelistrikan",
    description: "Pengecekan panel listrik utama dan dokumentasi hasil inspeksi.",
    status: "REVISI",
    revisionNote: "Foto kurang jelas, mohon lampirkan foto bagian panel dengan pencahayaan yang lebih terang.",
    date: "2026-01-13",
    spvId: "S001",
    spvName: "Budi Supervisor",
    attachmentUrls: []
  },
  {
    reportId: "R002",
    employeeId: "K001",
    employeeName: "Andi Karyawan",
    title: "Maintenance Mesin CNC",
    description: "Perawatan rutin mesin produksi dan pengecekan komponen utama.",
    status: "PENDING",
    revisionNote: "",
    date: "2026-01-12",
    spvId: "S001",
    spvName: "Budi Supervisor",
    attachmentUrls: []
  },
  {
    reportId: "R003",
    employeeId: "K001",
    employeeName: "Andi Karyawan",
    title: "Laporan Produksi Harian",
    description: "Rekap hasil produksi harian dan kendala operasional ringan.",
    status: "DISETUJUI",
    revisionNote: "",
    date: "2026-01-11",
    spvId: "S001",
    spvName: "Budi Supervisor",
    attachmentUrls: []
  }
];

const seedButton = document.querySelector("#seedReportsBtn");
const resultBox = document.querySelector("#resultBox");

console.log("Tombol:", seedButton);
console.log("Result box:", resultBox);

async function seedReports() {
  console.log("🔥 Tombol diklik");

  try {
    seedButton.disabled = true;
    seedButton.textContent = "Sedang membuat data...";
    resultBox.innerHTML = "⏳ Mengirim data ke Firestore...";

    for (const report of reports) {
      console.log("Mengirim:", report.reportId);

      const reportRef = doc(db, "reports", report.reportId);

      await setDoc(reportRef, {
        ...report,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    }

    resultBox.innerHTML = `
      ✅ Berhasil!<br>
      Data R001, R002, dan R003 sudah masuk ke Firestore.
    `;

    seedButton.textContent = "Data Reports Berhasil Dibuat";

    console.log("✅ Semua data berhasil dibuat");
  } catch (error) {
    console.error("❌ Gagal membuat data reports:", error);

    resultBox.innerHTML = `
      ❌ Gagal membuat data reports.<br><br>
      Pesan error:<br>
      ${error.message}
    `;

    seedButton.disabled = false;
    seedButton.textContent = "Coba Lagi";
  }
}

if (seedButton) {
  seedButton.addEventListener("click", seedReports);
  console.log("✅ Event click berhasil dipasang");
} else {
  console.error("❌ Tombol #seedReportsBtn tidak ditemukan");
}