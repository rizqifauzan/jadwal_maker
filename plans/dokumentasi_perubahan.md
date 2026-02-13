# Dokumentasi Perubahan - Menu Jadwal Grid

## Ringkasan

Dokumentasi ini menjelaskan perubahan yang telah dilakukan untuk mengimplementasikan menu jadwal dengan tampilan grid, form guru-mapel, dan fitur terkait sesuai permintaan pengguna.

## Perubahan yang Dilakukan

### 1. File HTML (index.html)

#### Penambahan Template
- **Schedule Grid Template** (`scheduleGridTemplate`): Template untuk tampilan grid jadwal dengan tab kelas horizontal dan jam pelajaran vertikal
- **Guru-Mapel Template** (`guruMapelTemplate`): Template untuk halaman manajemen guru dan mata pelajaran
- **Guru-Mapel Form Template** (`guruMapelFormTemplate`): Template form untuk menambah/edit guru-mapel
- **Guru Selection Template** (`guruSelectionTemplate`): Template modal pemilihan guru
- **Mapel Selection Template** (`mapelSelectionTemplate`): Template modal pemilihan mata pelajaran

#### Perubahan Navigasi
- Menambahkan menu "Guru-Mapel" di navigasi desktop
- Menambahkan menu "Jadwal Grid" di navigasi desktop
- Mengganti menu "Lainnya" dengan "Jadwal" di navigasi mobile

#### Penambahan Script
- Menambahkan referensi ke `js/jadwalManager.js`
- Menambahkan referensi ke `js/scheduleGrid.js`
- Menambahkan referensi ke `js/guruMapelManager.js`

### 2. File CSS (css/style.css)

#### Penambahan Style Schedule Grid
- `.schedule-page`: Layout utama halaman grid
- `.schedule-header`: Header dengan filter dan tab
- `.schedule-filters`: Kontrol filter hari
- `.class-tabs`: Tab kelas horizontal
- `.schedule-grid-container`: Container untuk grid
- `.schedule-grid`: Grid jadwal dengan CSS Grid
- `.schedule-cell`: Cell jadwal dengan hover effect
- Pewarnaan berbeda untuk setiap mata pelajaran

#### Penambahan Style Guru-Mapel
- `.guru-mapel-page`: Layout halaman guru-mapel
- `.page-header`: Header dengan tombol tambah
- `.table-responsive`: Tabel responsif
- `.subject-badge`: Badge untuk mata pelajaran dengan warna

#### Penambahan Style Form
- `.input-with-suggestion`: Input dengan saran
- `.suggestions-box`: Box saran
- `.color-picker`: Pemilih warna
- `.preset-colors`: Warna preset untuk mata pelajaran

#### Penambahan Style Modal
- `.modal-overlay`: Overlay modal
- `.modal-content`: Konten modal
- `.modal-header`, `.modal-body`, `.modal-footer`: Bagian modal
- `.selection-item`: Item dalam modal pemilihan

#### Penambahan Style Responsif
- Media queries untuk tampilan mobile
- Penyesuaian layout untuk layar kecil

### 3. File JavaScript

#### js/scheduleGrid.js (File Baru)
Modul baru untuk mengelola tampilan grid jadwal:
- `init()`: Inisialisasi grid
- `loadJamConfig()`: Memuat konfigurasi jam
- `setupEventListeners()`: Setup event listener
- `renderClassTabs()`: Render tab kelas
- `renderScheduleGrid()`: Render grid jadwal
- `setupGridLayout()`: Setup CSS Grid
- `selectClass()`: Pilih kelas aktif
- `filterByHari()`: Filter berdasarkan hari
- `getSubjectColor()`: Dapatkan warna mata pelajaran dari GuruMapelManager

#### js/guruMapelManager.js (File Baru)
Modul baru untuk mengelola guru dan mata pelajaran:
- `init()`: Inisialisasi guru-mapel manager
- `loadData()`: Memuat data dari storage
- `extractMapelList()`: Ekstrak daftar mata pelajaran unik
- `render()`: Render halaman guru-mapel
- `renderTable()`: Render tabel guru-mapel
- `showForm()`: Tampilkan form tambah/edit
- `saveForm()`: Simpan form
- `deleteGuruMapel()`: Hapus data
- `showGuruSelection()`: Tampilkan modal pemilihan guru
- `showMapelSelection()`: Tampilkan modal pemilihan mapel
- `showGuruSuggestions()`: Tampilkan saran guru
- `showMapelSuggestions()`: Tampilkan saran mapel

#### js/jadwalManager.js (Modifikasi)
Menambahkan fungsi baru:
- `renderGridView()`: Render tampilan grid

#### js/app.js (Modifikasi)
Penambahan inisialisasi dan routing:
- Inisialisasi `JadwalManager.init()`
- Penambahan case untuk `jadwal` di `renderPage()`
- Penambahan case untuk `jadwal-grid` di `renderPage()`
- Penambahan case untuk `guru-mapel` di `renderPage()`

## Fitur yang Diimplementasikan

### 1. Grid Jadwal
- Tab kelas horizontal di bagian atas
- Jam pelajaran vertikal di bagian kiri
- Cell menampilkan mata pelajaran dan nama guru
- Warna berbeda untuk setiap mata pelajaran
- Hover effect pada cell
- Klik cell untuk edit jadwal
- Filter berdasarkan hari
- Export jadwal

### 2. Form Guru-Mapel
- Input nama guru (free text atau pilih dari daftar)
- Input mata pelajaran (free text atau pilih dari daftar)
- Input jumlah jam per minggu
- Pemilihan warna untuk mata pelajaran
- Tabel daftar guru-mapel yang sudah ada
- Edit dan hapus data

### 3. Modal Pemilihan
- Modal pemilihan guru dengan search
- Modal pemilihan mata pelajaran
- Tambah mata pelajaran baru
- Suggestions saat mengetik

### 4. Responsive Design
- Tampilan desktop dengan layout penuh
- Tampilan tablet dengan scroll horizontal
- Tampilan mobile dengan layout kompak

## Struktur Data

### Guru-Mapel
```javascript
{
  id: "unique_id",
  guruNama: "Nama Guru",
  mapel: "Mata Pelajaran",
  jamPerMinggu: 6,
  warna: "#3498db",
  createdAt: "2023-01-01T00:00:00.000Z",
  updatedAt: "2023-01-01T00:00:00.000Z"
}
```

## Cara Penggunaan

### 1. Mengakses Grid Jadwal
1. Klik menu "Jadwal Grid" di navigasi atas
2. Pilih tab kelas yang ingin dilihat
3. Gunakan filter hari untuk memfilter tampilan
4. Klik cell jadwal untuk edit

### 2. Mengelola Guru-Mapel
1. Klik menu "Guru-Mapel" di navigasi atas
2. Klik "Tambah Guru-Mapel" untuk menambah data
3. Isi form dengan nama guru, mata pelajaran, dan jam per minggu
4. Pilih warna untuk mata pelajaran
5. Klik "Simpan" untuk menyimpan

### 3. Edit Jadwal
1. Buka grid jadwal
2. Klik cell yang ingin diedit
3. Form edit akan muncul dengan data yang ada
4. Edit data dan simpan

## Integrasi dengan Sistem yang Ada

### DataManager
- Menggunakan fungsi `getData()` dan `saveData()` untuk storage
- Menambahkan storage key baru: `guru_mapel`

### Utils
- Menggunakan `generateId()` untuk generate ID unik
- Menggunakan `showNotification()` untuk notifikasi

### Module Lain
- `KelasManager`: Untuk data kelas
- `JamManager`: Untuk konfigurasi jam
- `JadwalManager`: Untuk data jadwal

## Testing

### Functional Testing
- Render grid jadwal
- Pilih kelas aktif
- Filter berdasarkan hari
- Tambah/edit/hapus guru-mapel
- Edit jadwal dari grid
- Export jadwal

### UI Testing
- Tampilan desktop
- Tampilan tablet
- Tampilan mobile
- Hover effects
- Modal interactions

### Integration Testing
- Sinkronisasi data antar modul
- Persistensi data
- Error handling

## Troubleshooting

### Common Issues
1. **Grid tidak muncul**: Pastikan data kelas dan jam sudah ada
2. **Warna tidak berubah**: Pastikan data guru-mapel sudah disimpan
3. **Modal tidak muncul**: Check console untuk error JavaScript

### Debug Steps
1. Buka developer console
2. Periksa error message
3. Verifikasi data di localStorage
4. Test fungsi individual

## Pengembangan Selanjutnya

### Fitur yang Bisa Ditambahkan
1. Auto-scheduling berdasarkan jam per minggu
2. Conflict detection untuk guru dan ruangan
3. Print layout yang dioptimalkan
4. Import jadwal dari file
5. Statistik penggunaan guru dan ruangan

### Improvements
1. Virtual scrolling untuk data besar
2. Drag and drop untuk jadwal
3. Real-time collaboration
4. Offline support dengan service worker

## Konklusi

Implementasi menu jadwal grid telah selesai dengan fitur-fitur yang diminta:
- Tampilan grid dengan tab kelas horizontal dan jam vertikal
- Form guru-mapel dengan free text dan jumlah jam per minggu
- Pewarnaan berbeda untuk setiap mata pelajaran
- Interaksi klik untuk edit jadwal
- Responsive design untuk mobile

Semua fitur telah terintegrasi dengan baik dengan sistem yang sudah ada dan siap untuk digunakan.