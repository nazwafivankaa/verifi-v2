// app.js
// Core aplikasi: load component, routing SPA, active toolbar, dan global interaction.

import { routes } from './routes.js';

// Global state sederhana
const appState = {
  currentPath: '/',
  currentTitle: 'Beranda'
};

// Selector utama
const navbarContainer = document.querySelector('#navbar-container');
const pageContainer = document.querySelector('#page-container');
const toolbarContainer = document.querySelector('#toolbar-container');
const panelContainer = document.querySelector('#panel-container');

/**
 * Load HTML component ke container tertentu.
 * Contoh: navbar.html, toolbar.html, panel.html
 */
async function loadComponent(container, filePath) {
  try {
    const response = await fetch(filePath);

    if (!response.ok) {
      throw new Error(`Gagal memuat component: ${filePath}`);
    }

    const html = await response.text();
    container.innerHTML = html;
  } catch (error) {
    console.error(error);
    container.innerHTML = '';
  }
}

/**
 * Cari route berdasarkan path.
 */
function findRoute(path) {
  return routes.find(route => route.path === path) || routes.find(route => route.path === '/');
}

/**
 * Ambil path dari hash URL.
 * Contoh:
 * URL: index.html#/profile
 * Hasil: /profile
 */
function getHashPath() {
  const hash = window.location.hash.replace('#', '');
  return hash || '/';
}

/**
 * Render halaman berdasarkan route.
 */
async function renderPage(path) {
  const route = findRoute(path);

  appState.currentPath = route.path;
  appState.currentTitle = route.title;

  try {
    pageContainer.innerHTML = `
      <section class="flex min-h-[60vh] items-center justify-center">
        <div class="text-center">
          <div class="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-iosBlue"></div>
          <p class="text-sm font-medium text-iosMuted">Memuat ${route.title}...</p>
        </div>
      </section>
    `;

    const response = await fetch(route.page);

    if (!response.ok) {
      throw new Error(`Halaman tidak ditemukan: ${route.page}`);
    }

    const html = await response.text();

    pageContainer.innerHTML = `
      <div class="page-enter">
        ${html}
      </div>
    `;

    updateNavbarTitle(route.title);
    updateActiveToolbar(route.path);

    // Scroll ke atas setiap pindah halaman
    pageContainer.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  } catch (error) {
    console.error(error);

    pageContainer.innerHTML = `
      <section class="rounded-3xl bg-white p-6 text-center shadow-soft">
        <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
          !
        </div>
        <h1 class="mb-2 text-lg font-bold text-iosText">Halaman gagal dimuat</h1>
        <p class="mb-5 text-sm leading-relaxed text-iosMuted">
          Pastikan file halaman tersedia dan project dijalankan menggunakan local server.
        </p>
        <a
          href="#/home"
          class="inline-flex rounded-2xl bg-iosBlue px-5 py-3 text-sm font-semibold text-white shadow-card"
        >
          Kembali ke Beranda
        </a>
      </section>
    `;
  }
}

/**
 * Update judul navbar sesuai halaman aktif.
 */
function updateNavbarTitle(title) {
  const titleElement = document.querySelector('[data-navbar-title]');

  if (titleElement) {
    titleElement.textContent = title;
  }
}

/**
 * Update tab aktif pada toolbar.
 */
function updateActiveToolbar(path) {
  const tabLinks = document.querySelectorAll('.tab-link');

  tabLinks.forEach(link => {
    const linkPath = link.getAttribute('href')?.replace('#', '');

    if (linkPath === path || (path === '/' && linkPath === '/home')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Handler saat hash URL berubah.
 */
function handleRouteChange() {
  const path = getHashPath();
  renderPage(path);
}

/**
 * Inisialisasi aplikasi.
 */
async function initApp() {
  // Load global components
  await loadComponent(navbarContainer, './components/navbar.html');
  await loadComponent(toolbarContainer, './components/toolbar.html');
  await loadComponent(panelContainer, './components/panel.html');

  // Render halaman pertama
  handleRouteChange();

  // Dengarkan perubahan hash URL
  window.addEventListener('hashchange', handleRouteChange);

  console.log('VERIFI Vanilla SPA berhasil dijalankan.');
}

// Jalankan aplikasi
initApp();