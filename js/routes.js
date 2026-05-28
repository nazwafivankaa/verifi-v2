// routes.js
// File ini berisi konfigurasi routing sederhana seperti konsep Framework7 routes,
// tapi dibuat sendiri menggunakan Vanilla JavaScript.

export const routes = [
  {
    path: '/',
    page: './pages/home.html',
    title: 'Beranda'
  },
  {
    path: '/home',
    page: './pages/home.html',
    title: 'Beranda'
  },
  {
    path: '/detail',
    page: './pages/detail.html',
    title: 'Detail Laporan'
  },
  {
    path: '/profile',
    page: './pages/profile.html',
    title: 'Profil'
  }
];