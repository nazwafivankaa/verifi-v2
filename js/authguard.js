// js/authGuard.js
// Proteksi halaman sederhana berdasarkan localStorage

const currentUser = JSON.parse(localStorage.getItem("verifi_user"));

// Ambil role yang diizinkan dari atribut body
const allowedRole = document.body.dataset.role;

// Kalau user belum login
if (!currentUser) {
  window.location.href = "../../index.html";
}

// Kalau user login tapi role tidak sesuai
if (currentUser && allowedRole && currentUser.role !== allowedRole) {
  if (currentUser.role === "karyawan") {
    window.location.href = "../karyawan/dashboard.html";
  }

  if (currentUser.role === "spv") {
    window.location.href = "../spv/verifikasi.html";
  }
}

// Fungsi logout global
window.logoutVerifi = function () {
  localStorage.removeItem("verifi_user");
  window.location.href = "../../index.html";
};