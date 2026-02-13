# Wireframe UI Aplikasi Jadwal Pelajaran

## Layout Utama

### 1. Header
- Logo aplikasi
- Nama aplikasi: "Jadwal Pelajaran Maker"
- Navigasi utama (Dashboard, Guru, Kelas, Jam, Jadwal)

### 2. Sidebar (Desktop) / Bottom Navigation (Mobile)
- Menu navigasi yang sama dengan header
- Indikator halaman aktif

### 3. Main Content Area
- Konten dinamis berdasarkan menu yang dipilih
- Breadcrumb untuk navigasi (jika diperlukan)

## Halaman Dashboard

```
+--------------------------------------+
| Header                                |
+--------------------------------------+
|                                      |
| +----------------------------------+ |
| | Statistik                        | |
| | +----------+ +----------+ +-----+| |
| | | Guru     | | Kelas    | | Jadwal|| |
| | | 15       | | 8        | | 120  || |
| | +----------+ +----------+ +-----+| |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| | Akses Cepat                      | |
| | [+] Tambah Guru                  | |
| | [+] Tambah Kelas                 | |
| | [+] Buat Jadwal Baru             | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| | Notifikasi Konflik               | |
| | (Jika ada)                       | |
| +----------------------------------+ |
|                                      |
+--------------------------------------+
```

## Halaman Manajemen Guru

```
+--------------------------------------+
| Header                                |
+--------------------------------------+
|                                      |
| +----------------------------------+ |
| | Pencarian Guru: [____________] [CARI] | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| | [+] Tambah Guru Baru             | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| | ID | Nama          | Mata Pelajaran | Aksi | |
| |----|---------------|----------------|------| |
| | 1  | Budi Santoso  | Matematika     | [E][D]| |
| | 2  | Siti Aminah   | Bahasa Indonesia| [E][D]| |
| | ...| ...           | ...            | ...  | |
| +----------------------------------+ |
|                                      |
| [Halaman: 1 2 3 ...]                |
|                                      |
+--------------------------------------+
```

## Form Tambah/Edit Guru

```
+--------------------------------------+
| Header                                |
+--------------------------------------+
|                                      |
| +----------------------------------+ |
| | Form Data Guru                   | |
| |                                  | |
| | Nama Lengkap:                    | |
| | [_________________________]      | |
| |                                  | |
| | NIP:                             | |
| | [_________________________]      | |
| |                                  | |
| | Mata Pelajaran:                  | |
| | [_________________________] [+]  | |
| | - Matematika [X]                 | |
| | - Fisika [X]                     | |
| |                                  | |
| | Kontak:                          | |
| | [_________________________]      | |
| |                                  | |
| |            [SIMPAN] [BATAL]      | |
| +----------------------------------+ |
|                                      |
+--------------------------------------+
```

## Halaman Manajemen Kelas

```
+--------------------------------------+
| Header                                |
+--------------------------------------+
|                                      |
| +----------------------------------+ |
| | Pencarian Kelas: [____________] [CARI] | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| | [+] Tambah Kelas Baru            | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| | ID | Nama    | Tingkat | Wali Kelas | Aksi | |
| |----|---------|---------|------------|------| |
| | 1  | X IPA 1 | X       | Budi S.    | [E][D]| |
| | 2  | VII B   | VII     | Siti A.    | [E][D]| |
| | ...| ...     | ...     | ...        | ...  | |
| +----------------------------------+ |
|                                      |
| [Halaman: 1 2 3 ...]                |
|                                      |
+--------------------------------------+
```

## Halaman Konfigurasi Jam Pelajaran

```
+--------------------------------------+
| Header                                |
+--------------------------------------+
|                                      |
| +----------------------------------+ |
| | Konfigurasi Jam Pelajaran        | |
| |                                  | |
| | Nama Konfigurasi:                | |
| | [_________________________]      | |
| |                                  | |
| | Hari Aktif:                      | |
| | [☑] Senin [☑] Selasa [☑] Rabu   | |
| | [☑] Kamis [☑] Jumat [ ] Sabtu   | |
| |                                  | |
| | Jam Pelajaran:                   | |
| | +------------------------------+ | |
| | | No | Nama   | Mulai | Selesai| | |
| | |----|--------|-------|--------| | |
| | | 1  | Jam 1  | 07:00 | 07:45  | | |
| | | 2  | Jam 2  | 07:45 | 08:30  | | |
| | | 3  | Jam 3  | 08:30 | 09:15  | | |
| | | 4  | Istirahat |09:15 | 09:30  | | |
| | | ...| ...    | ...   | ...    | | |
| | +------------------------------+ | |
| |                                  | |
| | [+] Tambah Jam                   | |
| |                                  | |
| |            [SIMPAN] [BATAL]      | |
| +----------------------------------+ |
|                                      |
+--------------------------------------+
```

## Halaman Pembuatan Jadwal

```
+--------------------------------------+
| Header                                |
+--------------------------------------+
|                                      |
| +----------------------------------+ |
| | Pilih Kelas: [X IPA 1 ▼]         | |
| | Pilih Hari: [Senin ▼]            | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| |          JADWAL KELAS X IPA 1    | |
| |                                  | |
| | Jam   | Senin       | Selasa      | |
| |----------------------------------| |
| | 07:00 | Matematika  | Fisika      | |
| |       | (Budi S.)   | (Ahmad F.)  | |
| |----------------------------------| |
| | 07:45 | Bahasa Indo | Matematika  | |
| |       | (Siti A.)   | (Budi S.)   | |
| |----------------------------------| |
| | 08:30 | [Kosong]    | Biologi     | |
| |       |             | (Diana R.)  | |
| |----------------------------------| |
| | 09:15 | Istirahat   | Istirahat   | |
| |----------------------------------| |
| | ...   | ...         | ...         | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| | Daftar Guru:                     | |
| | [Budi Santoso - Matematika]      | |
| | [Siti Aminah - Bahasa Indonesia] | |
| | [Ahmad Fauzi - Fisika]           | |
| | [Diana Rizki - Biologi]          | |
| | ...                              | |
| +----------------------------------+ |
|                                      |
|            [SIMPAN] [BATAL]         |
|                                      |
+--------------------------------------+
```

## Halaman Lihat Jadwal

```
+--------------------------------------+
| Header                                |
+--------------------------------------+
|                                      |
| +----------------------------------+ |
| | Filter:                          | |
| | Kelas: [Semua ▼]                 | |
| | Guru: [Semua ▼]                  | |
| | Hari: [Semua ▼]                  | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| |          JADWAL KELAS X IPA 1    | |
| |                                  | |
| | Jam   | Senin       | Selasa      | |
| |----------------------------------| |
| | 07:00 | Matematika  | Fisika      | |
| |       | (Budi S.)   | (Ahmad F.)  | |
| |----------------------------------| |
| | 07:45 | Bahasa Indo | Matematika  | |
| |       | (Siti A.)   | (Budi S.)   | |
| |----------------------------------| |
| | 08:30 | Biologi     | Biologi     | |
| |       | (Diana R.)  | (Diana R.)  | |
| |----------------------------------| |
| | 09:15 | Istirahat   | Istirahat   | |
| |----------------------------------| |
| | ...   | ...         | ...         | |
| +----------------------------------+ |
|                                      |
| +----------------------------------+ |
| | [Export PDF] [Export Excel]      | |
| +----------------------------------+ |
|                                      |
+--------------------------------------+
```

## Mobile View (Responsive)

### Dashboard Mobile
```
+--------------------------------------+
| Header                                |
+--------------------------------------+
|                                      |
| +----------+ +----------+ +----------+ |
| | Guru     | | Kelas    | | Jadwal   | |
| |   15     | |    8     | |   120    | |
| +----------+ +----------+ +----------+ |
|                                      |
| +----------------------------------+ |
| | Akses Cepat                      | |
| | [+] Tambah Guru                  | |
| | [+] Tambah Kelas                 | |
| | [+] Buat Jadwal Baru             | |
| +----------------------------------+ |
|                                      |
+--------------------------------------+
| Bottom Navigation                    |
| [Dashboard] [Guru] [Kelas] [Lainnya] |
+--------------------------------------+
```

### Tabel Jadwal Mobile (Scroll Horizontal)
```
+--------------------------------------+
| Header                                |
+--------------------------------------+
| Pilih Kelas: [X IPA 1 ▼]             |
|                                      |
| <<<< Swipe untuk melihat hari lain >>>> |
|                                      |
| +----------------------------------+ |
| | Senin - X IPA 1                  | |
| |----------------------------------| |
| | 07:00 | Matematika               | |
| |       | (Budi S.)                | |
| |----------------------------------| |
| | 07:45 | Bahasa Indo              | |
| |       | (Siti A.)                | |
| |----------------------------------| |
| | 08:30 | Biologi                  | |
| |       | (Diana R.)               | |
| |----------------------------------| |
| | 09:15 | Istirahat                | |
| +----------------------------------+ |
|                                      |
| [Edit] [Export]                      |
|                                      |
+--------------------------------------+
```

## Komponen UI Reusable

### 1. Modal Dialog
- Untuk form tambah/edit
- Untuk konfirmasi hapus
- Untuk notifikasi

### 2. Card Component
- Untuk menampilkan statistik
- Untuk menampilkan informasi singkat

### 3. Table Component
- Dengan sorting
- Dengan pagination
- Dengan filter

### 4. Form Component
- Validasi input
- Error handling
- Auto-save draft

### 5. Grid Component
- Grid jadwal yang interaktif
- Drag & drop functionality
- Hover states

## Desain Visual

### Warna
- Primary: #2196F3 (Blue)
- Secondary: #FFC107 (Amber)
- Success: #4CAF50 (Green)
- Danger: #F44336 (Red)
- Warning: #FF9800 (Orange)
- Info: #00BCD4 (Cyan)

### Typography
- Font: 'Roboto', sans-serif
- Heading: 24px, bold
- Subheading: 18px, medium
- Body: 14px, regular
- Caption: 12px, regular

### Spacing
- Padding: 8px, 16px, 24px
- Margin: 8px, 16px, 24px
- Border radius: 4px, 8px

### Icon
- Menggunakan Material Icons atau Font Awesome
- Konsisten ukuran: 16px, 24px, 32px