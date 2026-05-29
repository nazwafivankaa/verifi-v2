// js/createReport.js
// Membuat laporan baru dari halaman buat-laporan.html ke Firestore
console.log("createReport.js berhasil terpanggil");

import { db } from "./firebase.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

const currentUser = JSON.parse(localStorage.getItem("verifi_user"));

const reportForm = document.querySelector("#reportForm");
const reportTitleInput = document.querySelector("#reportTitle");
const reportDateInput = document.querySelector("#reportDate");
const reportDescriptionInput = document.querySelector("#reportDescription");
const fileUploadInput = document.querySelector("#fileUpload");
const fileList = document.querySelector("#fileList");
const reportAlert = document.querySelector("#reportAlert");

const saveDraftBtn = document.querySelector("#saveDraftBtn");
const submitReportBtn = document.querySelector("#submitReportBtn");

function showAlert(message, type = "success") {
  reportAlert.classList.remove("hidden");
  reportAlert.textContent = message;

  reportAlert.className = "rounded-2xl px-4 py-3 text-sm font-semibold";

  if (type === "success") {
    reportAlert.classList.add("bg-emerald-50", "text-emerald-600");
  }

  if (type === "error") {
    reportAlert.classList.add("bg-red-50", "text-red-500");
  }

  if (type === "info") {
    reportAlert.classList.add("bg-blue-50", "text-blue-500");
  }
}

function setLoading(isLoading, button, textDefault, textLoading) {
  if (!button) return;

  if (isLoading) {
    button.disabled = true;
    button.textContent = textLoading;
    button.classList.add("opacity-70");
  } else {
    button.disabled = false;
    button.textContent = textDefault;
    button.classList.remove("opacity-70");
  }
}

function getSelectedFileNames() {
  const files = Array.from(fileUploadInput.files || []);

  return files.map((file) => ({
    name: file.name,
    size: file.size,
    type: file.type
  }));
}

function renderSelectedFiles() {
  const files = Array.from(fileUploadInput.files || []);

  if (!fileList) return;

  if (files.length === 0) {
    fileList.classList.add("hidden");
    fileList.innerHTML = "Belum ada file dipilih.";
    return;
  }

  fileList.classList.remove("hidden");
  fileList.innerHTML = `
    <p class="mb-2 font-extrabold text-iosText">File dipilih:</p>
    <ul class="space-y-1">
      ${files.map((file) => `<li>• ${file.name}</li>`).join("")}
    </ul>
  `;
}

function validateReport(status) {
  const title = reportTitleInput.value.trim();
  const date = reportDateInput.value;
  const description = reportDescriptionInput.value.trim();

  if (!title) {
    throw new Error("Judul laporan wajib diisi.");
  }

  if (status === "PENDING") {
    if (!date) {
      throw new Error("Tanggal pelaksanaan wajib diisi.");
    }

    if (!description) {
      throw new Error("Deskripsi pekerjaan wajib diisi.");
    }
  }

  return {
    title,
    date,
    description
  };
}

function generateReportId() {
  const timestamp = Date.now();
  const randomNumber = Math.floor(Math.random() * 1000);

  return `R-${timestamp}-${randomNumber}`;
}

async function createReport(status) {
  if (!currentUser) {
    showAlert("Sesi login tidak ditemukan. Silakan login ulang.", "error");
    return;
  }

  const isDraft = status === "DRAFT";
  const activeButton = isDraft ? saveDraftBtn : submitReportBtn;

  try {
    setLoading(
      true,
      activeButton,
      isDraft ? "Simpan Draft" : "Kirim Laporan",
      isDraft ? "Menyimpan..." : "Mengirim..."
    );

    const reportData = validateReport(status);
    const reportId = generateReportId();
    const selectedFiles = getSelectedFileNames();

    const reportRef = doc(db, "reports", reportId);

    await setDoc(reportRef, {
      reportId,
      employeeId: currentUser.employeeId,
      employeeName: currentUser.name,
      title: reportData.title,
      description: reportData.description,
      date: reportData.date,
      status,
      revisionNote: "",
      spvId: "S001",
      spvName: "Supervisor 1",
      attachmentUrls: [],
      attachments: selectedFiles,
      fileCount: selectedFiles.length,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    showAlert(
      isDraft
        ? "Draft laporan berhasil disimpan."
        : "Laporan berhasil dikirim dan menunggu verifikasi SPV.",
      "success"
    );

    reportForm.reset();
    renderSelectedFiles();

    setTimeout(() => {
      window.location.href = "./dashboard.html";
    }, 1200);
  } catch (error) {
    console.error("Gagal membuat laporan:", error);
    showAlert(error.message || "Gagal membuat laporan.", "error");
  } finally {
    setLoading(
      false,
      activeButton,
      isDraft ? "Simpan Draft" : "Kirim Laporan",
      isDraft ? "Menyimpan..." : "Mengirim..."
    );
  }
}

if (fileUploadInput) {
  fileUploadInput.addEventListener("change", renderSelectedFiles);
}

if (saveDraftBtn) {
  saveDraftBtn.addEventListener("click", () => {
    createReport("DRAFT");
  });
}

if (submitReportBtn) {
  submitReportBtn.addEventListener("click", () => {
    createReport("PENDING");
  });
}