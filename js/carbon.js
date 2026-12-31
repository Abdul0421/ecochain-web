// ============================================================
// carbon.js — Fitur 2: Carbon Footprint Calculator
// Kalkulator emisi CO2 berdasarkan kendaraan, BBM, dan jarak.
// Menampilkan grafik perbandingan dan tren emisi bulanan.
// ============================================================

/**
 * Inisialisasi Carbon Calculator — dipanggil oleh app.js
 */
function initCarbon() {
  populateDropdowns();
  setupCalculateButton();
  createVehicleComparisonChart(150); // default 150 km
  createMonthlyEmissionChart();
}


// ----------------------------------------------------------
// 1. ISI DROPDOWN KENDARAAN & BBM
// ----------------------------------------------------------
function populateDropdowns() {
  var vehicleSelect = document.getElementById('vehicle-select');
  var fuelSelect = document.getElementById('fuel-select');

  EcoData.vehicleTypes.forEach(function (v) {
    var opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    vehicleSelect.appendChild(opt);
  });

  EcoData.fuelTypes.forEach(function (f) {
    var opt = document.createElement('option');
    opt.value = f;
    opt.textContent = f;
    fuelSelect.appendChild(opt);
  });
}


// ----------------------------------------------------------
// 2. TOMBOL HITUNG EMISI
// ----------------------------------------------------------
function setupCalculateButton() {
  var btn = document.getElementById('calculate-btn');

  btn.addEventListener('click', function () {
    var vehicle  = document.getElementById('vehicle-select').value;
    var fuel     = document.getElementById('fuel-select').value;
    var distance = parseFloat(document.getElementById('distance-input').value);

    // Validasi input
    if (!vehicle || !fuel || !distance || distance <= 0) {
      alert('Mohon lengkapi semua field terlebih dahulu.');
      return;
    }

    // Hitung emisi
    var emission = calculateEmission(vehicle, fuel, distance);

    // Tampilkan hasil
    showEmissionResult(emission, vehicle, fuel, distance);

    // Update grafik perbandingan dengan jarak yang diinput
    updateVehicleComparisonChart(distance);
  });
}


// ----------------------------------------------------------
// 3. TAMPILKAN HASIL EMISI
// ----------------------------------------------------------
function showEmissionResult(emission, vehicle, fuel, distance) {
  // Sembunyikan placeholder, tampilkan konten
  document.getElementById('result-placeholder').style.display = 'none';
  document.getElementById('result-content').style.display = 'block';

  // Angka emisi
  var emissionEl = document.getElementById('emission-value');
  animateNumber(emissionEl, emission);

  // Insight: bandingkan dengan kendaraan listrik
  var electricEmission = calculateEmission(vehicle, 'Listrik', distance);
  var savings = emission - electricEmission;
  var insightEl = document.getElementById('emission-insight');

  if (fuel === 'Listrik') {
    insightEl.innerHTML = '🌱 <strong>Excellent!</strong> Anda sudah menggunakan kendaraan listrik. '
      + 'Emisi Anda <strong>' + ((electricEmission / calculateEmission(vehicle, 'Solar', distance)) * 100).toFixed(0)
      + '% lebih rendah</strong> dibanding BBM Solar.';
  } else {
    insightEl.innerHTML = '💡 Jika beralih ke <strong>kendaraan listrik</strong>, '
      + 'Anda bisa menghemat <strong>' + formatNumber(+savings.toFixed(1)) + ' kg CO2</strong> '
      + 'per pengiriman (<strong>' + ((savings / emission) * 100).toFixed(0) + '% lebih rendah</strong>).';
  }
}


// ----------------------------------------------------------
// 4. ANIMASI ANGKA (count-up)
// ----------------------------------------------------------
function animateNumber(element, target) {
  var current = 0;
  var duration = 800; // ms
  var step = target / (duration / 16);
  var decimals = target < 10 ? 2 : (target < 100 ? 1 : 0);

  function update() {
    current += step;
    if (current >= target) {
      element.textContent = formatNumber(+target.toFixed(decimals));
      return;
    }
    element.textContent = formatNumber(+current.toFixed(decimals));
    requestAnimationFrame(update);
  }

  update();
}


// ----------------------------------------------------------
// 5. GRAFIK PERBANDINGAN EMISI ANTAR KENDARAAN (Bar Chart)
// ----------------------------------------------------------
var vehicleCompChart = null; // simpan referensi chart agar bisa di-update

function createVehicleComparisonChart(distance) {
  var ctx = document.getElementById('vehicleComparisonChart').getContext('2d');

  // Hitung emisi semua kendaraan x semua BBM untuk jarak ini
  var labels = EcoData.vehicleTypes;
  var fuelColors = {
    'Solar':    '#f59e0b',
    'Pertamax': '#3b82f6',
    'Pertalite': '#8b5cf6',
    'Listrik':  '#22c55e',
  };

  var datasets = [];
  EcoData.fuelTypes.forEach(function (fuel) {
    var data = [];
    EcoData.vehicleTypes.forEach(function (vehicle) {
      data.push(calculateEmission(vehicle, fuel, distance));
    });

    datasets.push({
      label: fuel,
      data: data,
      backgroundColor: fuelColors[fuel],
    });
  });

  vehicleCompChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: datasets,
    },
    options: {
      plugins: {
        legend: { position: 'bottom' },
        title: {
          display: true,
          text: 'Estimasi emisi untuk jarak ' + distance + ' km',
          color: '#64748b',
          font: { size: 11, weight: '400' },
        },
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

function updateVehicleComparisonChart(distance) {
  if (!vehicleCompChart) return;

  EcoData.fuelTypes.forEach(function (fuel, fuelIndex) {
    EcoData.vehicleTypes.forEach(function (vehicle, vIndex) {
      vehicleCompChart.data.datasets[fuelIndex].data[vIndex] = calculateEmission(vehicle, fuel, distance);
    });
  });

  vehicleCompChart.options.plugins.title.text = 'Estimasi emisi untuk jarak ' + distance + ' km';
  vehicleCompChart.update();
}


// ----------------------------------------------------------
// 6. GRAFIK EMISI BULANAN (Line Chart dengan Tren + Target)
// ----------------------------------------------------------
function createMonthlyEmissionChart() {
  var ctx = document.getElementById('monthlyEmissionChart').getContext('2d');

  // Tentukan apakah tren naik atau turun
  var emissions = EcoData.monthlyEmissions;
  var lastVal = emissions[emissions.length - 1];
  var firstVal = emissions[0];
  var trendText = lastVal < firstVal
    ? '📉 Tren menurun (' + ((1 - lastVal / firstVal) * 100).toFixed(1) + '% perbaikan)'
    : '📈 Tren meningkat — perlu perhatian';

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: EcoData.months,
      datasets: [
        {
          label: 'Emisi Aktual (kg)',
          data: EcoData.monthlyEmissions,
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          fill: true,
          pointRadius: 5,
          pointHoverRadius: 7,
          borderWidth: 2.5,
        },
        {
          label: 'Target Emisi (kg)',
          data: EcoData.monthlyEmissionTarget,
          borderColor: '#22c55e',
          backgroundColor: 'rgba(34, 197, 94, 0.05)',
          fill: true,
          borderDash: [6, 4],
          pointRadius: 3,
          borderWidth: 2,
        },
      ],
    },
    options: {
      plugins: {
        legend: { position: 'bottom' },
        title: {
          display: true,
          text: trendText,
          color: lastVal < firstVal ? '#22c55e' : '#ef4444',
          font: { size: 12, weight: '600' },
        },
      },
      scales: {
        y: {
          beginAtZero: false,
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
