// js/userState.js
// Menampilkan data user login dari localStorage ke halaman
// Dibungkus IIFE agar variabel tidak bentrok.

(function () {
  const loggedInUser = JSON.parse(localStorage.getItem("verifi_user"));

  if (!loggedInUser) {
    return;
  }

  const nameElements = document.querySelectorAll("[data-user-name]");
  const employeeIdElements = document.querySelectorAll("[data-user-id]");
  const emailElements = document.querySelectorAll("[data-user-email]");
  const roleElements = document.querySelectorAll("[data-user-role]");
  const positionElements = document.querySelectorAll("[data-user-position]");
  const departmentElements = document.querySelectorAll("[data-user-department]");
  const avatarElements = document.querySelectorAll("[data-user-avatar]");

  nameElements.forEach((el) => {
    el.textContent = loggedInUser.name || "-";
  });

  employeeIdElements.forEach((el) => {
    el.textContent = loggedInUser.employeeId || "-";
  });

  emailElements.forEach((el) => {
    el.textContent = loggedInUser.email || "-";
  });

  roleElements.forEach((el) => {
    el.textContent = loggedInUser.role || "-";
  });

  positionElements.forEach((el) => {
    el.textContent = loggedInUser.position || "-";
  });

  departmentElements.forEach((el) => {
    el.textContent = loggedInUser.department || "-";
  });

  avatarElements.forEach((el) => {
    el.textContent =
      loggedInUser.avatar ||
      loggedInUser.name?.charAt(0).toUpperCase() ||
      "U";
  });
})();