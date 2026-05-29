// js/karyawanDashboard.js
// Menampilkan laporan milik karyawan yang sedang login + fitur pencarian

import { getReportsByEmployee } from "./reportService.js";

const currentUser = JSON.parse(localStorage.getItem("verifi_user"));

const totalReportEl = document.querySelector("#totalReport");
const pendingReportEl = document.querySelector("#pendingReport");
const approvedReportEl = document.querySelector("#approvedReport");
const revisionAlertEl = document.querySelector("#revisionAlert");
const reportListEl = document.querySelector("#reportList");
const searchReportInput = document.querySelector("#searchReportInput");

let allReports = [];
let searchKeyword = "";

function getStatusStyle(status) {
  if (status === "DISETUJUI") {
    return "bg-emerald-50 text-emerald-500";
  }

  if (status === "PENDING") {
    return "bg-blue-50 text-blue-500";
  }

  if (status === "REVISI") {
    return "bg-orange-50 text-orange-500";
  }

  if (status === "DRAFT") {
    return "bg-slate-100 text-slate-500";
  }

  return "bg-slate-100 text-slate-500";
}

function formatStatus(status) {
  if (status === "DISETUJUI") return "Disetujui";
  if (status === "PENDING") return "Pending";
  if (status === "REVISI") return "Revisi";
  if (status === "DRAFT") return "Draft";
  return status || "-";
}

function escapeHTML(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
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

function renderReportItem(report) {
  const statusClass = getStatusStyle(report.status);
  const statusText = formatStatus(report.status);

  const reportId = escapeHTML(report.id || report.reportId);
  const title = escapeHTML(report.title || "-");
  const description = escapeHTML(report.description || "-");
  const date = escapeHTML(formatDate(report.date));

  return `
    <a
      href="./detail-laporan.html?id=${reportId}"
      class="block rounded-[1.75rem] bg-white p-4 shadow-soft active:scale-[0.98]"
    >
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <h4 class="text-sm font-extrabold">
            ${title}
          </h4>

          <p class="mt-1 line-clamp-2 text-xs leading-relaxed text-iosMuted">
            ${description}
          </p>

          <p class="mt-3 text-xs font-semibold text-iosMuted">
            ${date}
          </p>
        </div>

        <span class="shrink-0 rounded-full px-3 py-1 text-xs font-extrabold ${statusClass}">
          ${statusText}
        </span>
      </div>
    </a>
  `;
}

function updateStats(reports) {
  const total = reports.length;
  const pending = reports.filter((item) => item.status === "PENDING").length;
  const approved = reports.filter((item) => item.status === "DISETUJUI").length;
  const revision = reports.filter((item) => item.status === "REVISI").length;

  if (totalReportEl) totalReportEl.textContent = total;
  if (pendingReportEl) pendingReportEl.textContent = pending;
  if (approvedReportEl) approvedReportEl.textContent = approved;

  if (revisionAlertEl) {
    if (revision > 0) {
      revisionAlertEl.classList.remove("hidden");

      const firstRevisionReport = reports.find((item) => item.status === "REVISI");

      if (firstRevisionReport) {
        revisionAlertEl.href = `./detail-laporan.html?id=${firstRevisionReport.id}`;
      }
    } else {
      revisionAlertEl.classList.add("hidden");
    }
  }
}

function getFilteredReports() {
  if (!searchKeyword) {
    return allReports;
  }

  return allReports.filter((report) => {
    const title = String(report.title || "").toLowerCase();
    const description = String(report.description || "").toLowerCase();
    const date = String(report.date || "").toLowerCase();
    const status = String(formatStatus(report.status) || "").toLowerCase();

    return (
      title.includes(searchKeyword) ||
      description.includes(searchKeyword) ||
      date.includes(searchKeyword) ||
      status.includes(searchKeyword)
    );
  });
}

function renderReports() {
  if (!reportListEl) return;

  const filteredReports = getFilteredReports();

  if (allReports.length === 0) {
    reportListEl.innerHTML = `
      <div class="rounded-[1.75rem] bg-white p-5 text-center text-sm font-semibold text-iosMuted shadow-soft">
        Belum ada laporan.
      </div>
    `;
    return;
  }

  if (filteredReports.length === 0) {
    reportListEl.innerHTML = `
      <div class="rounded-[1.75rem] bg-white p-5 text-center text-sm font-semibold text-iosMuted shadow-soft">
        Laporan tidak ditemukan.
      </div>
    `;
    return;
  }

  reportListEl.innerHTML = filteredReports.map(renderReportItem).join("");
}

async function loadDashboardReports() {
  if (!currentUser) return;

  try {
    if (reportListEl) {
      reportListEl.innerHTML = `
        <div class="rounded-[1.75rem] bg-white p-5 text-center text-sm font-semibold text-iosMuted shadow-soft">
          Memuat laporan...
        </div>
      `;
    }

    const reports = await getReportsByEmployee(currentUser.employeeId);

    allReports = reports;

    updateStats(allReports);
    renderReports();
  } catch (error) {
    console.error("Gagal memuat dashboard reports:", error);

    if (reportListEl) {
      reportListEl.innerHTML = `
        <div class="rounded-[1.75rem] bg-red-50 p-5 text-center text-sm font-semibold text-red-500 shadow-soft">
          Gagal memuat data laporan.
        </div>
      `;
    }
  }
}

if (searchReportInput) {
  searchReportInput.addEventListener("input", (event) => {
    searchKeyword = event.target.value.trim().toLowerCase();
    renderReports();
  });
}

loadDashboardReports();