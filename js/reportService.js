// js/reportService.js
// Service untuk membaca data reports dari Firestore

import { db } from "./firebase.js";

import {
  collection,
  getDocs,
  query,
  where,
  orderBy
} from "firebase/firestore";

/**
 * Ambil laporan berdasarkan employeeId.
 * Contoh: K001 hanya melihat laporan milik K001.
 */
export async function getReportsByEmployee(employeeId) {
  const reportsRef = collection(db, "reports");

  const q = query(
    reportsRef,
    where("employeeId", "==", employeeId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((docItem) => {
    return {
      id: docItem.id,
      ...docItem.data()
    };
  });
}