// js/seedUsers.js
// Membuat data akun Karyawan dan SPV ke Firestore.
// Jalankan lewat halaman seed-users.html.

import { db } from "./firebase.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

const seedButton = document.querySelector("#seedUsersBtn");
const resultBox = document.querySelector("#resultBox");

const users = [
  {
    employeeId: "K001",
    name: "Zaky Ralf Mulya A",
    email: "k001@verifi.com",
    password: "123456",
    role: "karyawan",
    department: "Produksi",
    position: "Karyawan Produksi",
    avatar: "Z",
    isActive: true
  },
  {
    employeeId: "K002",
    name: "Aldo Ferdiansyah",
    email: "k002@verifi.com",
    password: "123456",
    role: "karyawan",
    department: "Produksi",
    position: "Karyawan Produksi",
    avatar: "A",
    isActive: true
  },
  {
    employeeId: "K003",
    name: "Nazwa Fatia Ivanka",
    email: "k003@verifi.com",
    password: "123456",
    role: "karyawan",
    department: "Produksi",
    position: "Karyawan Produksi",
    avatar: "N",
    isActive: true
  },
  {
    employeeId: "K004",
    name: "Aqshal Syauq Abdul",
    email: "k004@verifi.com",
    password: "123456",
    role: "karyawan",
    department: "Produksi",
    position: "Karyawan Produksi",
    avatar: "A",
    isActive: true
  },
  {
    employeeId: "K005",
    name: "Andi Aryanto",
    email: "k005@verifi.com",
    password: "123456",
    role: "karyawan",
    department: "Produksi",
    position: "Karyawan Produksi",
    avatar: "A",
    isActive: true
  },
  {
    employeeId: "K006",
    name: "Kamila Nurrisa",
    email: "k006@verifi.com",
    password: "123456",
    role: "karyawan",
    department: "Produksi",
    position: "Karyawan Produksi",
    avatar: "K",
    isActive: true
  },
  {
    employeeId: "K007",
    name: "Chika Nur Padiah",
    email: "k007@verifi.com",
    password: "123456",
    role: "karyawan",
    department: "Produksi",
    position: "Karyawan Produksi",
    avatar: "C",
    isActive: true
  },
  {
    employeeId: "S001",
    name: "Supervisor 1",
    email: "s001@verifi.com",
    password: "123456",
    role: "spv",
    department: "Produksi",
    position: "Supervisor Produksi",
    avatar: "S",
    isActive: true
  },
  {
    employeeId: "S002",
    name: "Supervisor 2",
    email: "s002@verifi.com",
    password: "123456",
    role: "spv",
    department: "Produksi",
    position: "Supervisor Produksi",
    avatar: "S",
    isActive: true
  }
];

async function seedUsers() {
  try {
    if (!seedButton || !resultBox) {
      console.error("Elemen tombol atau resultBox tidak ditemukan.");
      return;
    }

    seedButton.disabled = true;
    seedButton.textContent = "Sedang membuat data...";
    seedButton.classList.add("opacity-70");

    resultBox.innerHTML = "⏳ Mengirim data users ke Firestore...";

    for (const user of users) {
      const userRef = doc(db, "users", user.employeeId);

      await setDoc(userRef, {
        ...user,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      console.log(`Berhasil membuat user: ${user.employeeId} - ${user.name}`);
    }

    resultBox.innerHTML = `
      ✅ Berhasil!<br>
      Data <b>users</b> sudah dibuat / diperbarui di Firestore.<br><br>
      Akun yang bisa dipakai:<br>
      K001 sampai K007 / 123456<br>
      S001 sampai S002 / 123456
    `;

    seedButton.textContent = "Data Users Berhasil Dibuat";
  } catch (error) {
    console.error("Gagal membuat users:", error);

    resultBox.innerHTML = `
      ❌ Gagal membuat data users.<br><br>
      Pesan error:<br>
      <b>${error.message}</b>
    `;

    seedButton.disabled = false;
    seedButton.textContent = "Coba Lagi";
    seedButton.classList.remove("opacity-70");
  }
}

if (seedButton) {
  seedButton.addEventListener("click", seedUsers);
} else {
  console.error("Tombol #seedUsersBtn tidak ditemukan di seed-users.html");
}