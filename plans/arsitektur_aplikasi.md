# Arsitektur Aplikasi Jadwal Pelajaran

## Ringkasan Proyek
Aplikasi web berbasis browser untuk membuat jadwal pelajaran tanpa menggunakan database eksternal. Semua data disimpan di browser menggunakan localStorage.

## Teknologi yang Digunakan
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Penyimpanan**: localStorage browser
- **Styling**: CSS Grid dan Flexbox untuk layout responsif
- **Manipulasi DOM**: Vanilla JavaScript

## Struktur Data

### 1. Data Guru
```javascript
{
  id: string, // unique identifier
  nama: string, // nama lengkap guru
  nip: string, // nomor induk pegawai (opsional)
  mataPelajaran: string[], // daftar mata pelajaran yang diajarkan
  kontak: string // informasi kontak (opsional)
}
```

### 2. Data Kelas
```javascript
{
  id: string, // unique identifier
  nama: string, // nama kelas (misal: "X IPA 1", "VII B")
  tingkat: string, // tingkat kelas (misal: "X", "VII")
  jurusan: string, // jurusan (opsional, misal: "IPA", "IPS")
  waliKelas: string, // ID guru wali kelas (opsional)
  kapasitas: number // jumlah maksimal siswa (opsional)
}
```

### 3. Konfigurasi Jam Pelajaran
```javascript
{
  id: string, // unique identifier
  nama: string, // nama konfigurasi (misal: "Jam Pelajaran Reguler")
  hari: string[], // hari aktif (Senin, Selasa, dll)
  jamPelajaran: [
    {
      id: string, // unique identifier untuk jam ini
      nama: string, // nama jam (misal: "Jam 1", "Istirahat")
      waktuMulai: string, // format "HH:MM"
      waktuSelesai: string, // format "HH:MM"
      isIstirahat: boolean // true jika ini jam istirahat
    }
  ]
}
```

### 4. Data Jadwal
```javascript
{
  id: string, // unique identifier
  idKelas: string, // ID kelas
  idGuru: string, // ID guru
  idJamPelajaran: string, // ID jam pelajaran dari konfigurasi
  hari: string, // hari (Senin, Selasa, dll)
  mataPelajaran: string, // mata pelajaran yang diajarkan
  ruangan: string // ruangan kelas (opsional)
}
```

## Struktur Aplikasi

### Folder Structure
```
jadwal_maker/
├── index.html              // Halaman utama
├── css/
│   ├── style.css          // Stylesheet utama
│   └── components.css     // Styles untuk komponen spesifik
├── js/
│   ├── app.js            // File utama aplikasi
│   ├── dataManager.js    // Manajemen data localStorage
│   ├── guruManager.js    // Manajemen data guru
│   ├── kelasManager.js   // Manajemen data kelas
│   ├── jadwalManager.js  // Manajemen jadwal
│   ├── jamManager.js     // Manajemen konfigurasi jam
│   └── utils.js          // Fungsi utilitas
├── assets/
│   └── icons/            // Ikon aplikasi
└── plans/                // Dokumentasi perencanaan
```

## Komponen UI Utama

### 1. Navigasi/Menu
- Dashboard
- Manajemen Guru
- Manajemen Kelas
- Konfigurasi Jam Pelajaran
- Pembuatan Jadwal
- Lihat Jadwal

### 2. Dashboard
- Ringkasan data (jumlah guru, kelas, jadwal)
- Akses cepat ke fitur utama
- Notifikasi konflik jadwal (jika ada)

### 3. Manajemen Guru
- Tabel daftar guru
- Form tambah/edit guru
- Filter dan pencarian guru
- Detail guru (menampilkan mata pelajaran yang diajarkan)

### 4. Manajemen Kelas
- Tabel daftar kelas
- Form tambah/edit kelas
- Filter dan pencarian kelas
- Detail kelas

### 5. Konfigurasi Jam Pelajaran
- Form konfigurasi jam pelajaran
- Tabel jam pelajaran
- Preview jam pelajaran per hari

### 6. Pembuatan Jadwal
- Pemilihan kelas
- Grid jadwal interaktif
- Drag & drop untuk menempatkan guru ke slot jadwal
- Validasi otomatis untuk mencegah konflik

### 7. Lihat Jadwal
- Pemilihan kelas
- Tampilan jadwal per hari/minggu
- Filter per guru
- Export jadwal ke format PDF atau Excel

## Alur Kerja Aplikasi

### 1. Inisialisasi
- Memuat data dari localStorage
- Inisialisasi UI
- Setup event listeners

### 2. Manajemen Data
- CRUD operations untuk guru, kelas, dan jadwal
- Validasi data sebelum disimpan
- Sinkronisasi data antar komponen

### 3. Pembuatan Jadwal
- Memilih kelas
- Menampilkan grid jadwal berdasarkan konfigurasi jam
- Menambahkan guru ke slot jadwal
- Validasi konflik (guru bentrok, ruangan bentrok)

### 4. Penyimpanan Data
- Auto-save ke localStorage
- Backup/restore data
- Export/import data

## Fitur Tambahan

### 1. Validasi Jadwal
- Mencegah guru mengajar di dua kelas pada jam yang sama
- Mencegah ruangan digunakan oleh dua kelas pada jam yang sama
- Notifikasi konflik jadwal

### 2. Import/Export
- Export jadwal ke format PDF
- Export data ke JSON untuk backup
- Import data dari file JSON

### 3. Responsif
- Tampilan yang optimal di desktop dan mobile
- Grid jadwal yang responsif
- Navigasi yang mudah di layar kecil

## Pertimbangan Teknis

### 1. Penyimpanan Data
- Menggunakan localStorage untuk menyimpan data
- Serialisasi data ke JSON
- Membatasi ukuran data untuk mencegah masalah performa

### 2. Performa
- Lazy loading untuk data yang besar
- Virtual scrolling untuk daftar yang panjang
- Optimasi render untuk grid jadwal

### 3. Keamanan Data
- Validasi input di sisi klien
- Sanitasi data sebelum disimpan
- Backup otomatis ke localStorage

## Diagram Alur Data

```mermaid
graph TD
    A[localStorage] --> B[dataManager.js]
    B --> C[guruManager.js]
    B --> D[kelasManager.js]
    B --> E[jadwalManager.js]
    B --> F[jamManager.js]
    
    C --> G[UI Guru]
    D --> H[UI Kelas]
    E --> I[UI Jadwal]
    F --> J[UI Jam]
    
    G --> K[app.js]
    H --> K
    I --> K
    J --> K
    
    K --> L[index.html]
```

## Rencana Implementasi

1. **Fase 1**: Struktur dasar dan manajemen data
2. **Fase 2**: CRUD untuk Guru dan Kelas
3. **Fase 3**: Konfigurasi Jam Pelajaran
4. **Fase 4**: Pembuatan Jadwal
5. **Fase 5**: Validasi dan Fitur Tambahan
6. **Fase 6**: Testing dan Optimasi