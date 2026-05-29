// js/spvProfile.js
// Mengisi statistik profile SPV berdasarkan data reports dari Firestore

import { getAllReports } from "./reportService.js";

const totalEl = document.querySelector("#spvProfileTotal");
const pendingEl = document.querySelector("#spvProfilePending");
const approvedEl = document.querySelector("#spvProfileApproved");

const approvalRateEl = document.querySelector("#spvApprovalRate");
const pendingRateEl = document.querySelector("#spvPendingRate");
const revisionRateEl = document.querySelector("#spvRevisionRate");

function setText(element, value) {
  if (element) {
    element.textContent = value;
  }
}

function calculateRate(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 100);
}

async function loadSpvProfileStats() {
  try {
    const reports = await getAllReports();

    const visibleReports = reports.filter((report) => report.status !== "DRAFT");

    const total = visibleReports.length;
    const pending = visibleReports.filter((report) => report.status === "PENDING").length;
    const approved = visibleReports.filter((report) => report.status === "DISETUJUI").length;
    const revision = visibleReports.filter((report) => report.status === "REVISI").length;

    const approvalRate = calculateRate(approved, total);
    const pendingRate = calculateRate(pending, total);
    const revisionRate = calculateRate(revision, total);

    setText(totalEl, total);
    setText(pendingEl, pending);
    setText(approvedEl, approved);

    setText(approvalRateEl, `${approvalRate}%`);
    setText(pendingRateEl, `${pendingRate}%`);
    setText(revisionRateEl, `${revisionRate}%`);
  } catch (error) {
    console.error("Gagal memuat statistik profile SPV:", error);

    setText(totalEl, "0");
    setText(pendingEl, "0");
    setText(approvedEl, "0");

    setText(approvalRateEl, "0%");
    setText(pendingRateEl, "0%");
    setText(revisionRateEl, "0%");
  }
}

loadSpvProfileStats();