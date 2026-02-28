// ============================================
// Utils.js — Helper Functions & Seed Data
// ============================================

const Utils = {
  // --- Storage Helpers ---
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch { return []; }
  },
  set(key, data) { localStorage.setItem(key, JSON.stringify(data)); },
  getOne(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  },
  setOne(key, data) { localStorage.setItem(key, JSON.stringify(data)); },

  // --- ID Generator ---
  genId() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 5); },

  // --- Date/Time ---
  today() { return new Date().toISOString().split('T')[0]; },
  now() { return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); },
  formatDate(d) {
    if (!d) return '-';
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  },
  formatTime(t) { return t || '-'; },
  dayName(d) {
    return new Date(d).toLocaleDateString('id-ID', { weekday: 'long' });
  },

  // --- Toast ---
  showToast(msg, type = 'success') {
    let c = document.getElementById('toast-container');
    if (!c) { c = document.createElement('div'); c.id = 'toast-container'; c.className = 'toast-container'; document.body.appendChild(c); }
    const icons = { success: '✅', danger: '❌', warning: '⚠️', info: 'ℹ️' };
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span class="toast-message">${msg}</span><button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
    c.appendChild(t);
    setTimeout(() => { t.style.animation = 'fadeOut 0.3s ease forwards'; setTimeout(() => t.remove(), 300); }, 3500);
  },

  // --- Modal ---
  openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('active');
  },
  closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('active');
  },

  // --- Next Queue Number ---
  getNextQueueNumber(kodePoli, tanggal) {
    const antrian = this.get('antrian').filter(a => a.tanggal === tanggal && a.kode_poli === kodePoli);
    const num = antrian.length + 1;
    return kodePoli + '-' + String(num).padStart(3, '0');
  },

  // --- Find helpers ---
  findById(key, id) { return this.get(key).find(i => i.id === id); },
  findPoli(id) { return this.findById('poli', id); },
  findDokter(id) { return this.findById('dokter', id); },
  findPasien(id) { return this.findById('pasien', id); },

  // --- Simple hash (demo only) ---
  hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) { h = ((h << 5) - h) + str.charCodeAt(i); h |= 0; }
    return 'h' + Math.abs(h).toString(36);
  },

  // --- Seed Data ---
  initSeedData() {
    if (localStorage.getItem('_seeded')) return;

    const poli = [
      { id: 'poli1', nama_poli: 'Poli Umum', kode_poli: 'U', status: 'aktif' },
      { id: 'poli2', nama_poli: 'Poli Gigi', kode_poli: 'G', status: 'aktif' },
      { id: 'poli3', nama_poli: 'Poli Anak', kode_poli: 'A', status: 'aktif' },
      { id: 'poli4', nama_poli: 'Poli Mata', kode_poli: 'M', status: 'aktif' },
    ];

    const pwd = this.hash('admin123');
    const pwdDr = this.hash('dokter123');

    const users = [
      { id: 'usr1', nama: 'Administrator', role: 'admin', username: 'admin', password: pwd },
      { id: 'usr2', nama: 'Dr. Ahmad Fauzi', role: 'dokter', username: 'dr.ahmad', password: pwdDr },
      { id: 'usr3', nama: 'Dr. Siti Rahmawati', role: 'dokter', username: 'dr.siti', password: pwdDr },
      { id: 'usr4', nama: 'Dr. Budi Santoso', role: 'dokter', username: 'dr.budi', password: pwdDr },
      { id: 'usr5', nama: 'Dr. Rina Kartika', role: 'dokter', username: 'dr.rina', password: pwdDr },
    ];

    const dokter = [
      { id: 'dok1', nama: 'Dr. Ahmad Fauzi', poli_id: 'poli1', jadwal: 'Senin-Jumat 08:00-12:00', user_id: 'usr2' },
      { id: 'dok2', nama: 'Dr. Siti Rahmawati', poli_id: 'poli2', jadwal: 'Senin-Jumat 08:00-12:00', user_id: 'usr3' },
      { id: 'dok3', nama: 'Dr. Budi Santoso', poli_id: 'poli3', jadwal: 'Senin-Jumat 09:00-13:00', user_id: 'usr4' },
      { id: 'dok4', nama: 'Dr. Rina Kartika', poli_id: 'poli4', jadwal: 'Senin-Kamis 08:00-11:00', user_id: 'usr5' },
    ];

    const pasien = [
      { id: 'pas1', nik: '3201010101010001', nama: 'Andi Wijaya', no_hp: '081234567890', alamat: 'Jl. Merdeka 10', tanggal_lahir: '1990-05-15' },
      { id: 'pas2', nik: '3201010101010002', nama: 'Budi Hartono', no_hp: '081234567891', alamat: 'Jl. Sudirman 20', tanggal_lahir: '1985-08-22' },
      { id: 'pas3', nik: '3201010101010003', nama: 'Citra Dewi', no_hp: '081234567892', alamat: 'Jl. Gatot Subroto 5', tanggal_lahir: '1995-03-10' },
      { id: 'pas4', nik: '3201010101010004', nama: 'Dian Sari', no_hp: '081234567893', alamat: 'Jl. Ahmad Yani 8', tanggal_lahir: '2000-12-01' },
      { id: 'pas5', nik: '3201010101010005', nama: 'Eko Prasetyo', no_hp: '081234567894', alamat: 'Jl. Diponegoro 15', tanggal_lahir: '1988-07-30' },
      { id: 'pas6', nik: '3201010101010006', nama: 'Fitri Handayani', no_hp: '081234567895', alamat: 'Jl. Pahlawan 3', tanggal_lahir: '1992-11-08' },
      { id: 'pas7', nik: '3201010101010007', nama: 'Gunawan Saputra', no_hp: '081234567896', alamat: 'Jl. Imam Bonjol 7', tanggal_lahir: '1980-02-14' },
      { id: 'pas8', nik: '3201010101010008', nama: 'Hana Puspita', no_hp: '081234567897', alamat: 'Jl. Cut Nyak Dien 12', tanggal_lahir: '1998-06-25' },
      { id: 'pas9', nik: '3201010101010009', nama: 'Irfan Maulana', no_hp: '081234567898', alamat: 'Jl. Teuku Umar 9', tanggal_lahir: '1993-09-19' },
      { id: 'pas10', nik: '3201010101010010', nama: 'Joko Widodo', no_hp: '081234567899', alamat: 'Jl. Kartini 22', tanggal_lahir: '1975-04-03' },
      { id: 'pas11', nik: '3201010101010011', nama: 'Kartika Sari', no_hp: '081234567800', alamat: 'Jl. RA Kartini 5', tanggal_lahir: '1996-01-17' },
      { id: 'pas12', nik: '3201010101010012', nama: 'Lukman Hakim', no_hp: '081234567801', alamat: 'Jl. Hasanuddin 18', tanggal_lahir: '1989-10-30' },
      { id: 'pas13', nik: '3201010101010013', nama: 'Maya Anggraini', no_hp: '081234567802', alamat: 'Jl. Veteran 4', tanggal_lahir: '2001-03-22' },
      { id: 'pas14', nik: '3201010101010014', nama: 'Nanda Pratama', no_hp: '081234567803', alamat: 'Jl. Pattimura 11', tanggal_lahir: '1994-07-14' },
      { id: 'pas15', nik: '3201010101010015', nama: 'Olivia Putri', no_hp: '081234567804', alamat: 'Jl. Juanda 6', tanggal_lahir: '1997-12-05' },
      { id: 'pas16', nik: '3201010101010016', nama: 'Putra Ramadhan', no_hp: '081234567805', alamat: 'Jl. Asia Afrika 14', tanggal_lahir: '1986-08-11' },
      { id: 'pas17', nik: '3201010101010017', nama: 'Qori Amalia', no_hp: '081234567806', alamat: 'Jl. Soekarno 2', tanggal_lahir: '1999-05-28' },
      { id: 'pas18', nik: '3201010101010018', nama: 'Rizki Ananda', no_hp: '081234567807', alamat: 'Jl. Hatta 19', tanggal_lahir: '1991-11-16' },
      { id: 'pas19', nik: '3201010101010019', nama: 'Sinta Maharani', no_hp: '081234567808', alamat: 'Jl. Pemuda 21', tanggal_lahir: '2002-02-09' },
      { id: 'pas20', nik: '3201010101010020', nama: 'Taufik Hidayat', no_hp: '081234567809', alamat: 'Jl. Gajah Mada 17', tanggal_lahir: '1983-06-20' },
      { id: 'pas21', nik: '3201010101010021', nama: 'Umi Kalsum', no_hp: '081234567810', alamat: 'Jl. Hayam Wuruk 8', tanggal_lahir: '1978-09-04' },
      { id: 'pas22', nik: '3201010101010022', nama: 'Vino Bastian', no_hp: '081234567811', alamat: 'Jl. Sisingamangaraja 3', tanggal_lahir: '1987-01-27' },
      { id: 'pas23', nik: '3201010101010023', nama: 'Wati Sulistyo', no_hp: '081234567812', alamat: 'Jl. Sultan Agung 16', tanggal_lahir: '1995-10-13' },
      { id: 'pas24', nik: '3201010101010024', nama: 'Xaverius Tanoto', no_hp: '081234567813', alamat: 'Jl. MT Haryono 25', tanggal_lahir: '1990-04-08' },
      { id: 'pas25', nik: '3201010101010025', nama: 'Yanti Kusmayanti', no_hp: '081234567814', alamat: 'Jl. Thamrin 30', tanggal_lahir: '1982-12-19' },
      { id: 'pas26', nik: '3201010101010026', nama: 'Zainal Abidin', no_hp: '081234567815', alamat: 'Jl. Rasuna Said 13', tanggal_lahir: '1976-03-06' },
      { id: 'pas27', nik: '3201010101010027', nama: 'Agus Setiawan', no_hp: '081234567816', alamat: 'Jl. Kuningan 7', tanggal_lahir: '1993-08-15' },
      { id: 'pas28', nik: '3201010101010028', nama: 'Bayu Nugroho', no_hp: '081234567817', alamat: 'Jl. Senopati 11', tanggal_lahir: '1988-05-22' },
      { id: 'pas29', nik: '3201010101010029', nama: 'Cahaya Lestari', no_hp: '081234567818', alamat: 'Jl. Casablanca 4', tanggal_lahir: '2000-07-01' },
      { id: 'pas30', nik: '3201010101010030', nama: 'Dewi Anggraeni', no_hp: '081234567819', alamat: 'Jl. Tendean 9', tanggal_lahir: '1997-09-30' },
    ];

    const today = this.today();
    const antrian = [
      // ===== POLI UMUM (U) — 18 antrian =====
      // Selesai (7)
      { id: 'ant1', nomor: 'U-001', pasien_id: 'pas1', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '07:30', waktu_panggil: '08:00', waktu_selesai: '08:15', status: 'selesai' },
      { id: 'ant2', nomor: 'U-002', pasien_id: 'pas2', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '07:35', waktu_panggil: '08:15', waktu_selesai: '08:30', status: 'selesai' },
      { id: 'ant3', nomor: 'U-003', pasien_id: 'pas3', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '07:40', waktu_panggil: '08:30', waktu_selesai: '08:50', status: 'selesai' },
      { id: 'ant4', nomor: 'U-004', pasien_id: 'pas6', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '07:50', waktu_panggil: '08:50', waktu_selesai: '09:10', status: 'selesai' },
      { id: 'ant5', nomor: 'U-005', pasien_id: 'pas7', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:00', waktu_panggil: '09:10', waktu_selesai: '09:25', status: 'selesai' },
      { id: 'ant6', nomor: 'U-006', pasien_id: 'pas8', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:05', waktu_panggil: '09:25', waktu_selesai: '09:40', status: 'selesai' },
      { id: 'ant7', nomor: 'U-007', pasien_id: 'pas9', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:10', waktu_panggil: '09:40', waktu_selesai: '09:55', status: 'selesai' },
      // Dilayani (1)
      { id: 'ant8', nomor: 'U-008', pasien_id: 'pas10', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:15', waktu_panggil: '09:55', waktu_selesai: null, status: 'dilayani' },
      // Dipanggil (1)
      { id: 'ant9', nomor: 'U-009', pasien_id: 'pas11', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:20', waktu_panggil: '10:10', waktu_selesai: null, status: 'dipanggil' },
      // Menunggu (6)
      { id: 'ant10', nomor: 'U-010', pasien_id: 'pas12', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:25', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant11', nomor: 'U-011', pasien_id: 'pas13', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:30', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant12', nomor: 'U-012', pasien_id: 'pas14', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:35', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant13', nomor: 'U-013', pasien_id: 'pas15', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:40', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant14', nomor: 'U-014', pasien_id: 'pas16', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:50', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant15', nomor: 'U-015', pasien_id: 'pas17', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '09:00', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      // Batal (3)
      { id: 'ant16', nomor: 'U-016', pasien_id: 'pas18', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '07:45', waktu_panggil: null, waktu_selesai: null, status: 'batal' },
      { id: 'ant17', nomor: 'U-017', pasien_id: 'pas19', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:12', waktu_panggil: null, waktu_selesai: null, status: 'batal' },
      { id: 'ant18', nomor: 'U-018', pasien_id: 'pas20', poli_id: 'poli1', kode_poli: 'U', dokter_id: 'dok1', tanggal: today, waktu_daftar: '08:55', waktu_panggil: null, waktu_selesai: null, status: 'batal' },

      // ===== POLI GIGI (G) — 12 antrian =====
      // Selesai (4)
      { id: 'ant19', nomor: 'G-001', pasien_id: 'pas21', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:00', waktu_panggil: '08:15', waktu_selesai: '08:40', status: 'selesai' },
      { id: 'ant20', nomor: 'G-002', pasien_id: 'pas22', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:05', waktu_panggil: '08:40', waktu_selesai: '09:05', status: 'selesai' },
      { id: 'ant21', nomor: 'G-003', pasien_id: 'pas23', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:10', waktu_panggil: '09:05', waktu_selesai: '09:30', status: 'selesai' },
      { id: 'ant22', nomor: 'G-004', pasien_id: 'pas4', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:15', waktu_panggil: '09:30', waktu_selesai: '09:50', status: 'selesai' },
      // Dilayani (1)
      { id: 'ant23', nomor: 'G-005', pasien_id: 'pas24', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:20', waktu_panggil: '09:50', waktu_selesai: null, status: 'dilayani' },
      // Dipanggil (1)
      { id: 'ant24', nomor: 'G-006', pasien_id: 'pas25', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:25', waktu_panggil: '10:05', waktu_selesai: null, status: 'dipanggil' },
      // Menunggu (4)
      { id: 'ant25', nomor: 'G-007', pasien_id: 'pas26', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:30', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant26', nomor: 'G-008', pasien_id: 'pas27', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:40', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant27', nomor: 'G-009', pasien_id: 'pas28', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:50', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant28', nomor: 'G-010', pasien_id: 'pas29', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '09:00', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      // Batal (2)
      { id: 'ant29', nomor: 'G-011', pasien_id: 'pas30', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '08:08', waktu_panggil: null, waktu_selesai: null, status: 'batal' },
      { id: 'ant30', nomor: 'G-012', pasien_id: 'pas5', poli_id: 'poli2', kode_poli: 'G', dokter_id: 'dok2', tanggal: today, waktu_daftar: '09:10', waktu_panggil: null, waktu_selesai: null, status: 'batal' },

      // ===== POLI ANAK (A) — 12 antrian =====
      // Selesai (4)
      { id: 'ant31', nomor: 'A-001', pasien_id: 'pas13', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:00', waktu_panggil: '09:10', waktu_selesai: '09:25', status: 'selesai' },
      { id: 'ant32', nomor: 'A-002', pasien_id: 'pas19', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:05', waktu_panggil: '09:25', waktu_selesai: '09:40', status: 'selesai' },
      { id: 'ant33', nomor: 'A-003', pasien_id: 'pas8', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:10', waktu_panggil: '09:40', waktu_selesai: '09:55', status: 'selesai' },
      { id: 'ant34', nomor: 'A-004', pasien_id: 'pas15', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:15', waktu_panggil: '09:55', waktu_selesai: '10:10', status: 'selesai' },
      // Dilayani (1)
      { id: 'ant35', nomor: 'A-005', pasien_id: 'pas20', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:20', waktu_panggil: '10:10', waktu_selesai: null, status: 'dilayani' },
      // Dipanggil (1)
      { id: 'ant36', nomor: 'A-006', pasien_id: 'pas6', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:25', waktu_panggil: '10:20', waktu_selesai: null, status: 'dipanggil' },
      // Menunggu (4)
      { id: 'ant37', nomor: 'A-007', pasien_id: 'pas9', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:30', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant38', nomor: 'A-008', pasien_id: 'pas17', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:35', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant39', nomor: 'A-009', pasien_id: 'pas22', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:40', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant40', nomor: 'A-010', pasien_id: 'pas27', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:50', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      // Batal (2)
      { id: 'ant41', nomor: 'A-011', pasien_id: 'pas30', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:08', waktu_panggil: null, waktu_selesai: null, status: 'batal' },
      { id: 'ant42', nomor: 'A-012', pasien_id: 'pas1', poli_id: 'poli3', kode_poli: 'A', dokter_id: 'dok3', tanggal: today, waktu_daftar: '09:45', waktu_panggil: null, waktu_selesai: null, status: 'batal' },

      // ===== POLI MATA (M) — 8 antrian =====
      // Selesai (2)
      { id: 'ant43', nomor: 'M-001', pasien_id: 'pas10', poli_id: 'poli4', kode_poli: 'M', dokter_id: 'dok4', tanggal: today, waktu_daftar: '08:00', waktu_panggil: '08:10', waktu_selesai: '08:35', status: 'selesai' },
      { id: 'ant44', nomor: 'M-002', pasien_id: 'pas16', poli_id: 'poli4', kode_poli: 'M', dokter_id: 'dok4', tanggal: today, waktu_daftar: '08:05', waktu_panggil: '08:35', waktu_selesai: '09:00', status: 'selesai' },
      // Dilayani (1)
      { id: 'ant45', nomor: 'M-003', pasien_id: 'pas23', poli_id: 'poli4', kode_poli: 'M', dokter_id: 'dok4', tanggal: today, waktu_daftar: '08:10', waktu_panggil: '09:00', waktu_selesai: null, status: 'dilayani' },
      // Dipanggil (1)
      { id: 'ant46', nomor: 'M-004', pasien_id: 'pas26', poli_id: 'poli4', kode_poli: 'M', dokter_id: 'dok4', tanggal: today, waktu_daftar: '08:15', waktu_panggil: '09:15', waktu_selesai: null, status: 'dipanggil' },
      // Menunggu (3)
      { id: 'ant47', nomor: 'M-005', pasien_id: 'pas28', poli_id: 'poli4', kode_poli: 'M', dokter_id: 'dok4', tanggal: today, waktu_daftar: '08:20', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant48', nomor: 'M-006', pasien_id: 'pas7', poli_id: 'poli4', kode_poli: 'M', dokter_id: 'dok4', tanggal: today, waktu_daftar: '08:30', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      { id: 'ant49', nomor: 'M-007', pasien_id: 'pas14', poli_id: 'poli4', kode_poli: 'M', dokter_id: 'dok4', tanggal: today, waktu_daftar: '08:45', waktu_panggil: null, waktu_selesai: null, status: 'menunggu' },
      // Batal (1)
      { id: 'ant50', nomor: 'M-008', pasien_id: 'pas21', poli_id: 'poli4', kode_poli: 'M', dokter_id: 'dok4', tanggal: today, waktu_daftar: '08:25', waktu_panggil: null, waktu_selesai: null, status: 'batal' },
    ];

    this.set('users', users);
    this.set('poli', poli);
    this.set('dokter', dokter);
    this.set('pasien', pasien);
    this.set('antrian', antrian);
    localStorage.setItem('_seeded', '1');
  }
};

// Auto-init seed data
Utils.initSeedData();
