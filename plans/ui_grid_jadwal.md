# Desain UI Grid Jadwal Pelajaran

## Konsep Utama

Membuat tampilan grid jadwal pelajaran dengan:
- Tab kelas horizontal di bagian atas
- Jam pelajaran vertikal di bagian kiri
- Setiap cell menampilkan mata pelajaran dan nama guru
- Warna berbeda untuk setiap mata pelajaran
- Interaksi klik untuk edit/hapus jadwal

## Struktur Data

Berdasarkan analisis kode yang ada:
1. **Data Guru**: Tersimpan di localStorage dengan key `jadwal_guru`
2. **Data Kelas**: Tersimpan di localStorage dengan key `jadwal_kelas`
3. **Data Jam**: Tersimpan di localStorage dengan key `jadwal_jam`
4. **Data Jadwal**: Tersimpan di localStorage dengan key `jadwal_jadwal`

## Desain Layout

### 1. Header Area
```
+------------------------------------------------------+
| Filter: [Semua Kelas ▼] [Semua Hari ▼] [Export] [+]  |
+------------------------------------------------------+
```

### 2. Tab Kelas (Horizontal)
```
+------------------------------------------------------+
| [X IPA 1] [X IPA 2] [XI IPA 1] [XII IPA 1] [Lainnya] |
+------------------------------------------------------+
```

### 3. Grid Jadwal
```
+------------------------------------------------------+
|        | Senin      | Selasa    | Rabu      | Kamis   |
+--------+------------+-----------+-----------+---------+
| 07:00  | Matematika | Fisika    | Biologi   | Kimia   |
|        | Budi S.    | Ahmad F.  | Diana R.  | Eko T.  |
+--------+------------+-----------+-----------+---------+
| 07:45  | B. Indonesia| Matematika| Fisika    | B. Inggris|
|        | Siti A.    | Budi S.   | Ahmad F.  | Rina W. |
+--------+------------+-----------+-----------+---------+
| 08:30  | [Kosong]   | Kimia     | Matematika| [Kosong]|
|        |            | Eko T.    | Budi S.   |         |
+--------+------------+-----------+-----------+---------+
| 09:15  | Istirahat  | Istirahat | Istirahat | Istirahat|
+--------+------------+-----------+-----------+---------+
```

## Komponen UI

### 1. Tab Kelas
- Tombol/tab untuk setiap kelas
- Tab aktif memiliki style berbeda
- Scroll horizontal jika kelas terlalu banyak
- Indikator visual untuk kelas yang memiliki jadwal

### 2. Header Hari
- Kolom untuk setiap hari (Senin-Jumat)
- Fixed header saat scroll vertikal
- Style konsisten dengan tab kelas

### 3. Kolom Waktu
- Menampilkan jam pelajaran di sisi kiri
- Fixed column saat scroll horizontal
- Format waktu: HH:MM
- Style berbeda untuk jam istirahat

### 4. Cell Jadwal
- Menampilkan nama mata pelajaran
- Menampilkan nama guru di bawahnya
- Warna background berdasarkan mata pelajaran
- Hover effect untuk interaktivitas
- Klik untuk edit/hapus

## Pewarnaan

Setiap mata pelajaran memiliki warna unik:
- Matematika: #3498db (biru)
- Fisika: #e74c3c (merah)
- Biologi: #2ecc71 (hijau)
- Kimia: #f39c12 (orange)
- Bahasa Indonesia: #9b59b6 (ungu)
- Bahasa Inggris: #1abc9c (teal)
- Olahraga: #34495e (abu-abu gelap)
- Seni Budaya: #e67e22 (orange gelap)
- Agama: #95a5a6 (abu-abu muda)
- Kosong: #ecf0f1 (abu-abu sangat muda)

## Interaksi

### 1. Klik Cell
- Buka form edit jadwal
- Pre-fill dengan data yang ada
- Opsi untuk menghapus jadwal

### 2. Klik Tab Kelas
- Tampilkan jadwal kelas tersebut
- Update grid dengan data baru
- Simpan state kelas aktif

### 3. Hover Cell
- Tampilkan tooltip dengan informasi lengkap
- Highlight cell dengan border
- Tampilkan kursor pointer

### 4. Scroll
- Horizontal scroll untuk hari yang lebih banyak
- Vertical scroll untuk jam pelajaran yang lebih banyak
- Fixed header dan first column

## Responsive Design

### Desktop (>1024px)
- Full grid layout
- Tab kelas horizontal
- Semua kolom terlihat

### Tablet (768px-1024px)
- Grid dengan scroll horizontal
- Tab kelas dengan scroll
- Sedikit reduksi ukuran font

### Mobile (<768px)
- Tab kelas vertikal di atas
- Grid dengan scroll horizontal dan vertikal
- Ukuran font lebih kecil
- Cell lebih kompak

## Implementasi Teknis

### 1. Struktur HTML
```html
<div class="schedule-container">
  <div class="schedule-header">
    <div class="schedule-filters">
      <!-- Filter controls -->
    </div>
    <div class="class-tabs">
      <!-- Tab kelas -->
    </div>
  </div>
  <div class="schedule-grid-container">
    <div class="schedule-grid">
      <!-- Grid jadwal -->
    </div>
  </div>
</div>
```

### 2. Struktur CSS
```css
.schedule-grid {
  display: grid;
  grid-template-columns: auto repeat(var(--num-days), 1fr);
  grid-template-rows: auto repeat(var(--num-jams), auto);
}

.schedule-cell {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 8px;
  border: 1px solid #ddd;
  min-height: 60px;
}

.schedule-cell.matematika {
  background-color: #3498db;
  color: white;
}
```

### 3. Struktur JavaScript
```javascript
const ScheduleGrid = {
  currentClassId: null,
  currentDays: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
  currentJamConfig: null,
  
  init: function() {
    this.setupEventListeners();
    this.render();
  },
  
  render: function() {
    this.renderClassTabs();
    this.renderScheduleGrid();
  },
  
  renderClassTabs: function() {
    // Render tab kelas
  },
  
  renderScheduleGrid: function() {
    // Render grid jadwal
  },
  
  setupEventListeners: function() {
    // Setup event listeners
  }
};
```

## Alur Kerja

1. **Load Data**: Ambil data kelas, jam, dan jadwal dari localStorage
2. **Render Tab**: Tampilkan tab untuk setiap kelas
3. **Render Grid**: Tampilkan grid jadwal untuk kelas aktif
4. **Handle Interaction**: Tangani interaksi pengguna
5. **Update Data**: Simpan perubahan ke localStorage

## Integrasi dengan Kode yang Ada

Menggunakan fungsi yang sudah ada:
- `KelasManager.getAllKelas()` untuk mendapatkan data kelas
- `JamManager.getActiveJamConfig()` untuk mendapatkan konfigurasi jam
- `JadwalManager.getJadwalByKelasHariJam()` untuk mendapatkan jadwal
- `DataManager.saveData()` untuk menyimpan perubahan

## Pengembangan Selanjutnya

1. Filter berdasarkan guru
2. Export jadwal ke PDF/Excel
3. Mode view untuk guru (melihat jadwal mengajar)
4. Konflik detection
5. Auto-scheduling
6. Print layout yang dioptimalkan