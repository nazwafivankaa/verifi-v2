// js/authGuard.js
// Proteksi halaman sederhana berdasarkan localStorage
// Dibungkus IIFE agar variabel tidak bentrok dengan file JS lain.

(function () {
  const authUser = JSON.parse(localStorage.getItem("verifi_user"));

  // Ambil role yang diizinkan dari atribut body
  const allowedRole = document.body.dataset.role;

  // Kalau user belum login
  if (!authUser) {
    window.location.href = "../../index.html";
    return;
  }

  // Kalau user login tapi role tidak sesuai
  if (allowedRole && authUser.role !== allowedRole) {
    if (authUser.role === "karyawan") {
      window.location.href = "../karyawan/dashboard.html";
      return;
    }

    if (authUser.role === "spv") {
      window.location.href = "../spv/verifikasi.html";
      return;
    }

    // Kalau role tidak dikenali
    localStorage.removeItem("verifi_user");
    window.location.href = "../../index.html";
  }

  // Fungsi logout global
  window.logoutVerifi = function () {
    localStorage.removeItem("verifi_user");
    window.location.href = "../../index.html";
  };
})();