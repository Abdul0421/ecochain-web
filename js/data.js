// ============================================================
// data.js — Data Simulasi EcoChain
// File ini berisi semua data dummy/simulasi yang digunakan
// di seluruh aplikasi. Ubah data di sini untuk memodifikasi
// apa yang ditampilkan di dashboard.
// ============================================================

const EcoData = {

  // ----------------------------------------------------------
  // PRODUK & STOK
  // 21 produk dalam 5 kategori
  // ----------------------------------------------------------
  products: [
    // Buah
    { id: 1,  name: 'Apel Malang',        category: 'Buah',    quantity: 450, capacity: 600,  unit: 'kg' },
    { id: 2,  name: 'Pisang Cavendish',    category: 'Buah',    quantity: 280, capacity: 500,  unit: 'kg' },
    { id: 3,  name: 'Jeruk Medan',         category: 'Buah',    quantity: 110, capacity: 400,  unit: 'kg' },
    { id: 4,  name: 'Mangga Harum Manis',  category: 'Buah',    quantity: 470, capacity: 500,  unit: 'kg' },
    // Sayuran
    { id: 5,  name: 'Bayam Organik',       category: 'Sayuran', quantity: 75,  capacity: 300,  unit: 'kg' },
    { id: 6,  name: 'Wortel Segar',        category: 'Sayuran', quantity: 350, capacity: 500,  unit: 'kg' },
    { id: 7,  name: 'Brokoli',             category: 'Sayuran', quantity: 200, capacity: 400,  unit: 'kg' },
    { id: 8,  name: 'Tomat Cherry',        category: 'Sayuran', quantity: 185, capacity: 200,  unit: 'kg' },
    // Protein
    { id: 9,  name: 'Daging Sapi',         category: 'Protein', quantity: 300, capacity: 500,  unit: 'kg' },
    { id: 10, name: 'Ayam Potong',         category: 'Protein', quantity: 120, capacity: 600,  unit: 'kg' },
    { id: 11, name: 'Ikan Tuna Segar',     category: 'Protein', quantity: 250, capacity: 400,  unit: 'kg' },
    { id: 12, name: 'Telur Ayam',          category: 'Protein', quantity: 800, capacity: 1000, unit: 'butir' },
    // Dairy
    { id: 13, name: 'Susu Segar',          category: 'Dairy',   quantity: 400, capacity: 600,  unit: 'liter' },
    { id: 14, name: 'Yogurt Plain',        category: 'Dairy',   quantity: 50,  capacity: 200,  unit: 'liter' },
    { id: 15, name: 'Keju Cheddar',        category: 'Dairy',   quantity: 185, capacity: 200,  unit: 'kg' },
    { id: 16, name: 'Mentega',             category: 'Dairy',   quantity: 100, capacity: 150,  unit: 'kg' },
    // Sembako
    { id: 17, name: 'Beras Premium',       category: 'Sembako', quantity: 2000, capacity: 3000, unit: 'kg' },
    { id: 18, name: 'Minyak Goreng',       category: 'Sembako', quantity: 800,  capacity: 1000, unit: 'liter' },
    { id: 19, name: 'Gula Pasir',          category: 'Sembako', quantity: 300,  capacity: 400,  unit: 'kg' },
    { id: 20, name: 'Tepung Terigu',       category: 'Sembako', quantity: 130,  capacity: 500,  unit: 'kg' },
    { id: 21, name: 'Kecap Manis',         category: 'Sembako', quantity: 250,  capacity: 300,  unit: 'liter' },
  ],

  // ----------------------------------------------------------
  // SUPPLIER (10 supplier)
  // ----------------------------------------------------------
  suppliers: [
    { id: 1,  name: 'PT Agro Nusantara',    location: 'Bogor, Jawa Barat',      distance: 60,  vehicle: 'Truk Sedang', fuel: 'Solar',    certifications: ['ISO 14001'],                onTimeRate: 95 },
    { id: 2,  name: 'CV Segar Abadi',        location: 'Bandung, Jawa Barat',    distance: 150, vehicle: 'Truk Besar',  fuel: 'Solar',    certifications: [],                            onTimeRate: 88 },
    { id: 3,  name: 'PT Maju Bersama',       location: 'Surabaya, Jawa Timur',   distance: 780, vehicle: 'Truk Besar',  fuel: 'Solar',    certifications: ['ISO 14001'],                onTimeRate: 92 },
    { id: 4,  name: 'UD Tani Sejahtera',     location: 'Malang, Jawa Timur',     distance: 820, vehicle: 'Truk Sedang', fuel: 'Pertamax', certifications: ['RSPO'],                      onTimeRate: 85 },
    { id: 5,  name: 'PT Ocean Fresh',        location: 'Semarang, Jawa Tengah',  distance: 450, vehicle: 'Truk Besar',  fuel: 'Solar',    certifications: ['MSC'],                       onTimeRate: 90 },
    { id: 6,  name: 'CV Hijau Lestari',      location: 'Yogyakarta, DIY',        distance: 520, vehicle: 'Van',         fuel: 'Pertalite', certifications: ['ISO 14001', 'Fair Trade'],  onTimeRate: 97 },
    { id: 7,  name: 'PT Sumber Pangan',      location: 'Cirebon, Jawa Barat',    distance: 200, vehicle: 'Pickup',      fuel: 'Pertalite', certifications: [],                           onTimeRate: 78 },
    { id: 8,  name: 'Koperasi Tani Makmur',  location: 'Garut, Jawa Barat',      distance: 180, vehicle: 'Truk Sedang', fuel: 'Solar',    certifications: ['Organic'],                   onTimeRate: 93 },
    { id: 9,  name: 'PT Indo Dairy',         location: 'Pasuruan, Jawa Timur',   distance: 800, vehicle: 'Truk Besar',  fuel: 'Solar',    certifications: ['ISO 14001'],                onTimeRate: 91 },
    { id: 10, name: 'CV Bumi Rasa',          location: 'Subang, Jawa Barat',     distance: 120, vehicle: 'Van',         fuel: 'Listrik',  certifications: ['ISO 14001', 'B Corp'],      onTimeRate: 96 },
  ],

  // ----------------------------------------------------------
  // RUTE DISTRIBUSI (8 rute)
  // ----------------------------------------------------------
  routes: [
    { id: 1, origin: 'Jakarta',   destination: 'Bogor',      distance: 60,  duration: 1.5,  vehicle: 'Truk Sedang', fuel: 'Solar' },
    { id: 2, origin: 'Jakarta',   destination: 'Bandung',    distance: 150, duration: 3.0,  vehicle: 'Truk Besar',  fuel: 'Solar' },
    { id: 3, origin: 'Jakarta',   destination: 'Cirebon',    distance: 200, duration: 4.0,  vehicle: 'Pickup',      fuel: 'Pertalite' },
    { id: 4, origin: 'Jakarta',   destination: 'Semarang',   distance: 450, duration: 8.0,  vehicle: 'Truk Besar',  fuel: 'Solar' },
    { id: 5, origin: 'Jakarta',   destination: 'Yogyakarta', distance: 520, duration: 9.0,  vehicle: 'Van',         fuel: 'Pertalite' },
    { id: 6, origin: 'Jakarta',   destination: 'Surabaya',   distance: 780, duration: 12.0, vehicle: 'Truk Besar',  fuel: 'Solar' },
    { id: 7, origin: 'Surabaya',  destination: 'Malang',     distance: 90,  duration: 2.0,  vehicle: 'Truk Sedang', fuel: 'Pertamax' },
    { id: 8, origin: 'Bandung',   destination: 'Garut',      distance: 65,  duration: 1.5,  vehicle: 'Van',         fuel: 'Listrik' },
  ],

  // ----------------------------------------------------------
  // FAKTOR EMISI CO2 (kg CO2 per km)
  // Berdasarkan estimasi rata-rata kendaraan di Indonesia
  // ----------------------------------------------------------
  emissionFactors: {
    'Truk Besar':  { 'Solar': 0.90, 'Pertamax': 0.80, 'Pertalite': 0.85, 'Listrik': 0.05 },
    'Truk Sedang': { 'Solar': 0.60, 'Pertamax': 0.50, 'Pertalite': 0.55, 'Listrik': 0.04 },
    'Pickup':      { 'Solar': 0.40, 'Pertamax': 0.30, 'Pertalite': 0.35, 'Listrik': 0.03 },
    'Van':         { 'Solar': 0.30, 'Pertamax': 0.25, 'Pertalite': 0.28, 'Listrik': 0.02 },
  },

  // Daftar kendaraan dan BBM (untuk dropdown)
  vehicleTypes: ['Truk Besar', 'Truk Sedang', 'Pickup', 'Van'],
  fuelTypes: ['Solar', 'Pertamax', 'Pertalite', 'Listrik'],

  // ----------------------------------------------------------
  // BOBOT AHP (Analytic Hierarchy Process) untuk skor supplier
  // Total bobot = 1.0 (100%)
  // ----------------------------------------------------------
  ahpWeights: {
    distance:      0.20,  // 20% — semakin dekat semakin baik
    emission:      0.25,  // 25% — emisi kendaraan rendah = nilai tinggi
    certification: 0.30,  // 30% — sertifikasi lingkungan
    onTime:        0.25,  // 25% — riwayat ketepatan waktu
  },

  // ----------------------------------------------------------
  // DATA HISTORIS — 6 bulan (Jan–Jun 2026)
  // ----------------------------------------------------------
  months: ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'Mei 2026', 'Jun 2026'],

  // Tren stok rata-rata per kategori (unit: kg/butir/liter)
  stockTrend: {
    'Buah':    [380, 420, 350, 480, 410, 450],
    'Sayuran': [250, 280, 220, 300, 270, 310],
    'Protein': [400, 380, 420, 350, 390, 370],
    'Dairy':   [300, 320, 280, 350, 310, 330],
    'Sembako': [1500, 1600, 1400, 1700, 1550, 1650],
  },

  // Total emisi CO2 per bulan (kg)
  monthlyEmissions:     [12500, 11800, 13200, 10500, 9800, 9200],
  monthlyEmissionTarget: [12000, 11500, 11000, 10500, 10000, 9500],

  // Status pengiriman saat ini
  distributionStatus: {
    onTime:    156,
    delay:     32,
    inTransit: 28,
  },

  // ----------------------------------------------------------
  // DATA ESG (Environmental, Social, Governance)
  // ----------------------------------------------------------
  esg: {
    // Environmental
    co2Reduced:       4250,   // kg CO2 yang berhasil dikurangi
    co2Target:        6000,   // target tahunan (kg)
    foodWastePrevented: 2.8,  // ton food waste yang dicegah
    foodWasteTarget:  4.0,    // target tahunan (ton)

    // Social
    localSuppliers:   7,      // jumlah supplier lokal
    totalSuppliers:   10,
    workersImpacted:  1250,   // pekerja yang terdampak positif
    communityPrograms: 4,     // program komunitas aktif

    // Governance
    complianceRate:   94,     // persentase kepatuhan (%)
    auditScore:       87,     // skor audit internal
    transparencyIndex: 91,    // indeks transparansi (%)

    // Efisiensi
    efficiencyImprovement: 18, // % peningkatan efisiensi

    // CO2 yang dikurangi per bulan (kg)
    monthlyReduction: [520, 580, 650, 720, 810, 970],

    // Kontribusi terhadap SDGs (persentase fokus)
    sdgContribution: { sdg12: 58, sdg13: 42 },

    // Target ESG tahunan
    targets: [
      { name: 'Reduksi Emisi CO2',        current: 4250, target: 6000, unit: 'kg',       icon: '🌍' },
      { name: 'Pencegahan Food Waste',     current: 2.8,  target: 4.0,  unit: 'ton',      icon: '🍃' },
      { name: 'Supplier Bersertifikasi',   current: 7,    target: 10,   unit: 'supplier', icon: '✅' },
      { name: 'Efisiensi Distribusi',      current: 82,   target: 95,   unit: '%',        icon: '📦' },
      { name: 'Skor Audit Governance',     current: 87,   target: 95,   unit: 'poin',     icon: '🏛️' },
    ],
  },
};


// ============================================================
// HELPER FUNCTIONS
// Fungsi-fungsi utilitas yang digunakan oleh modul-modul fitur
// ============================================================

/**
 * Menentukan status stok berdasarkan rasio quantity/capacity
 * @param {number} quantity - Jumlah stok saat ini
 * @param {number} capacity - Kapasitas maksimal
 * @returns {object} { status, label, color }
 */
function getStockStatus(quantity, capacity) {
  const ratio = quantity / capacity;
  if (ratio >= 0.9) return { status: 'overstock', label: 'Overstock', color: 'danger' };
  if (ratio <= 0.3) return { status: 'menipis',   label: 'Menipis',   color: 'warning' };
  return { status: 'aman', label: 'Aman', color: 'success' };
}

/**
 * Menghitung estimasi emisi CO2 (kg) berdasarkan kendaraan, BBM, dan jarak
 * @param {string} vehicle - Jenis kendaraan
 * @param {string} fuel - Jenis BBM
 * @param {number} distance - Jarak tempuh (km)
 * @returns {number} Emisi CO2 dalam kg (2 desimal)
 */
function calculateEmission(vehicle, fuel, distance) {
  const factor = EcoData.emissionFactors[vehicle]?.[fuel] || 0;
  return +(factor * distance).toFixed(2);
}

/**
 * Menghitung skor keberlanjutan supplier menggunakan metode AHP sederhana
 * Skor akhir = Σ (bobot_i × skor_kriteria_i), skala 0-100
 * @param {object} supplier - Object supplier dari EcoData.suppliers
 * @returns {object} { total, scores } — total = skor akhir, scores = detail per kriteria
 */
function calculateSupplierScore(supplier) {
  const w = EcoData.ahpWeights;
  const maxDistance = 850; // jarak terjauh untuk normalisasi

  // Kriteria 1: Jarak (semakin dekat = skor semakin tinggi)
  const distScore = Math.max(0, (1 - supplier.distance / maxDistance)) * 100;

  // Kriteria 2: Emisi kendaraan (semakin rendah = skor semakin tinggi)
  const emissionFactor = EcoData.emissionFactors[supplier.vehicle]?.[supplier.fuel] || 0.5;
  const emissionScore = Math.max(0, (1 - emissionFactor / 0.9)) * 100;

  // Kriteria 3: Sertifikasi (0 sertifikat=20, 1=70, 2+=100)
  const certCount = supplier.certifications.length;
  const certScore = certCount === 0 ? 20 : (certCount >= 2 ? 100 : 70);

  // Kriteria 4: Ketepatan waktu (langsung gunakan persentase)
  const onTimeScore = supplier.onTimeRate;

  // Hitung skor akhir (weighted sum)
  const total = +(
    w.distance * distScore +
    w.emission * emissionScore +
    w.certification * certScore +
    w.onTime * onTimeScore
  ).toFixed(1);

  return {
    total,
    scores: {
      distance:      +distScore.toFixed(1),
      emission:      +emissionScore.toFixed(1),
      certification: certScore,
      onTime:        onTimeScore,
    },
  };
}

/**
 * Menentukan rating huruf berdasarkan skor (A/B/C/D)
 * @param {number} score - Skor 0-100
 * @returns {object} { grade, color }
 */
function getSupplierGrade(score) {
  if (score >= 80) return { grade: 'A', color: 'success' };
  if (score >= 65) return { grade: 'B', color: 'info' };
  if (score >= 50) return { grade: 'C', color: 'warning' };
  return { grade: 'D', color: 'danger' };
}

/**
 * Format angka dengan pemisah ribuan (titik) — format Indonesia
 * @param {number} num - Angka yang akan diformat
 * @returns {string} Angka terformat, contoh: 12.500
 */
function formatNumber(num) {
  return num.toLocaleString('id-ID');
}

/**
 * Menghitung efisiensi rute (emisi per km)
 * @param {object} route - Object rute dari EcoData.routes
 * @returns {number} Emisi per km (3 desimal)
 */
function getRouteEfficiency(route) {
  const emission = calculateEmission(route.vehicle, route.fuel, route.distance);
  return +(emission / route.distance).toFixed(3);
}
