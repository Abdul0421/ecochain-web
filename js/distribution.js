// ============================================================
// distribution.js — Fitur 4: Analisis Efisiensi Distribusi
// Perbandingan rute pengiriman dan rekomendasi rute optimal.
// ============================================================

/**
 * Inisialisasi Distribusi — dipanggil oleh app.js
 */
function initDistribution() {
  var routeData = computeRouteData();

  renderBestRoute(routeData);
  renderRouteTable(routeData);
  createRouteEfficiencyChart(routeData);
  createDistanceVsEmissionChart(routeData);
}


// ----------------------------------------------------------
// 1. HITUNG DATA RUTE (emisi + efisiensi)
// ----------------------------------------------------------
function computeRouteData() {
  var data = EcoData.routes.map(function (r) {
    var emission = calculateEmission(r.vehicle, r.fuel, r.distance);
    var efficiency = getRouteEfficiency(r);

    return {
      route: r,
      emission: emission,
      efficiency: efficiency, // emisi per km (lebih rendah = lebih efisien)
      label: r.origin + ' → ' + r.destination,
    };
  });

  // Urutkan berdasarkan efisiensi terbaik (emisi/km terendah)
  data.sort(function (a, b) { return a.efficiency - b.efficiency; });
  return data;
}


// ----------------------------------------------------------
// 2. KARTU REKOMENDASI RUTE TERBAIK
// ----------------------------------------------------------
function renderBestRoute(routeData) {
  var best = routeData[0];
  var container = document.getElementById('best-route-card');

  container.innerHTML = ''
    + '<div class="recommendation-card">'
    + '  <div class="rec-icon"><i data-lucide="route"></i></div>'
    + '  <div class="rec-info">'
    + '    <h3>Rute Paling Efisien: ' + best.label + '</h3>'
    + '    <p>Menggunakan ' + best.route.vehicle + ' (' + best.route.fuel + ') — efisiensi emisi terbaik di antara semua rute</p>'
    + '  </div>'
    + '  <div class="rec-stats">'
    + '    <div class="rec-stat">'
    + '      <div class="rec-stat-value">' + best.route.distance + ' km</div>'
    + '      <div class="rec-stat-label">Jarak</div>'
    + '    </div>'
    + '    <div class="rec-stat">'
    + '      <div class="rec-stat-value">' + best.emission.toFixed(1) + ' kg</div>'
    + '      <div class="rec-stat-label">Emisi CO2</div>'
    + '    </div>'
    + '    <div class="rec-stat">'
    + '      <div class="rec-stat-value">' + best.efficiency + '</div>'
    + '      <div class="rec-stat-label">kg/km</div>'
    + '    </div>'
    + '  </div>'
    + '</div>';

  if (typeof lucide !== 'undefined') lucide.createIcons();
}


// ----------------------------------------------------------
// 3. TABEL PERBANDINGAN RUTE
// ----------------------------------------------------------
function renderRouteTable(routeData) {
  var tbody = document.getElementById('route-table-body');
  var rows = '';

  routeData.forEach(function (item, i) {
    var r = item.route;
    var isTop = (i === 0);
    var effBadge = isTop ? 'success' : (i < 3 ? 'info' : 'warning');

    rows += '<tr' + (isTop ? ' class="highlight"' : '') + '>'
      + '<td>' + (i + 1) + '</td>'
      + '<td>' + r.origin + '</td>'
      + '<td><strong>' + r.destination + '</strong></td>'
      + '<td>' + formatNumber(r.distance) + '</td>'
      + '<td>' + r.duration.toFixed(1) + '</td>'
      + '<td>' + r.vehicle + '</td>'
      + '<td>' + r.fuel + '</td>'
      + '<td>' + item.emission.toFixed(1) + '</td>'
      + '<td><span class="badge ' + effBadge + '">' + item.efficiency + ' kg/km</span></td>'
      + '</tr>';
  });

  tbody.innerHTML = rows;
}


// ----------------------------------------------------------
// 4. GRAFIK EFISIENSI RUTE (Horizontal Bar Chart)
// ----------------------------------------------------------
function createRouteEfficiencyChart(routeData) {
  var ctx = document.getElementById('routeEfficiencyChart').getContext('2d');

  var labels = routeData.map(function (d) { return d.label; });
  var data = routeData.map(function (d) { return d.efficiency; });

  // Warna: hijau untuk paling efisien, makin merah untuk kurang efisien
  var colors = data.map(function (val, i) {
    if (i === 0) return '#22c55e';
    if (i === 1) return '#14b8a6';
    if (i < 4) return '#3b82f6';
    return '#f59e0b';
  });

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Emisi per km (kg CO2/km)',
        data: data,
        backgroundColor: colors,
        borderRadius: 6,
      }],
    },
    options: {
      indexAxis: 'y', // horizontal
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          beginAtZero: true,
          title: { display: true, text: 'kg CO2/km', color: '#64748b' },
          grid: { color: 'rgba(148, 163, 184, 0.06)' },
        },
        y: {
          grid: { display: false },
        },
      },
    },
  });
}


// ----------------------------------------------------------
// 5. GRAFIK JARAK vs EMISI (Grouped Bar Chart)
// ----------------------------------------------------------
function createDistanceVsEmissionChart(routeData) {
  var ctx = document.getElementById('distanceVsEmissionChart').getContext('2d');

  // Urutkan ulang berdasarkan jarak untuk chart ini
  var sortedByDist = routeData.slice().sort(function (a, b) {
    return a.route.distance - b.route.distance;
  });

  var labels = sortedByDist.map(function (d) { return d.label; });
  var distances = sortedByDist.map(function (d) { return d.route.distance; });
  var emissions = sortedByDist.map(function (d) { return d.emission; });

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Jarak (km)',
          data: distances,
          backgroundColor: 'rgba(59, 130, 246, 0.7)',
          yAxisID: 'y',
        },
        {
          label: 'Emisi (kg CO2)',
          data: emissions,
          backgroundColor: 'rgba(239, 68, 68, 0.7)',
          yAxisID: 'y1',
        },
      ],
    },
    options: {
      plugins: {
        legend: { position: 'bottom' },
      },
      scales: {
        y: {
          type: 'linear',
          position: 'left',
          beginAtZero: true,
          title: { display: true, text: 'Jarak (km)', color: '#3b82f6' },
          grid: { color: 'rgba(148, 163, 184, 0.06)' },
        },
        y1: {
          type: 'linear',
          position: 'right',
          beginAtZero: true,
          title: { display: true, text: 'Emisi (kg CO2)', color: '#ef4444' },
          grid: { drawOnChartArea: false },
        },
        x: {
          grid: { display: false },
          ticks: { maxRotation: 45, minRotation: 45 },
        },
      },
    },
  });
}
