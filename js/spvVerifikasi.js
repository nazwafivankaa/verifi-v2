// js/spvDetailVerifikasi.js
// Menampilkan detail laporan SPV berdasarkan ID dari URL
// Contoh URL: detail-verifikasi.html?id=R001

import {
  getReportById,
  updateReportStatus
} from "./reportService.js";

const currentUser = JSON.parse(localStorage.getItem("verifi_user"));

const reportEmployeeNameEl = document.querySelector("#reportEmployeeName");
const reportEmployeeMetaEl = document.querySelector("#reportEmployeeMeta");
const reportStatusBadgeEl = document.querySelector("#reportStatusBadge");
const reportStatusDescriptionEl = document.querySelector("#reportStatusDescription");

const reportTitleEl = document.querySelector("#reportTitle");
const reportDateEl = document.querySelector("#reportDate");
const reportDescriptionEl = document.querySelector("#reportDescription");

const attachmentCountEl = document.querySelector("#attachmentCount");
const attachmentListEl = document.querySelector("#attachmentList");

const approveBtn = document.querySelector("#approveReportBtn");
const reviseLink = document.querySelector("#reviseReportLink");
const alertBox = document.querySelector("#detailAlert");

const params = new URLSearchParams(window.location.search);
const reportId = params.get("id");

let currentReport = null;

function getStatusStyle(status) {
  if (status === "DISETUJUI") {
    return "bg-emerald-50 text-emerald-600";
  }

  if (status === "PENDING") {
    return "bg-blue-50 text-iosBlue";
  }

  if (status === "REVISI") {
    return "bg-orange-50 text-orange-600";
  }

  if (status === "DRAFT") {
    return "bg-slate-100 text-slate-500";
  }

  return "bg-white/20 text-white";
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

function renderAttachments(report) {
  const attachments = report.attachments || [];
  const fileCount = report.fileCount || attachments.length || 0;

  if (attachmentCountEl) {
    attachmentCountEl.textContent = `${fileCount} file`;
  }

  if (!attachmentListEl) return;

  if (!attachments.length) {
    attachmentListEl.innerHTML = `
      <div class="rounded-[1.5rem] bg-iosBg p-4 text-sm font-semibold text-iosMuted">
        Tidak ada lampiran.
      </div>
    `;
    return;
  }

  attachmentListEl.innerHTML = attachments.map((file) => {
    const sizeInMb = file.size
      ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
      : "-";

    return `
      <div class="flex items-center justify-between rounded-[1.5rem] bg-iosBg p-4">
        <div class="flex items-center gap-3">
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-iosBlue">
            📎
          </div>

          <div>
            <h4 class="text-sm font-extrabold">
              ${file.name || "Lampiran"}
            </h4>
            <p class="mt-1 text-xs font-semibold text-iosMuted">
              ${file.type || "File"} • ${sizeInMb}
            </p>
          </div>
        </div>

        <span class="text-iosMuted">›</span>
      </div>
    `;
  }).join("");
}

function renderReport(report) {
  if (reportEmployeeNameEl) {
    reportEmployeeNameEl.textContent = report.employeeName || "-";
  }

  if (reportEmployeeMetaEl) {
    reportEmployeeMetaEl.textContent = `${report.employeeId || "-"} • Karyawan Produksi`;
  }

  if (reportStatusBadgeEl) {
    reportStatusBadgeEl.textContent = formatStatus(report.status);
    reportStatusBadgeEl.className = `rounded-full px-3 py-1 text-xs font-extrabold ${getStatusStyle(report.status)}`;
  }

  if (reportStatusDescriptionEl) {
    if (report.status === "DISETUJUI") {
      reportStatusDescriptionEl.textContent = "Laporan ini sudah disetujui oleh supervisor.";
    } else if (report.status === "REVISI") {
      reportStatusDescriptionEl.textContent = "Laporan ini sedang dalam status revisi dari supervisor.";
    } else {
      reportStatusDescriptionEl.textContent = "Laporan ini menunggu keputusan verifikasi dari supervisor.";
    }
  }

  if (reportTitleEl) {
    reportTitleEl.textContent = report.title || "-";
  }

  if (reportDateEl) {
    reportDateEl.textContent = formatDate(report.date);
  }

  if (reportDescriptionEl) {
    reportDescriptionEl.textContent = report.description || "-";
  }

  if (reviseLink) {
    reviseLink.href = `./alasan-revisi.html?id=${report.id}`;
  }

  renderAttachments(report);

  if (approveBtn && report.status === "DISETUJUI") {
    approveBtn.disabled = true;
    approveBtn.textContent = "Sudah Disetujui";
    approveBtn.classList.add("opacity-70");
  }
}

async function loadReportDetail() {
  try {
    if (!reportId) {
      throw new Error("ID laporan tidak ditemukan di URL.");
    }

    currentReport = await getReportById(reportId);
    renderReport(currentReport);
  } catch (error) {
    console.error("Gagal memuat detail laporan:", error);
    showAlert(error.message || "Gagal memuat detail laporan.", "error");
  }
}

async function approveReport() {
  if (!reportId) {
    showAlert("ID laporan tidak ditemukan.", "error");
    return;
  }

  try {
    approveBtn.disabled = true;
    approveBtn.textContent = "Menyetujui...";
    approveBtn.classList.add("opacity-70");

    await updateReportStatus(reportId, "DISETUJUI", "");

    showAlert("Laporan berhasil disetujui.", "success");

    setTimeout(() => {
      window.location.href = "./verifikasi.html";
    }, 1000);
  } catch (error) {
    console.error("Gagal menyetujui laporan:", error);
    showAlert(error.message || "Gagal menyetujui laporan.", "error");

    approveBtn.disabled = false;
    approveBtn.textContent = "Setujui";
    approveBtn.classList.remove("opacity-70");
  }
}

if (approveBtn) {
  approveBtn.addEventListener("click", approveReport);
}

loadReportDetail();