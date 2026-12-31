// ============================================================
// app.js — Navigasi & Inisialisasi EcoChain
// File ini mengatur perpindahan halaman, sidebar toggle,
// dan menginisialisasi semua modul fitur saat DOM siap.
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

  // ----------------------------------------------------------
  // 1. KONFIGURASI GLOBAL CHART.JS (tema dark)
  // ----------------------------------------------------------
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.08)';
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.padding = 16;
  Chart.defaults.elements.bar.borderRadius = 6;
  Chart.defaults.elements.line.tension = 0.4;
  Chart.defaults.responsive = true;
  Chart.defaults.maintainAspectRatio = true;


  // ----------------------------------------------------------
  // 2. NAVIGASI SIDEBAR
  // ----------------------------------------------------------
  const navItems = document.querySelectorAll('.nav-item');
  const pages = document.querySelectorAll('.page');

  navItems.forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      const targetPage = this.getAttribute('data-page');

      // Update active nav item
      navItems.forEach(function (nav) { nav.classList.remove('active'); });
      this.classList.add('active');

      // Show target page, hide others
      pages.forEach(function (page) { page.classList.remove('active'); });
      var target = document.getElementById('page-' + targetPage);
      if (target) {
        target.classList.add('active');
      }

      // Tutup sidebar di mobile
      closeSidebar();
    });
  });


  // ----------------------------------------------------------
  // 3. MOBILE SIDEBAR TOGGLE
  // ----------------------------------------------------------
  var sidebar = document.getElementById('sidebar');
  var mobileToggle = document.getElementById('mobile-toggle');
  var sidebarOverlay = document.getElementById('sidebar-overlay');

  function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('visible');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('visible');
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', function () {
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
  }


  // ----------------------------------------------------------
  // 4. INISIALISASI SEMUA MODUL
  // ----------------------------------------------------------
  // Setiap modul memiliki fungsi init() yang dipanggil di sini
  if (typeof initDashboard === 'function') initDashboard();
  if (typeof initCarbon === 'function')    initCarbon();
  if (typeof initSupplier === 'function')  initSupplier();
  if (typeof initDistribution === 'function') initDistribution();
  if (typeof initESG === 'function')       initESG();


  // ----------------------------------------------------------
  // 5. RENDER LUCIDE ICONS
  // ----------------------------------------------------------
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

});
