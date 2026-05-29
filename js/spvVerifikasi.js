// js/spvVerifikasi.js
// Menampilkan laporan masuk untuk SPV secara realtime dari Firestore

console.log("spvVerifikasi.js berhasil terpanggil");

import { db } from "./firebase.js";

import {
  collection,
  onSnapshot,
  query
} from "firebase/firestore";

const currentUser = JSON.parse(localStorage.getItem("verifi_user"));

const spvTotalIncomingEl = document.querySelector("#spvTotalIncoming");
const spvPendingReportEl = document.querySelector("#spvPendingReport");
const spvCompletedReportEl = document.querySelector("#spvCompletedReport");
const spvPendingBadgeEl = document.querySelector("#spvPendingBadge");
const spvReportListEl = document.querySelector("#spvReportList");
const spvSearchInput = document.querySelector("#spvSearchInput");
const filterButtons = document.querySelectorAll(".spv-filter-btn");

let allReports = [];
let activeFilter = "ALL";
let searchKeyword = "";

function formatStatus(status) {
  if (status === "PENDING") return "Pending";
  if (status === "REVISI") return "Revisi";
  if (status === "DISETUJUI") return "Disetujui";
  if (status === "DRAFT") return "Draft";

  return status || "-";
}

function getStatusStyle(status) {
  if (status === "PENDING") {
    return "bg-orange-50 text-orange-600";
  }

  if (status === "REVISI") {
    return "bg-red-50 text-red-500";
  }

  if (status === "DISETUJUI") {
    return "bg-emerald-50 text-emerald-600";
  }

  if (status === "DRAFT") {
    return "bg-slate-100 text-slate-500";
  }

  return "bg-slate-100 text-slate-500";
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

function getCreatedAtSeconds(report) {
  if (!report.createdAt) return 0;

  if (typeof report.createdAt.seconds === "number") {
    return report.createdAt.seconds;
  }

  return 0;
}

function escapeHTML(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function updateStats(reports) {
  const visibleReports = reports.filter((report) => report.status !== "DRAFT");

  const totalIncoming = visibleReports.length;
  const pendingTotal = visibleReports.filter((report) => report.status === "PENDING").length;
  const completedTotal = visibleReports.filter((report) => report.status === "DISETUJUI").length;

  if (spvTotalIncomingEl) {
    spvTotalIncomingEl.textContent = totalIncoming;
  }

  if (spvPendingReportEl) {
    spvPendingReportEl.textContent = pendingTotal;
  }

  if (spvCompletedReportEl) {
    spvCompletedReportEl.textContent = completedTotal;
  }

  if (spvPendingBadgeEl) {
    spvPendingBadgeEl.textContent = `${pendingTotal} Pending`;
  }
}

function getFilteredReports() {
  let reports = allReports.filter((report) => report.status !== "DRAFT");

  if (activeFilter !== "ALL") {
    reports = reports.filter((report) => report.status === activeFilter);
  }

  if (searchKeyword) {
    reports = reports.filter((report) => {
      const title = String(report.title || "").toLowerCase();
      const employeeName = String(report.employeeName || "").toLowerCase();
      const employeeId = String(report.employeeId || "").toLowerCase();
      const status = String(formatStatus(report.status) || "").toLowerCase();

      return (
        title.includes(searchKeyword) ||
        employeeName.includes(searchKeyword) ||
        employeeId.includes(searchKeyword) ||
        status.includes(searchKeyword)
      );
    });
  }

  return reports;
}

function renderEmptyState(message = "Belum ada laporan masuk.") {
  if (!spvReportListEl) return;

  spvReportListEl.innerHTML = `
    <div class="rounded-[1.75rem] bg-white p-5 text-center text-sm font-semibold text-iosMuted shadow-soft">
      ${message}
    </div>
  `;
}

function renderReports() {
  if (!spvReportListEl) return;

  const reports = getFilteredReports();

  if (reports.length === 0) {
    renderEmptyState("Tidak ada laporan yang sesuai.");
    return;
  }

  spvReportListEl.innerHTML = reports.map((report) => {
    const reportId = escapeHTML(report.id || report.reportId);
    const title = escapeHTML(report.title || "Tanpa Judul");
    const employeeName = escapeHTML(report.employeeName || "Karyawan");
    const employeeId = escapeHTML(report.employeeId || "-");
    const description = escapeHTML(report.description || "Tidak ada deskripsi.");
    const date = escapeHTML(formatDate(report.date));
    const statusText = escapeHTML(formatStatus(report.status));
    const statusClass = getStatusStyle(report.status);
    const fileCount = report.fileCount || report.attachments?.length || 0;

    return `
      <a
        href="./detail-verifikasi.html?id=${reportId}"
        class="block rounded-[1.75rem] bg-white p-5 shadow-soft active:scale-[0.98]"
      >
        <div class="mb-4 flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-iosMuted">
              ${employeeName}
            </p>

            <h4 class="mt-2 line-clamp-2 text-base font-extrabold leading-snug text-iosText">
              ${title}
            </h4>

            <p class="mt-1 text-xs font-semibold text-iosMuted">
              ${employeeId} • ${date}
            </p>
          </div>

          <span class="shrink-0 rounded-full px-3 py-1 text-xs font-extrabold ${statusClass}">
            ${statusText}
          </span>
        </div>

        <p class="line-clamp-2 text-sm leading-relaxed text-iosMuted">
          ${description}
        </p>

        <div class="mt-4 flex items-center justify-between">
          <span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-iosBlue">
            ${fileCount} Lampiran
          </span>

          <span class="text-xs font-extrabold text-iosBlue">
            Lihat Detail →
          </span>
        </div>
      </a>
    `;
  }).join("");
}

function setActiveFilterButton(status) {
  filterButtons.forEach((button) => {
    const buttonStatus = button.dataset.filterStatus;

    button.classList.remove(
      "bg-iosBlue",
      "text-white",
      "shadow-blueSoft",
      "bg-white",
      "text-iosMuted",
      "shadow-soft"
    );

    if (buttonStatus === status) {
      button.classList.add("bg-iosBlue", "text-white", "shadow-blueSoft");
    } else {
      button.classList.add("bg-white", "text-iosMuted", "shadow-soft");
    }
  });
}

function listenReportsRealtime() {
  if (!spvReportListEl) return;

  renderEmptyState("Memuat laporan masuk...");

  const reportsRef = collection(db, "reports");
  const reportsQuery = query(reportsRef);

  onSnapshot(
    reportsQuery,
    (snapshot) => {
      allReports = snapshot.docs.map((docItem) => {
        return {
          id: docItem.id,
          ...docItem.data()
        };
      });

      allReports.sort((a, b) => {
        return getCreatedAtSeconds(b) - getCreatedAtSeconds(a);
      });

      updateStats(allReports);
      renderReports();

      console.log("Data laporan realtime:", allReports);
    },
    (error) => {
      console.error("Gagal membaca laporan realtime:", error);

      renderEmptyState("Gagal memuat laporan dari database.");
    }
  );
}

if (spvSearchInput) {
  spvSearchInput.addEventListener("input", (event) => {
    searchKeyword = event.target.value.trim().toLowerCase();
    renderReports();
  });
}

if (filterButtons.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filterStatus || "ALL";
      setActiveFilterButton(activeFilter);
      renderReports();
    });
  });
}

setActiveFilterButton(activeFilter);
listenReportsRealtime();