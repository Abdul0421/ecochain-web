// ============================================================
// esg.js — Fitur 5: Laporan ESG
// Environmental, Social, & Governance report dengan
// kartu ringkasan, grafik, food waste, dan target tahunan.
// ============================================================

/**
 * Inisialisasi ESG Report — dipanggil oleh app.js
 */
function initESG() {
  renderESGValues();
  renderFoodWasteStats();
  renderESGTargets();
  createCO2ReductionChart();
  createSDGChart();
}


// ----------------------------------------------------------
// 1. ISI NILAI KARTU ESG
// ----------------------------------------------------------
function renderESGValues() {
  var esg = EcoData.esg;

  // Environmental
  document.getElementById('esg-co2-value').textContent = formatNumber(esg.co2Reduced);
  document.getElementById('esg-co2-sub').textContent =
    'Target: ' + formatNumber(esg.co2Target) + ' kg — Tercapai ' +
    ((esg.co2Reduced / esg.co2Target) * 100).toFixed(0) + '%';

  // Social
  document.getElementById('esg-social-value').textContent = formatNumber(esg.workersImpacted);
  document.getElementById('esg-social-sub').textContent =
    esg.localSuppliers + '/' + esg.totalSuppliers + ' supplier lokal • ' +
    esg.communityPrograms + ' program komunitas';

  // Governance
  document.getElementById('esg-gov-value').textContent = esg.complianceRate + '%';
  document.getElementById('esg-gov-sub').textContent =
    'Skor Audit: ' + esg.auditScore + '/100 • Transparansi: ' + esg.transparencyIndex + '%';
}


// ----------------------------------------------------------
// 2. FOOD WASTE STATS
// ----------------------------------------------------------
function renderFoodWasteStats() {
  var esg = EcoData.esg;
  var container = document.getElementById('food-waste-stats');

  container.innerHTML = ''
    + '<div class="waste-stat">'
    + '  <div class="waste-icon">🥬</div>'
    + '  <div class="waste-value">' + esg.foodWastePrevented + ' ton</div>'
    + '  <div class="waste-label">Food Waste Dicegah</div>'
    + '</div>'
    + '<div class="waste-stat">'
    + '  <div class="waste-icon">🎯</div>'
    + '  <div class="waste-value">' + esg.foodWasteTarget + ' ton</div>'
    + '  <div class="waste-label">Target Tahunan</div>'
    + '</div>'
    + '<div class="waste-stat">'
    + '  <div class="waste-icon">📊</div>'
    + '  <div class="waste-value">' + ((esg.foodWastePrevented / esg.foodWasteTarget) * 100).toFixed(0) + '%</div>'
    + '  <div class="waste-label">Pencapaian</div>'
    + '</div>'
    + '<div class="waste-stat">'
    + '  <div class="waste-icon">📈</div>'
    + '  <div class="waste-value">+' + esg.efficiencyImprovement + '%</div>'
    + '  <div class="waste-label">Peningkatan Efisiensi</div>'
    + '</div>';
}


// ----------------------------------------------------------
// 3. TARGET ESG TAHUNAN (Progress Bars)
// ----------------------------------------------------------
function renderESGTargets() {
  var container = document.getElementById('esg-targets');
  var html = '';

  EcoData.esg.targets.forEach(function (t) {
    var percent = Math.min(100, (t.current / t.target) * 100).toFixed(0);

    html += '<div class="target-item">'
      + '  <div class="target-header">'
      + '    <span class="target-name">' + t.icon + ' ' + t.name + '</span>'
      + '    <span class="target-values"><strong>' + t.current + '</strong> / ' + t.target + ' ' + t.unit + '</span>'
      + '  </div>'
      + '  <div class="progress-track">'
      + '    <div class="progress-fill" style="width:' + percent + '%;"></div>'
      + '  </div>'
      + '</div>';
  });

  container.innerHTML = html;

  // Trigger animasi progress bar (delay sedikit agar CSS transition terlihat)
  setTimeout(function () {
    var fills = container.querySelectorAll('.progress-fill');
    fills.forEach(function (fill) {
      fill.style.width = fill.style.width; // force repaint
    });
  }, 100);
}


// ----------------------------------------------------------
// 4. GRAFIK CO2 DIKURANGI PER BULAN (Bar Chart)
// ----------------------------------------------------------
function createCO2ReductionChart() {
  var ctx = document.getElementById('co2ReductionChart').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: EcoData.months,
      datasets: [{
        label: 'CO2 Dikurangi (kg)',
        data: EcoData.esg.monthlyReduction,
        backgroundColor: function (context) {
          var chart = context.chart;
          var ctx2 = chart.ctx;
          var gradient = ctx2.createLinearGradient(0, 0, 0, chart.height);
          gradient.addColorStop(0, 'rgba(20, 184, 166, 0.8)');
          gradient.addColorStop(1, 'rgba(37, 99, 235, 0.4)');
          return gradient;
        },
        borderRadius: 8,
        borderSkipped: false,
      }],
    },
    options: {
      plugins: {
        legend: { display: false },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: 'kg CO2', color: '#64748b' },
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
// 5. GRAFIK KONTRIBUSI SDGs (Doughnut Chart)
// ----------------------------------------------------------
function createSDGChart() {
  var ctx = document.getElementById('sdgContributionChart').getContext('2d');
  var sdg = EcoData.esg.sdgContribution;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        'SDG 12 — Responsible Consumption',
        'SDG 13 — Climate Action',
      ],
      datasets: [{
        data: [sdg.sdg12, sdg.sdg13],
        backgroundColor: ['#14b8a6', '#3b82f6'],
        borderColor: 'transparent',
        borderWidth: 0,
        hoverOffset: 10,
      }],
    },
    options: {
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            font: { size: 12 },
          },
        },
      },
    },
  });
}
