// js/reportService.js
// Service untuk membaca dan mengelola data reports dari Firestore

import { db } from "./firebase.js";

import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";

/**
 * Ambil semua laporan.
 * Dipakai oleh SPV untuk melihat semua laporan masuk.
 */
export async function getAllReports() {
  const reportsRef = collection(db, "reports");
  const snapshot = await getDocs(reportsRef);

  const reports = snapshot.docs.map((docItem) => {
    return {
      id: docItem.id,
      ...docItem.data()
    };
  });

  reports.sort((a, b) => {
    const aTime = a.createdAt?.seconds || 0;
    const bTime = b.createdAt?.seconds || 0;

    return bTime - aTime;
  });

  return reports;
}

/**
 * Ambil laporan berdasarkan employeeId.
 * Dipakai oleh karyawan agar hanya melihat laporannya sendiri.
 */
export async function getReportsByEmployee(employeeId) {
  const reportsRef = collection(db, "reports");

  const q = query(
    reportsRef,
    where("employeeId", "==", employeeId)
  );

  const snapshot = await getDocs(q);

  const reports = snapshot.docs.map((docItem) => {
    return {
      id: docItem.id,
      ...docItem.data()
    };
  });

  reports.sort((a, b) => {
    const aTime = a.createdAt?.seconds || 0;
    const bTime = b.createdAt?.seconds || 0;

    return bTime - aTime;
  });

  return reports;
}

/**
 * Ambil satu laporan berdasarkan document ID.
 * Dipakai halaman detail-verifikasi.html.
 */
export async function getReportById(reportId) {
  const reportRef = doc(db, "reports", reportId);
  const reportSnap = await getDoc(reportRef);

  if (!reportSnap.exists()) {
    throw new Error("Laporan tidak ditemukan.");
  }

  return {
    id: reportSnap.id,
    ...reportSnap.data()
  };
}

/**
 * Update status laporan.
 * Dipakai SPV untuk Setujui / Revisi.
 */
export async function updateReportStatus(reportId, status, revisionNote = "") {
  const reportRef = doc(db, "reports", reportId);

  await updateDoc(reportRef, {
    status,
    revisionNote,
    updatedAt: serverTimestamp()
  });
}