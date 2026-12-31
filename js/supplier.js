// ============================================================
// supplier.js — Fitur 3: Supplier Sustainability Scoring
// Menghitung skor keberlanjutan supplier dengan metode AHP,
// menampilkan tabel peringkat, radar chart, dan rekomendasi.
// ============================================================

/**
 * Inisialisasi Supplier Scoring — dipanggil oleh app.js
 */
function initSupplier() {
  // Hitung skor semua supplier
  var scoredSuppliers = computeAllScores();

  renderAHPWeights();
  renderBestSupplier(scoredSuppliers);
  renderSupplierTable(scoredSuppliers);
  populateSupplierSelect(scoredSuppliers);
  createSupplierRadarChart(scoredSuppliers[0]); // tampilkan #1 by default
  setupSupplierSelect(scoredSuppliers);
}


// ----------------------------------------------------------
// 1. HITUNG SKOR SEMUA SUPPLIER & SORT
// ----------------------------------------------------------
function computeAllScores() {
  var scored = EcoData.suppliers.map(function (s) {
    var result = calculateSupplierScore(s);
    return {
      supplier: s,
      total: result.total,
      scores: result.scores,
      grade: getSupplierGrade(result.total),
    };
  });

  // Urutkan dari skor tertinggi
  scored.sort(function (a, b) { return b.total - a.total; });
  return scored;
}


// ----------------------------------------------------------
// 2. TAMPILKAN BOBOT AHP
// ----------------------------------------------------------
function renderAHPWeights() {
  var container = document.getElementById('ahp-weights');
  var w = EcoData.ahpWeights;

  var items = [
    { name: 'Jarak',             weight: w.distance },
    { name: 'Emisi Kendaraan',   weight: w.emission },
    { name: 'Sertifikasi',       weight: w.certification },
    { name: 'Ketepatan Waktu',   weight: w.onTime },
  ];

  var html = '';
  items.forEach(function (item) {
    html += '<div class="weight-item">'
      + '<span>' + item.name + '</span>'
      + '<span class="weight-percent">' + (item.weight * 100) + '%</span>'
      + '</div>';
  });

  container.innerHTML = html;
}


// ----------------------------------------------------------
// 3. KARTU SUPPLIER TERBAIK
// ----------------------------------------------------------
function renderBestSupplier(scoredSuppliers) {
  var best = scoredSuppliers[0];
  var container = document.getElementById('best-supplier-card');

  container.innerHTML = ''
    + '<div class="best-card">'
    + '  <div class="trophy">🏆</div>'
    + '  <div class="best-info">'
    + '    <h3>Supplier Terbaik: ' + best.supplier.name + '</h3>'
    + '    <p>' + best.supplier.location + ' — '
    + '      Sertifikasi: ' + (best.supplier.certifications.length > 0 ? best.supplier.certifications.join(', ') : 'Belum ada')
    + '    </p>'
    + '  </div>'
    + '  <div class="best-score">'
    + '    <div class="score-number">' + best.total + '</div>'
    + '    <div class="score-label">Skor / 100</div>'
    + '  </div>'
    + '</div>';
}


// ----------------------------------------------------------
// 4. TABEL SUPPLIER
// ----------------------------------------------------------
function renderSupplierTable(scoredSuppliers) {
  var tbody = document.getElementById('supplier-table-body');
  var rows = '';

  scoredSuppliers.forEach(function (item, i) {
    var s = item.supplier;
    var isTop = (i === 0);

    rows += '<tr' + (isTop ? ' class="highlight"' : '') + '>'
      + '<td><strong>' + (i + 1) + '</strong></td>'
      + '<td><strong>' + s.name + '</strong></td>'
      + '<td>' + s.location + '</td>'
      + '<td>' + s.distance + ' km</td>'
      + '<td>' + s.vehicle + ' (' + s.fuel + ')</td>'
      + '<td>' + (s.certifications.length > 0 ? s.certifications.join(', ') : '<span class="text-muted">—</span>') + '</td>'
      + '<td>' + s.onTimeRate + '%</td>'
      + '<td><strong>' + item.total + '</strong></td>'
      + '<td><span class="badge ' + item.grade.color + '">' + item.grade.grade + '</span></td>'
      + '</tr>';
  });

  tbody.innerHTML = rows;
}


// ----------------------------------------------------------
// 5. DROPDOWN SUPPLIER (untuk radar chart)
// ----------------------------------------------------------
function populateSupplierSelect(scoredSuppliers) {
  var select = document.getElementById('supplier-select');

  scoredSuppliers.forEach(function (item, i) {
    var opt = document.createElement('option');
    opt.value = i;
    opt.textContent = '#' + (i + 1) + ' — ' + item.supplier.name + ' (Skor: ' + item.total + ')';
    select.appendChild(opt);
  });
}

function setupSupplierSelect(scoredSuppliers) {
  var select = document.getElementById('supplier-select');

  select.addEventListener('change', function () {
    var index = parseInt(this.value);
    if (!isNaN(index) && scoredSuppliers[index]) {
      updateRadarChart(scoredSuppliers[index]);
    }
  });
}


// ----------------------------------------------------------
// 6. RADAR CHART (profil supplier)
// ----------------------------------------------------------
var supplierRadar = null;

function createSupplierRadarChart(scoredItem) {
  var ctx = document.getElementById('supplierRadarChart').getContext('2d');

  supplierRadar = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Jarak', 'Emisi', 'Sertifikasi', 'Ketepatan Waktu'],
      datasets: [{
        label: scoredItem.supplier.name,
        data: [
          scoredItem.scores.distance,
          scoredItem.scores.emission,
          scoredItem.scores.certification,
          scoredItem.scores.onTime,
        ],
        borderColor: '#14b8a6',
        backgroundColor: 'rgba(20, 184, 166, 0.15)',
        pointBackgroundColor: '#14b8a6',
        pointBorderColor: '#14b8a6',
        pointHoverRadius: 6,
        borderWidth: 2,
      }],
    },
    options: {
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 20,
            color: '#64748b',
            backdropColor: 'transparent',
          },
          grid: { color: 'rgba(148, 163, 184, 0.1)' },
          angleLines: { color: 'rgba(148, 163, 184, 0.1)' },
          pointLabels: {
            color: '#94a3b8',
            font: { size: 12, weight: '500' },
          },
        },
      },
      plugins: {
        legend: { display: false },
      },
    },
  });
}

function updateRadarChart(scoredItem) {
  if (!supplierRadar) return;

  supplierRadar.data.datasets[0].label = scoredItem.supplier.name;
  supplierRadar.data.datasets[0].data = [
    scoredItem.scores.distance,
    scoredItem.scores.emission,
    scoredItem.scores.certification,
    scoredItem.scores.onTime,
  ];
  supplierRadar.update();
}
