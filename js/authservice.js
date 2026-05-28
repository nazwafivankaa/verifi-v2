// js/authService.js
// Login VERIFI menggunakan data akun dari Firestore

import { db } from "./firebase.js";

import {
  doc,
  getDoc
} from "firebase/firestore";

const loginForm = document.querySelector("#loginForm");
const employeeIdInput = document.querySelector("#employeeId");
const passwordInput = document.querySelector("#password");
const errorBox = document.querySelector("#errorBox");
const loginButton = document.querySelector("#loginButton");

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}

function hideError() {
  errorBox.classList.add("hidden");
}

function setLoading(isLoading) {
  if (isLoading) {
    loginButton.disabled = true;
    loginButton.textContent = "Memeriksa akun...";
    loginButton.classList.add("opacity-70");
  } else {
    loginButton.disabled = false;
    loginButton.textContent = "Masuk";
    loginButton.classList.remove("opacity-70");
  }
}

async function loginUser(employeeId, password) {
  const userRef = doc(db, "users", employeeId);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    throw new Error("ID pengguna tidak ditemukan.");
  }

  const userData = userSnap.data();

  if (userData.isActive !== true) {
    throw new Error("Akun ini tidak aktif.");
  }

  if (userData.password !== password) {
    throw new Error("Kata sandi salah.");
  }

  return {
    id: userSnap.id,
    ...userData
  };
}

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  hideError();

  const employeeId = employeeIdInput.value.trim().toUpperCase();
  const password = passwordInput.value.trim();

  if (!employeeId || !password) {
    showError("ID pengguna dan kata sandi wajib diisi.");
    return;
  }

  try {
    setLoading(true);

    const user = await loginUser(employeeId, password);

    localStorage.setItem("verifi_user", JSON.stringify({
      employeeId: user.employeeId,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      position: user.position,
      avatar: user.avatar
    }));

    if (user.role === "karyawan") {
      window.location.href = "./pages/karyawan/dashboard.html";
      return;
    }

    if (user.role === "spv") {
      window.location.href = "./pages/spv/verifikasi.html";
      return;
    }

    showError("Role akun tidak dikenali.");
  } catch (error) {
    console.error("Login gagal:", error);
    showError(error.message || "Login gagal. Silakan coba lagi.");
  } finally {
    setLoading(false);
  }
});