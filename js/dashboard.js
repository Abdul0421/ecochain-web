// ============================================================
// dashboard.js — Fitur 1: Dashboard Utama
// Menampilkan ringkasan stok, grafik tren, status distribusi,
// dan tabel stok real-time.
// ============================================================

/**
 * Inisialisasi Dashboard — dipanggil oleh app.js
 */
function initDashboard() {
  renderStockStats();
  renderDistributionStats();
  renderStockTable();
  createStockTrendChart();
  createDistributionChart();
}


// ----------------------------------------------------------
// 1. KARTU RINGKASAN STOK
// ----------------------------------------------------------
function renderStockStats() {
  var products = EcoData.products;

  // Hitung jumlah per status
  var total = products.length;
  var aman = 0;
  var menipis = 0;
  var overstock = 0;

  products.forEach(function (p) {
    var status = getStockStatus(p.quantity, p.capacity);
    if (status.status === 'aman')      aman++;
    if (status.status === 'menipis')   menipis++;
    if (status.status === 'overstock') overstock++;
  });

  var container = document.getElementById('dashboard-stats');
  container.innerHTML = ''
    + '<div class="stat-card">'
    + '  <div class="stat-icon primary"><i data-lucide="package"></i></div>'
    + '  <div class="stat-info">'
    + '    <span class="stat-value">' + total + '</span>'
    + '    <span class="stat-label">Total Produk</span>'
    + '  </div>'
    + '</div>'
    + '<div class="stat-card">'
    + '  <div class="stat-icon success"><i data-lucide="check-circle"></i></div>'
    + '  <div class="stat-info">'
    + '    <span class="stat-value">' + aman + '</span>'
    + '    <span class="stat-label">Stok Aman</span>'
    + '  </div>'
    + '</div>'
    + '<div class="stat-card">'
    + '  <div class="stat-icon warning"><i data-lucide="alert-triangle"></i></div>'
    + '  <div class="stat-info">'
    + '    <span class="stat-value">' + menipis + '</span>'
    + '    <span class="stat-label">Stok Menipis</span>'
    + '  </div>'
    + '</div>'
    + '<div class="stat-card">'
    + '  <div class="stat-icon danger"><i data-lucide="arrow-up-circle"></i></div>'
    + '  <div class="stat-info">'
    + '    <span class="stat-value">' + overstock + '</span>'
    + '    <span class="stat-label">Overstock</span>'
    + '  </div>'
    + '</div>';

  // Re-render icons setelah inject HTML
  if (typeof lucide !== 'undefined') lucide.createIcons();
}


// ----------------------------------------------------------
// 2. KARTU STATUS DISTRIBUSI
// ----------------------------------------------------------
function renderDistributionStats() {
  var dist = EcoData.distributionStatus;
  var totalShipments = dist.onTime + dist.delay + dist.inTransit;
  var onTimePercent  = ((dist.onTime / totalShipments) * 100).toFixed(1);
  var delayPercent   = ((dist.delay / totalShipments) * 100).toFixed(1);
  var transitPercent = ((dist.inTransit / totalShipments) * 100).toFixed(1);

  var container = document.getElementById('distribution-stats');
  container.innerHTML = ''
    + '<div class="stat-card">'
    + '  <div class="stat-icon success"><i data-lucide="check"></i></div>'
    + '  <div class="stat-info">'
    + '    <span class="stat-value">' + dist.onTime + '</span>'
    + '    <span class="stat-label">On-Time (' + onTimePercent + '%)</span>'
    + '  </div>'
    + '</div>'
    + '<div class="stat-card">'
    + '  <div class="stat-icon danger"><i data-lucide="clock"></i></div>'
    + '  <div class="stat-info">'
    + '    <span class="stat-value">' + dist.delay + '</span>'
    + '    <span class="stat-label">Delay (' + delayPercent + '%)</span>'
    + '  </div>'
    + '</div>'
    + '<div class="stat-card">'
    + '  <div class="stat-icon info"><i data-lucide="truck"></i></div>'
    + '  <div class="stat-info">'
    + '    <span class="stat-value">' + dist.inTransit + '</span>'
    + '    <span class="stat-label">Dalam Perjalanan (' + transitPercent + '%)</span>'
    + '  </div>'
    + '</div>';

  if (typeof lucide !== 'undefined') lucide.createIcons();
}


// ----------------------------------------------------------
// 3. TABEL STOK REAL-TIME
// ----------------------------------------------------------
function renderStockTable() {
  var tbody = document.getElementById('stock-table-body');
  var rows = '';

  EcoData.products.forEach(function (p, i) {
    var status = getStockStatus(p.quantity, p.capacity);
    var percent = ((p.quantity / p.capacity) * 100).toFixed(0);

    rows += '<tr>'
      + '<td>' + (i + 1) + '</td>'
      + '<td><strong>' + p.name + '</strong></td>'
      + '<td>' + p.category + '</td>'
      + '<td>' + formatNumber(p.quantity) + '</td>'
      + '<td>' + formatNumber(p.capacity) + '</td>'
      + '<td>' + p.unit + '</td>'
      + '<td>'
      + '  <div style="display:flex; align-items:center; gap:8px;">'
      + '    <div class="progress-track" style="width:80px; height:6px;">'
      + '      <div class="progress-fill" style="width:' + percent + '%;'
      + '        background:var(--' + status.color + ');"></div>'
      + '    </div>'
      + '    <span style="font-size:0.75rem; color:var(--text-secondary);">' + percent + '%</span>'
      + '  </div>'
      + '</td>'
      + '<td><span class="badge ' + status.color + '">'
      + '  <span class="badge-dot ' + status.color + '"></span>'
      + '  ' + status.label
      + '</span></td>'
      + '</tr>';
  });

  tbody.innerHTML = rows;
}


// ----------------------------------------------------------
// 4. GRAFIK TREN STOK (Line Chart)
// ----------------------------------------------------------
function createStockTrendChart() {
  var ctx = document.getElementById('stockTrendChart').getContext('2d');

  // Warna per kategori
  var colors = {
    'Buah':    { border: '#14b8a6', bg: 'rgba(20, 184, 166, 0.1)' },
    'Sayuran': { border: '#22c55e', bg: 'rgba(34, 197, 94, 0.1)' },
    'Protein': { border: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
    'Dairy':   { border: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
    'Sembako': { border: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.1)' },
  };

  var datasets = [];
  var categories = Object.keys(EcoData.stockTrend);

  categories.forEach(function (cat) {
    datasets.push({
      label: cat,
      data: EcoData.stockTrend[cat],
      borderColor: colors[cat].border,
      backgroundColor: colors[cat].bg,
      fill: true,
      pointRadius: 4,
      pointHoverRadius: 6,
      borderWidth: 2,
    });
  });

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: EcoData.months,
      datasets: datasets,
    },
    options: {
      plugins: {
        legend: { position: 'bottom' },
      },
      scales: {
        y: {
          beginAtZero: false,
          grid: { color: 'rgba(148, 163, 184, 0.06)' },
        },
        x: {
          grid: { display: false },
        },
      },
    },
  });
}


// ----------------------------------------------------------
// 5. GRAFIK STATUS DISTRIBUSI (Doughnut Chart)
// ----------------------------------------------------------
function createDistributionChart() {
  var ctx = document.getElementById('distributionStatusChart').getContext('2d');
  var dist = EcoData.distributionStatus;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['On-Time', 'Delay', 'Dalam Perjalanan'],
      datasets: [{
        data: [dist.onTime, dist.delay, dist.inTransit],
        backgroundColor: ['#22c55e', '#ef4444', '#3b82f6'],
        borderColor: 'transparent',
        borderWidth: 0,
        hoverOffset: 8,
      }],
    },
    options: {
      cutout: '65%',
      plugins: {
        legend: { position: 'bottom' },
      },
    },
  });
}
