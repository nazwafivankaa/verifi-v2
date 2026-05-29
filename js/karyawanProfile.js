// js/karyawanProfile.js
// Menampilkan statistik laporan milik karyawan di halaman profile

import { getReportsByEmployee } from "./reportService.js";

const currentUser = JSON.parse(localStorage.getItem("verifi_user"));

const totalReportEl = document.querySelector("#profileTotalReport");
const pendingReportEl = document.querySelector("#profilePendingReport");
const approvedReportEl = document.querySelector("#profileApprovedReport");

async function loadProfileStats() {
  if (!currentUser) return;

  try {
    const reports = await getReportsByEmployee(currentUser.employeeId);

    const total = reports.length;
    const pending = reports.filter((item) => item.status === "PENDING").length;
    const approved = reports.filter((item) => item.status === "DISETUJUI").length;

    if (totalReportEl) totalReportEl.textContent = total;
    if (pendingReportEl) pendingReportEl.textContent = pending;
    if (approvedReportEl) approvedReportEl.textContent = approved;
  } catch (error) {
    console.error("Gagal memuat statistik profile:", error);

    if (totalReportEl) totalReportEl.textContent = "0";
    if (pendingReportEl) pendingReportEl.textContent = "0";
    if (approvedReportEl) approvedReportEl.textContent = "0";
  }
}

loadProfileStats();