# Rencana Implementasi UI Grid Jadwal

## Ringkasan

Berdasarkan analisis kebutuhan dan desain yang telah dibuat, berikut adalah rencana implementasi untuk tampilan grid jadwal pelajaran dengan tab kelas horizontal di bagian atas dan jam pelajaran vertikal di bagian kiri.

## Struktur File yang Akan Diubah/Dibuat

### 1. File yang Akan Diubah
- `index.html` - Menambahkan template untuk grid jadwal
- `css/style.css` - Menambahkan style untuk grid jadwal
- `js/jadwalManager.js` - Memodifikasi fungsi render jadwal
- `js/app.js` - Menambahkan routing untuk halaman grid jadwal

### 2. File yang Akan Dibuat
- `js/scheduleGrid.js` - Modul baru untuk mengelola grid jadwal

## Detail Implementasi

### 1. Modifikasi HTML (index.html)

Menambahkan template baru untuk grid jadwal:

```html
<script id="scheduleGridTemplate" type="text/html">
  <div class="schedule-page">
    <div class="schedule-header">
      <div class="schedule-filters">
        <div class="filter-group">
          <label for="filterHari">Hari:</label>
          <select id="filterHari">
            <option value="all">Semua Hari</option>
            <option value="senin">Senin</option>
            <option value="selasa">Selasa</option>
            <option value="rabu">Rabu</option>
            <option value="kamis">Kamis</option>
            <option value="jumat">Jumat</option>
          </select>
        </div>
        <div class="filter-actions">
          <button id="exportJadwalBtn" class="btn btn-secondary">
            <i class="material-icons">download</i> Export
          </button>
          <button id="createJadwalBtn" class="btn btn-primary">
            <i class="material-icons">add</i> Tambah Jadwal
          </button>
        </div>
      </div>
      <div class="class-tabs-container">
        <div class="class-tabs" id="classTabs">
          <!-- Tab kelas akan di-generate secara dinamis -->
        </div>
      </div>
    </div>
    
    <div class="schedule-grid-container">
      <div class="schedule-grid" id="scheduleGrid">
        <!-- Grid jadwal akan di-generate secara dinamis -->
      </div>
    </div>
  </div>
</script>
```

### 2. Modifikasi CSS (css/style.css)

Menambahkan style untuk grid jadwal:

```css
/* Schedule Grid Styles */
.schedule-page {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.schedule-header {
  background-color: #f8f9fa;
  padding: 15px;
  border-bottom: 1px solid #dee2e6;
}

.schedule-filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-actions {
  display: flex;
  gap: 10px;
}

.class-tabs-container {
  overflow-x: auto;
  white-space: nowrap;
  padding-bottom: 5px;
}

.class-tabs {
  display: flex;
  gap: 5px;
}

.class-tab {
  padding: 8px 16px;
  background-color: #e9ecef;
  border: 1px solid #dee2e6;
  border-radius: 4px 4px 0 0;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.class-tab:hover {
  background-color: #dee2e6;
}

.class-tab.active {
  background-color: #fff;
  border-bottom-color: #fff;
  font-weight: 500;
}

.schedule-grid-container {
  flex: 1;
  overflow: auto;
  padding: 15px;
}

.schedule-grid {
  display: grid;
  border-collapse: collapse;
  min-width: 100%;
}

.schedule-cell {
  border: 1px solid #dee2e6;
  padding: 8px;
  min-height: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.schedule-cell:hover {
  background-color: #f8f9fa;
  transform: scale(1.02);
}

.schedule-cell.header {
  background-color: #f8f9fa;
  font-weight: 500;
  cursor: default;
}

.schedule-cell.header:hover {
  background-color: #f8f9fa;
  transform: none;
}

.schedule-cell.time {
  background-color: #e9ecef;
  font-weight: 500;
  cursor: default;
}

.schedule-cell.time:hover {
  background-color: #e9ecef;
  transform: none;
}

.schedule-cell.istirahat {
  background-color: #f8f9fa;
  color: #6c757d;
  cursor: default;
}

.schedule-cell.istirahat:hover {
  background-color: #f8f9fa;
  transform: none;
}

.schedule-cell.empty {
  background-color: #fff;
  color: #6c757d;
  font-style: italic;
}

/* Subject colors */
.schedule-cell.matematika { background-color: #3498db; color: white; }
.schedule-cell.fisika { background-color: #e74c3c; color: white; }
.schedule-cell.biologi { background-color: #2ecc71; color: white; }
.schedule-cell.kimia { background-color: #f39c12; color: white; }
.schedule-cell.bahasa-indonesia { background-color: #9b59b6; color: white; }
.schedule-cell.bahasa-inggris { background-color: #1abc9c; color: white; }
.schedule-cell.olahraga { background-color: #34495e; color: white; }
.schedule-cell.seni-budaya { background-color: #e67e22; color: white; }
.schedule-cell.agama { background-color: #95a5a6; color: white; }

.schedule-cell .subject-name {
  font-weight: 500;
  margin-bottom: 4px;
}

.schedule-cell .teacher-name {
  font-size: 0.8em;
  opacity: 0.9;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .schedule-filters {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  
  .filter-group {
    justify-content: center;
  }
  
  .filter-actions {
    justify-content: center;
  }
  
  .schedule-cell {
    padding: 4px;
    min-height: 50px;
    font-size: 0.9em;
  }
  
  .schedule-cell .teacher-name {
    font-size: 0.7em;
  }
}
```

### 3. Modifikasi JavaScript (js/jadwalManager.js)

Memodifikasi fungsi render untuk mendukung grid:

```javascript
// Di dalam objek JadwalManager, tambahkan metode baru
renderGridView: function() {
  const pageContent = document.getElementById('pageContent');
  const template = document.getElementById('scheduleGridTemplate');
  
  if (template) {
    pageContent.innerHTML = template.innerHTML;
    ScheduleGrid.init();
  }
},

// Di dalam fungsi renderPage, tambahkan kondisi untuk grid view
renderPage: function() {
  // Kode yang sudah ada...
  
  // Tambahkan opsi untuk grid view
  const viewMode = Utils.getURLParameter('view') || 'default';
  
  if (viewMode === 'grid') {
    this.renderGridView();
  } else {
    // Kode render yang sudah ada
  }
}
```

### 4. File Baru (js/scheduleGrid.js)

Membuat modul baru untuk grid jadwal:

```javascript
// Schedule Grid Module
const ScheduleGrid = {
  currentClassId: null,
  currentDays: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
  currentJamConfig: null,
  subjectColors: {
    'Matematika': 'matematika',
    'Fisika': 'fisika',
    'Biologi': 'biologi',
    'Kimia': 'kimia',
    'Bahasa Indonesia': 'bahasa-indonesia',
    'Bahasa Inggris': 'bahasa-inggris',
    'Olahraga': 'olahraga',
    'Seni Budaya': 'seni-budaya',
    'Agama': 'agama'
  },
  
  // Initialize schedule grid
  init: function() {
    this.loadJamConfig();
    this.setupEventListeners();
    this.renderClassTabs();
    this.renderScheduleGrid();
  },
  
  // Load jam configuration
  loadJamConfig: function() {
    const jamConfigs = DataManager.getData(DataManager.STORAGE_KEYS.JAM);
    if (jamConfigs.length > 0) {
      this.currentJamConfig = jamConfigs[0];
    }
  },
  
  // Setup event listeners
  setupEventListeners: function() {
    // Class tab click
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('class-tab')) {
        this.selectClass(e.target.dataset.classId);
      }
    });
    
    // Schedule cell click
    document.addEventListener('click', (e) => {
      if (e.target.closest('.schedule-cell:not(.header):not(.time):not(.istirahat):not(.empty)')) {
        const cell = e.target.closest('.schedule-cell');
        const jamId = cell.dataset.jamId;
        const hari = cell.dataset.hari;
        const kelasId = this.currentClassId;
        
        if (jamId && hari && kelasId) {
          this.showScheduleForm(kelasId, hari, jamId);
        }
      }
    });
    
    // Filter change
    document.addEventListener('change', (e) => {
      if (e.target.id === 'filterHari') {
        this.filterByHari(e.target.value);
      }
    });
    
    // Export button
    document.addEventListener('click', (e) => {
      if (e.target.closest('#exportJadwalBtn')) {
        this.exportJadwal();
      }
    });
    
    // Create jadwal button
    document.addEventListener('click', (e) => {
      if (e.target.closest('#createJadwalBtn')) {
        this.showCreateForm();
      }
    });
  },
  
  // Render class tabs
  renderClassTabs: function() {
    const container = document.getElementById('classTabs');
    if (!container) return;
    
    const kelasList = DataManager.getData(DataManager.STORAGE_KEYS.KELAS);
    
    let html = '';
    kelasList.forEach(kelas => {
      const activeClass = kelas.id === this.currentClassId ? 'active' : '';
      html += `
        <div class="class-tab ${activeClass}" data-class-id="${kelas.id}">
          ${kelas.nama}
        </div>
      `;
    });
    
    container.innerHTML = html;
    
    // Select first class if none selected
    if (!this.currentClassId && kelasList.length > 0) {
      this.selectClass(kelasList[0].id);
    }
  },
  
  // Render schedule grid
  renderScheduleGrid: function() {
    const container = document.getElementById('scheduleGrid');
    if (!container || !this.currentClassId || !this.currentJamConfig) return;
    
    // Get jadwal data
    const jadwalList = DataManager.getData(DataManager.STORAGE_KEYS.JADWAL);
    const guruList = DataManager.getData(DataManager.STORAGE_KEYS.GURU);
    
    // Create a map for quick lookup
    const jadwalMap = {};
    jadwalList.forEach(jadwal => {
      if (jadwal.kelasId === this.currentClassId) {
        const key = `${jadwal.hari}-${jadwal.jamId}`;
        jadwalMap[key] = jadwal;
      }
    });
    
    const guruMap = {};
    guruList.forEach(guru => {
      guruMap[guru.id] = guru;
    });
    
    // Build grid HTML
    let html = '';
    
    // Header row
    html += '<div class="schedule-cell header"></div>';
    this.currentDays.forEach(hari => {
      html += `<div class="schedule-cell header">${hari}</div>`;
    });
    
    // Time and schedule rows
    this.currentJamConfig.jamPelajaran.forEach(jam => {
      // Time column
      html += `
        <div class="schedule-cell time">
          ${jam.waktuMulai} - ${jam.waktuSelesai}
        </div>
      `;
      
      // Schedule columns
      this.currentDays.forEach(hari => {
        const key = `${hari}-${jam.id}`;
        const jadwal = jadwalMap[key];
        
        if (jadwal && jadwal.guruId && jadwal.mapel) {
          const guru = guruMap[jadwal.guruId];
          const subjectClass = this.getSubjectClass(jadwal.mapel);
          
          html += `
            <div class="schedule-cell ${subjectClass}" 
                 data-jam-id="${jam.id}" 
                 data-hari="${hari}"
                 data-jadwal-id="${jadwal.id}">
              <div class="subject-name">${jadwal.mapel}</div>
              <div class="teacher-name">${guru ? guru.nama : ''}</div>
            </div>
          `;
        } else if (jam.isIstirahat) {
          html += `
            <div class="schedule-cell istirahat">
              Istirahat
            </div>
          `;
        } else {
          html += `
            <div class="schedule-cell empty" 
                 data-jam-id="${jam.id}" 
                 data-hari="${hari}">
              Kosong
            </div>
          `;
        }
      });
    });
    
    container.innerHTML = html;
    
    // Setup grid layout
    this.setupGridLayout();
  },
  
  // Setup grid layout with CSS Grid
  setupGridLayout: function() {
    const grid = document.getElementById('scheduleGrid');
    if (!grid) return;
    
    const numCols = this.currentDays.length + 1; // +1 for time column
    const numRows = this.currentJamConfig.jamPelajaran.length + 1; // +1 for header row
    
    grid.style.gridTemplateColumns = `auto repeat(${this.currentDays.length}, 1fr)`;
    grid.style.gridTemplateRows = `auto repeat(${this.currentJamConfig.jamPelajaran.length}, auto)`;
  },
  
  // Get subject class for coloring
  getSubjectClass: function(subject) {
    return this.subjectColors[subject] || '';
  },
  
  // Select class
  selectClass: function(classId) {
    this.currentClassId = classId;
    
    // Update tab UI
    document.querySelectorAll('.class-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`.class-tab[data-class-id="${classId}"]`);
    if (activeTab) {
      activeTab.classList.add('active');
    }
    
    // Re-render grid
    this.renderScheduleGrid();
  },
  
  // Filter by hari
  filterByHari: function(hari) {
    // Implementation for filtering by hari
    if (hari === 'all') {
      this.currentDays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
    } else {
      this.currentDays = [hari.charAt(0).toUpperCase() + hari.slice(1)];
    }
    
    this.renderScheduleGrid();
  },
  
  // Show schedule form
  showScheduleForm: function(kelasId, hari, jamId) {
    // Use existing JadwalManager function
    JadwalManager.showScheduleForm(kelasId, hari, jamId);
  },
  
  // Show create form
  showCreateForm: function() {
    // Use existing JadwalManager function
    JadwalManager.showCreateForm();
  },
  
  // Export jadwal
  exportJadwal: function() {
    // Use existing JadwalManager function
    JadwalManager.exportJadwal();
  }
};
```

### 5. Modifikasi JavaScript (js/app.js)

Menambahkan routing untuk grid view:

```javascript
// Di dalam fungsi setupRouting, tambahkan handler untuk grid view
setupRouting: function() {
  // Kode yang sudah ada...
  
  // Handle grid view
  if (hash === 'jadwal-grid') {
    this.navigateToPage('jadwal', { view: 'grid' });
  }
},

// Di dalam fungsi navigateToPage, tambahkan parameter view
navigateToPage: function(page, options = {}) {
  this.currentPage = page;
  
  // Update navigation
  this.updateNavigation(page);
  
  // Load page content
  switch(page) {
    // Kasus yang sudah ada...
    
    case 'jadwal':
      if (options.view === 'grid') {
        JadwalManager.renderGridView();
      } else {
        JadwalManager.renderPage();
      }
      break;
      
    // Kasus lainnya...
  }
  
  // Update URL hash
  if (options.view === 'grid') {
    window.location.hash = `${page}-grid`;
  } else {
    window.location.hash = page;
  }
},
```

## Langkah Implementasi

1. **Backup kode yang ada** - Simpan versi saat ini sebagai referensi
2. **Modifikasi HTML** - Tambahkan template grid jadwal
3. **Modifikasi CSS** - Tambahkan style untuk grid jadwal
4. **Buat file JavaScript baru** - Buat modul ScheduleGrid
5. **Modifikasi JadwalManager** - Tambahkan fungsi renderGridView
6. **Modifikasi App** - Tambahkan routing untuk grid view
7. **Test fungsionalitas** - Pastikan semua fitur berfungsi dengan baik
8. **Optimasi responsif** - Sesuaikan tampilan untuk mobile
9. **Dokumentasi** - Update dokumentasi penggunaan

## Integrasi dengan Fitur yang Ada

Grid jadwal akan terintegrasi dengan:
- **Data Manager** - Menggunakan fungsi getData dan saveData yang sudah ada
- **Jadwal Manager** - Menggunakan fungsi showScheduleForm dan exportJadwal
- **Kelas Manager** - Menggunakan data kelas untuk tab
- **Jam Manager** - Menggunakan konfigurasi jam untuk grid
- **Utils** - Menggunakan fungsi helper yang sudah ada

## Testing Plan

1. **Functional Testing**:
   - Render tab kelas
   - Pilih kelas aktif
   - Render grid jadwal
   - Klik cell untuk edit
   - Filter berdasarkan hari
   - Export jadwal

2. **UI Testing**:
   - Tampilan desktop
   - Tampilan tablet
   - Tampilan mobile
   - Hover effects
   - Transisi animasi

3. **Integration Testing**:
   - Simpan jadwal baru
   - Edit jadwal yang ada
   - Hapus jadwal
   - Sinkronisasi dengan tampilan lain

## Estimasi Waktu Implementasi

- Modifikasi HTML: 1 jam
- Modifikasi CSS: 2 jam
- Pembuatan modul JavaScript: 4 jam
- Modifikasi JadwalManager: 1 jam
- Modifikasi App: 0.5 jam
- Testing dan debugging: 2 jam
- Dokumentasi: 0.5 jam

Total: 11 jam

## Risiko dan Mitigasi

1. **Risiko**: Konflik dengan kode yang sudah ada
   **Mitigasi**: Backup kode sebelum modifikasi, implementasi bertahap

2. **Risiko**: Performa rendering grid untuk data besar
   **Mitigasi**: Implementasi virtual scrolling jika diperlukan

3. **Risiko**: Kompatibilitas browser
   **Mitigasi**: Test di berbagai browser, gunakan polyfill jika diperlukan

4. **Risiko**: Tampilan responsif tidak optimal
   **Mitigasi**: Iterasi desain responsif, test di berbagai ukuran layar