// js/spvRevision.js
// Mengirim alasan revisi SPV ke Firestore

import {
  getReportById,
  updateReportStatus
} from "./reportService.js";

const params = new URLSearchParams(window.location.search);
const reportId = params.get("id");

const alertBox = document.querySelector("#revisionAlert");

const backToDetailLink = document.querySelector("#backToDetailLink");
const cancelRevisionLink = document.querySelector("#cancelRevisionLink");

const titleEl = document.querySelector("#revisionReportTitle");
const metaEl = document.querySelector("#revisionReportMeta");

const summaryTitleEl = document.querySelector("#summaryTitle");
const summaryEmployeeEl = document.querySelector("#summaryEmployee");
const summaryStatusEl = document.querySelector("#summaryStatus");

const revisionNoteInput = document.querySelector("#revisionNoteInput");
const submitRevisionBtn = document.querySelector("#submitRevisionBtn");
const quickReasonButtons = document.querySelectorAll(".quick-reason-btn");

function showAlert(message, type = "success") {
  if (!alertBox) return;

  alertBox.classList.remove("hidden");
  alertBox.textContent = message;

  alertBox.className = "rounded-2xl px-4 py-3 text-sm font-semibold";

  if (type === "success") {
    alertBox.classList.add("bg-emerald-50", "text-emerald-600");
  }

  if (type === "error") {
    alertBox.classList.add("bg-red-50", "text-red-500");
  }

  if (type === "info") {
    alertBox.classList.add("bg-blue-50", "text-blue-500");
  }
}

function formatStatus(status) {
  if (status === "DISETUJUI") return "Disetujui";
  if (status === "PENDING") return "Pending";
  if (status === "REVISI") return "Revisi";
  if (status === "DRAFT") return "Draft";
  return status || "-";
}

function formatDate(date) {
  if (!date) return "-";

  const dateObj = new Date(date);

  if (Number.isNaN(dateObj.getTime())) {
    return date;
  }

  return dateObj.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

function setBackLinks() {
  if (!reportId) return;

  if (backToDetailLink) {
    backToDetailLink.href = `./detail-verifikasi.html?id=${reportId}`;
  }

  if (cancelRevisionLink) {
    cancelRevisionLink.href = `./detail-verifikasi.html?id=${reportId}`;
  }
}

function renderReport(report) {
  if (titleEl) titleEl.textContent = report.title || "-";

  if (metaEl) {
    metaEl.textContent = `${report.employeeName || "-"} • ${formatDate(report.date)}`;
  }

  if (summaryTitleEl) summaryTitleEl.textContent = report.title || "-";
  if (summaryEmployeeEl) summaryEmployeeEl.textContent = report.employeeName || "-";
  if (summaryStatusEl) summaryStatusEl.textContent = formatStatus(report.status);

  if (revisionNoteInput && report.revisionNote) {
    revisionNoteInput.value = report.revisionNote;
  }
}

async function loadRevisionPage() {
  try {
    if (!reportId) {
      throw new Error("ID laporan tidak ditemukan di URL.");
    }

    setBackLinks();

    const report = await getReportById(reportId);
    renderReport(report);
  } catch (error) {
    console.error("Gagal memuat halaman revisi:", error);
    showAlert(error.message || "Gagal memuat data laporan.", "error");
  }
}

async function submitRevision() {
  if (!reportId) {
    showAlert("ID laporan tidak ditemukan.", "error");
    return;
  }

  const revisionNote = revisionNoteInput.value.trim();

  if (!revisionNote) {
    showAlert("Alasan revisi wajib diisi.", "error");
    return;
  }

  try {
    submitRevisionBtn.disabled = true;
    submitRevisionBtn.textContent = "Mengirim...";
    submitRevisionBtn.classList.add("opacity-70");

    await updateReportStatus(reportId, "REVISI", revisionNote);

    showAlert("Revisi berhasil dikirim ke karyawan.", "success");

    setTimeout(() => {
      window.location.href = "./verifikasi.html";
    }, 1000);
  } catch (error) {
    console.error("Gagal mengirim revisi:", error);
    showAlert(error.message || "Gagal mengirim revisi.", "error");

    submitRevisionBtn.disabled = false;
    submitRevisionBtn.textContent = "Kirim Revisi";
    submitRevisionBtn.classList.remove("opacity-70");
  }
}

quickReasonButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const reason = button.dataset.reason || button.textContent.trim();

    if (!revisionNoteInput) return;

    if (revisionNoteInput.value.trim()) {
      revisionNoteInput.value += `\n${reason}`;
    } else {
      revisionNoteInput.value = reason;
    }

    revisionNoteInput.focus();
  });
});

if (submitRevisionBtn) {
  submitRevisionBtn.addEventListener("click", submitRevision);
}

loadRevisionPage();