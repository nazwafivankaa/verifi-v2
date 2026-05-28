// js/karyawanDashboard.js
// Menampilkan laporan milik karyawan yang sedang login

import { getReportsByEmployee } from "./reportService.js";

const currentUser = JSON.parse(localStorage.getItem("verifi_user"));

const totalReportEl = document.querySelector("#totalReport");
const pendingReportEl = document.querySelector("#pendingReport");
const approvedReportEl = document.querySelector("#approvedReport");
const revisionAlertEl = document.querySelector("#revisionAlert");
const reportListEl = document.querySelector("#reportList");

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

function renderReportItem(report) {
  const statusClass = getStatusStyle(report.status);
  const statusText = formatStatus(report.status);

  return `
    <a
      href="./detail-laporan.html?id=${report.id}"
      class="block rounded-[1.75rem] bg-white p-4 shadow-soft active:scale-[0.98]"
    >
      <div class="flex items-start justify-between gap-4">
        <div>
          <h4 class="text-sm font-extrabold">
            ${report.title || "-"}
          </h4>

          <p class="mt-1 line-clamp-2 text-xs leading-relaxed text-iosMuted">
            ${report.description || "-"}
          </p>

          <p class="mt-3 text-xs font-semibold text-iosMuted">
            ${report.date || "-"}
          </p>
        </div>

        <span class="rounded-full px-3 py-1 text-xs font-extrabold ${statusClass}">
          ${statusText}
        </span>
      </div>
    </a>
  `;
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
      } else {
        revisionAlertEl.classList.add("hidden");
      }
    }

    if (reportListEl) {
      if (reports.length === 0) {
        reportListEl.innerHTML = `
          <div class="rounded-[1.75rem] bg-white p-5 text-center text-sm font-semibold text-iosMuted shadow-soft">
            Belum ada laporan.
          </div>
        `;
        return;
      }

      reportListEl.innerHTML = reports.map(renderReportItem).join("");
    }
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

loadDashboardReports();