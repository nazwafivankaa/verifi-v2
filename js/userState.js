// js/userState.js
// Menampilkan data user login dari localStorage ke halaman

const currentUser = JSON.parse(localStorage.getItem("verifi_user"));

if (currentUser) {
  const nameElements = document.querySelectorAll("[data-user-name]");
  const employeeIdElements = document.querySelectorAll("[data-user-id]");
  const emailElements = document.querySelectorAll("[data-user-email]");
  const roleElements = document.querySelectorAll("[data-user-role]");
  const positionElements = document.querySelectorAll("[data-user-position]");
  const departmentElements = document.querySelectorAll("[data-user-department]");
  const avatarElements = document.querySelectorAll("[data-user-avatar]");

  nameElements.forEach((el) => {
    el.textContent = currentUser.name || "-";
  });

  employeeIdElements.forEach((el) => {
    el.textContent = currentUser.employeeId || "-";
  });

  emailElements.forEach((el) => {
    el.textContent = currentUser.email || "-";
  });

  roleElements.forEach((el) => {
    el.textContent = currentUser.role || "-";
  });

  positionElements.forEach((el) => {
    el.textContent = currentUser.position || "-";
  });

  departmentElements.forEach((el) => {
    el.textContent = currentUser.department || "-";
  });

  avatarElements.forEach((el) => {
    el.textContent = currentUser.avatar || currentUser.name?.charAt(0) || "U";
  });
}