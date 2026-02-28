# 📋 Project Brief: Sistem Antrian Puskesmas / Klinik

## 1. Latar Belakang

Puskesmas dan klinik membutuhkan sistem antrian digital untuk menggantikan proses manual yang tidak efisien. Sistem ini bertujuan untuk:

- **Mengurangi waktu tunggu** pasien dengan estimasi waktu real-time
- **Menertibkan alur pelayanan** dari registrasi hingga selesai
- **Memudahkan petugas** dalam memanggil dan mengelola antrian
- **Menyediakan data & laporan** kunjungan harian untuk manajemen

---

## 2. Tujuan Proyek

| No | Tujuan | Indikator Keberhasilan |
|----|--------|------------------------|
| 1 | Digitalisasi antrian pasien | Pasien mendapat nomor antrian otomatis |
| 2 | Monitoring antrian real-time | Display monitor menampilkan status antrian terkini |
| 3 | Pemanggilan antrian oleh petugas | Admin/dokter dapat memanggil pasien via sistem |
| 4 | Manajemen data poli & dokter | CRUD data poli dan dokter tersedia |
| 5 | Laporan harian | Rekap jumlah pasien per poli per hari |

---

## 3. Ruang Lingkup (Scope)

### ✅ Yang Termasuk (In Scope)

- Registrasi & pengambilan nomor antrian (walk-in)
- Dashboard admin untuk monitor dan panggil antrian
- Dashboard dokter untuk melihat daftar pasien hari ini
- Manajemen data poli, dokter, dan pasien
- Tampilan display TV/monitor antrian
- Laporan harian sederhana

### ❌ Yang Tidak Termasuk (Out of Scope — untuk pengembangan lanjutan)

- Booking online / pendaftaran via mobile app
- Notifikasi WhatsApp / SMS
- Integrasi dengan sistem rekam medis (SIMRS)
- Statistik & grafik lanjutan
- Estimasi waktu tunggu real-time

---

## 4. Pengguna Sistem (User Roles)

### 👤 Pasien

| Menu | Deskripsi |
|------|-----------|
| Beranda | Halaman utama, info antrian hari ini |
| Ambil Antrian | Pilih poli → input data → dapat nomor antrian |
| Cek Status Antrian | Lihat posisi antrian saat ini |
| Riwayat Kunjungan | Histori kunjungan sebelumnya |

### 🧑‍💼 Admin / Petugas

| Menu | Deskripsi |
|------|-----------|
| Dashboard | Ringkasan antrian hari ini per poli |
| Kelola Poli | Tambah / edit / hapus data poli |
| Kelola Dokter | Tambah / edit / hapus data dokter |
| Monitor Antrian | Pantau antrian semua poli secara real-time |
| Panggil Antrian | Klik "Next" untuk panggil pasien berikutnya |
| Laporan Harian | Rekap jumlah pasien per poli |

### 👨‍⚕️ Dokter

| Menu | Deskripsi |
|------|-----------|
| Dashboard Poli | Ringkasan antrian di poli dokter |
| Daftar Pasien Hari Ini | List pasien yang harus dilayani |
| Update Status | Tandai pasien sebagai "selesai" |

---

## 5. Alur Sistem (System Flow)

### A. Alur Utama — Pasien Datang Hingga Selesai

```
Pasien Datang / Daftar
        ↓
Registrasi (Input NIK / No. RM + Pilih Poli)
        ↓
Sistem Generate Nomor Antrian Otomatis
        ↓
Nomor Disimpan ke Database + Estimasi Waktu Tunggu
        ↓
Pasien Menunggu (tampil di display monitor)
        ↓
Admin / Dokter Klik "Next" → Status = "Dipanggil"
        ↓
Pasien Dilayani Dokter
        ↓
Dokter Klik "Selesai" → Status = "Selesai"
        ↓
Resep / Pembayaran (opsional)
```

### B. Detail Tiap Tahap

| Tahap | Proses | Detail |
|-------|--------|--------|
| 1. Registrasi | Pendaftaran pasien | Input NIK / No. RM, pilih poli, pilih jadwal (jika online) |
| 2. Generate Antrian | Pembuatan nomor antrian | Nomor otomatis (format: `A-001`), disimpan ke database, estimasi waktu |
| 3. Menunggu | Pasien menunggu giliran | Antrian berjalan ditampilkan di display monitor |
| 4. Pemanggilan | Admin/dokter memanggil | Klik "Next" → status berubah "Dipanggil" |
| 5. Pelayanan | Dokter melayani pasien | Dokter melihat data pasien, lakukan pemeriksaan |
| 6. Selesai | Proses selesai | Status berubah "Selesai", pasien keluar dari antrian |

### C. Logic Pemanggilan Antrian

```
Admin Klik "Next"
        ↓
Query: SELECT * FROM antrian WHERE status = 'menunggu' ORDER BY nomor ASC LIMIT 1
        ↓
UPDATE status = 'dipanggil'
        ↓
Tampilkan nomor di layar monitor + suara notifikasi
```

---

## 6. Struktur Database

### 📌 Tabel: `users`

| Kolom | Tipe Data | Keterangan |
|-------|-----------|------------|
| `id` | INT (PK, AI) | ID unik user |
| `nama` | VARCHAR(100) | Nama lengkap |
| `role` | ENUM('admin', 'dokter', 'pasien') | Hak akses |
| `username` | VARCHAR(50) UNIQUE | Username login |
| `password` | VARCHAR(255) | Password (hashed) |
| `created_at` | TIMESTAMP | Waktu dibuat |

### 📌 Tabel: `poli`

| Kolom | Tipe Data | Keterangan |
|-------|-----------|------------|
| `id` | INT (PK, AI) | ID unik poli |
| `nama_poli` | VARCHAR(100) | Nama poli (contoh: Umum, Gigi, Anak) |
| `kode_poli` | VARCHAR(10) UNIQUE | Kode singkat (contoh: POL-U, POL-G) |
| `status` | ENUM('aktif', 'nonaktif') | Status poli |

### 📌 Tabel: `dokter`

| Kolom | Tipe Data | Keterangan |
|-------|-----------|------------|
| `id` | INT (PK, AI) | ID unik dokter |
| `nama` | VARCHAR(100) | Nama dokter |
| `poli_id` | INT (FK → poli.id) | Poli tempat bertugas |
| `jadwal` | VARCHAR(255) | Jadwal praktik (contoh: Senin-Jumat 08:00-12:00) |
| `user_id` | INT (FK → users.id) | Relasi ke akun login |

### 📌 Tabel: `pasien`

| Kolom | Tipe Data | Keterangan |
|-------|-----------|------------|
| `id` | INT (PK, AI) | ID unik pasien |
| `nik` | VARCHAR(16) UNIQUE | Nomor Induk Kependudukan |
| `nama` | VARCHAR(100) | Nama lengkap |
| `no_hp` | VARCHAR(15) | Nomor telepon |
| `alamat` | TEXT | Alamat pasien |
| `tanggal_lahir` | DATE | Tanggal lahir |

### 📌 Tabel: `antrian`

| Kolom | Tipe Data | Keterangan |
|-------|-----------|------------|
| `id` | INT (PK, AI) | ID unik antrian |
| `nomor` | VARCHAR(10) | Nomor antrian (contoh: A-001) |
| `pasien_id` | INT (FK → pasien.id) | Pasien yang mengantri |
| `poli_id` | INT (FK → poli.id) | Poli tujuan |
| `dokter_id` | INT (FK → dokter.id) | Dokter yang menangani |
| `tanggal` | DATE | Tanggal antrian |
| `waktu_daftar` | TIME | Jam pendaftaran |
| `waktu_panggil` | TIME | Jam dipanggil (nullable) |
| `waktu_selesai` | TIME | Jam selesai (nullable) |
| `status` | ENUM('menunggu', 'dipanggil', 'dilayani', 'selesai', 'batal') | Status antrian |

### Diagram Relasi Antar Tabel

```
users ──────┐
            │ 1:1
            ▼
dokter ────→ poli
  │
  │ 1:N
  ▼
antrian ←── pasien
  │
  └────────→ poli
```

---

## 7. Struktur Folder Proyek

```
/antrian-app
│
├── index.html                  # Landing page / beranda
├── login.html                  # Halaman login
├── register.html               # Halaman registrasi pasien baru
│
├── /css
│   ├── style.css               # Style utama
│   ├── dashboard.css           # Style khusus dashboard
│   └── display.css             # Style khusus display monitor antrian
│
├── /js
│   ├── auth.js                 # Logic login, logout, session
│   ├── antrian.js              # Logic ambil & kelola antrian
│   ├── dashboard.js            # Logic dashboard admin/dokter
│   ├── display.js              # Logic display monitor antrian
│   └── utils.js                # Helper functions (format tanggal, dll)
│
├── /admin
│   ├── dashboard.html          # Dashboard admin
│   ├── kelola-poli.html        # CRUD data poli
│   ├── kelola-dokter.html      # CRUD data dokter
│   ├── monitor.html            # Monitor antrian real-time
│   └── laporan.html            # Laporan harian
│
├── /dokter
│   ├── dashboard.html          # Dashboard dokter
│   └── pasien-hari-ini.html    # Daftar pasien hari ini
│
├── /pasien
│   ├── ambil-antrian.html      # Form ambil antrian
│   ├── status.html             # Cek status antrian
│   └── riwayat.html            # Riwayat kunjungan
│
└── /display
    └── monitor.html            # Tampilan display TV/monitor antrian
```

---

## 8. Teknologi yang Digunakan

| Layer | Teknologi | Keterangan |
|-------|-----------|------------|
| Frontend | HTML5, CSS3, JavaScript (Vanilla) | Antarmuka pengguna |
| Styling | CSS Custom / Bootstrap 5 | Responsive design |
| Backend | _(belum ditentukan)_ | Opsi: PHP, Node.js, atau Python |
| Database | _(belum ditentukan)_ | Opsi: MySQL, PostgreSQL, atau SQLite |
| Storage Lokal | LocalStorage / SessionStorage | Untuk prototipe awal tanpa backend |

> [!NOTE]
> Pada tahap awal pengembangan, data akan disimpan menggunakan **LocalStorage** sehingga aplikasi bisa berjalan tanpa backend/server. Backend dan database akan diintegrasikan pada tahap selanjutnya.

---

## 9. Tahapan Pengembangan (Roadmap)

| Tahap | Deskripsi | Target Output |
|-------|-----------|---------------|
| 1 | Setup & Struktur HTML Dasar | Semua halaman HTML terbuat dengan struktur semantic |
| 2 | Styling CSS (Layout & Komponen) | Tampilan responsif dan profesional |
| 3 | Implementasi Auth (Login/Logout) | Sistem login berdasarkan role menggunakan LocalStorage |
| 4 | CRUD Data Poli & Dokter | Admin bisa kelola data poli dan dokter |
| 5 | Sistem Antrian (Ambil & Generate) | Pasien bisa ambil nomor antrian |
| 6 | Monitor & Pemanggilan Antrian | Admin bisa pantau dan panggil antrian |
| 7 | Dashboard & Laporan | Dashboard ringkasan + laporan harian |
| 8 | Display Monitor Antrian | Tampilan TV/monitor untuk ruang tunggu |
| 9 | Polish & Testing | Bug fixing, UX improvement, testing |
| 10 | Integrasi Backend _(opsional)_ | Migrasi dari LocalStorage ke database |

---

## 10. Fitur Tambahan (Pengembangan Lanjutan)

Fitur-fitur berikut **tidak termasuk** dalam scope awal, namun bisa dikembangkan di fase selanjutnya:

| Fitur | Prioritas | Keterangan |
|-------|-----------|------------|
| Booking online via mobile | 🟡 Medium | Pasien bisa daftar dari HP sebelum datang |
| Estimasi waktu tunggu real-time | 🟡 Medium | Hitung berdasarkan rata-rata waktu pelayanan |
| Notifikasi WhatsApp / SMS | 🟠 Low | Kirim notifikasi saat nomor hampir dipanggil |
| Display TV antrian otomatis | 🟢 High | Auto-update tanpa refresh |
| Integrasi rekam medis (SIMRS) | 🔴 Low | Butuh API dari sistem RS |
| Statistik & laporan grafik | 🟡 Medium | Chart.js untuk visualisasi data |

---

## 11. Catatan & Ketentuan

- Semua password harus di-**hash** (tidak boleh plaintext)
- Format nomor antrian: `[KODE_POLI]-[NOMOR]` → contoh: `U-001`, `G-003`
- Reset antrian dilakukan **setiap hari** (nomor kembali ke 001)
- Status antrian yang valid: `menunggu` → `dipanggil` → `dilayani` → `selesai` / `batal`
- Setiap poli memiliki antrian **terpisah**
- Sistem harus **responsif** (bisa diakses via desktop & mobile)
