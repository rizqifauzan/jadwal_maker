# Desain Form Guru dan Mata Pelajaran

## Kebutuhan

Berdasarkan permintaan tambahan, halaman jadwal perlu memiliki kemampuan untuk:
1. Memilih guru dan mata pelajaran (dengan free text)
2. Mengatur jumlah jam pelajaran per minggu untuk setiap kombinasi guru-mapel

## Konsep Desain

### 1. Form Guru dan Mata Pelajaran

Membuat form yang memungkinkan:
- Input nama guru (free text atau pilih dari daftar yang sudah ada)
- Input mata pelajaran (free text atau pilih dari daftar yang sudah ada)
- Penentuan jumlah jam pelajaran per minggu
- Simpan kombinasi guru-mapel untuk digunakan dalam penjadwalan

### 2. Layout Form

```
+------------------------------------------------------+
| Form Guru dan Mata Pelajaran                         |
|                                                      |
| Nama Guru:                                           |
| [___________________] [Pilih dari Daftar]            |
|                                                      |
| Mata Pelajaran:                                      |
| [___________________] [Pilih dari Daftar]            |
|                                                      |
| Jumlah Jam per Minggu:                               |
| [___] jam                                           |
|                                                      |
| [Simpan] [Batal]                                     |
+------------------------------------------------------+
```

### 3. Daftar Guru-Mapel yang Sudah Ada

```
+------------------------------------------------------+
| Daftar Guru dan Mata Pelajaran                       |
|                                                      |
| +--------------------------------------------------+ |
| | Guru          | Mata Pelajaran    | Jam/Minggu | Aksi | |
| |---------------|-------------------|------------|------| |
| | Budi Santoso  | Matematika        | 6          | [E][D]| |
| | Siti Aminah   | Bahasa Indonesia  | 4          | [E][D]| |
| | Ahmad Fauzi   | Fisika            | 4          | [E][D]| |
| | Diana Rizki   | Biologi           | 3          | [E][D]| |
| | ...           | ...               | ...        | ...  | |
| +--------------------------------------------------+ |
|                                                      |
| [+] Tambah Guru-Mapel Baru                          |
+------------------------------------------------------+
```

## Struktur Data

### 1. Model Data Guru-Mapel

```javascript
{
  id: "unique_id",
  guruId: "guru_id", // Reference to guru data
  mapel: "Mata Pelajaran",
  jamPerMinggu: 6,
  warna: "#3498db", // Subject color
  createdAt: "2023-01-01T00:00:00.000Z",
  updatedAt: "2023-01-01T00:00:00.000Z"
}
```

### 2. Update Model Data Guru

```javascript
{
  id: "unique_id",
  nama: "Nama Guru",
  nip: "1234567890",
  kontak: "email@example.com",
  mataPelajaran: ["Matematika", "Fisika"], // Array of subjects
  jamMengajar: {
    "Matematika": 6,
    "Fisika": 4
  },
  createdAt: "2023-01-01T00:00:00.000Z",
  updatedAt: "2023-01-01T00:00:00.000Z"
}
```

## Implementasi UI

### 1. HTML Template

```html
<script id="guruMapelTemplate" type="text/html">
  <div class="guru-mapel-page">
    <div class="page-header">
      <h2>Manajemen Guru dan Mata Pelajaran</h2>
      <button id="addGuruMapelBtn" class="btn btn-primary">
        <i class="material-icons">add</i> Tambah Guru-Mapel
      </button>
    </div>
    
    <div class="guru-mapel-list">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Guru</th>
              <th>Mata Pelajaran</th>
              <th>Jam/Minggu</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody id="guruMapelTableBody">
            <!-- Data akan di-generate secara dinamis -->
          </tbody>
        </table>
      </div>
    </div>
  </div>
</script>

<!-- Form Modal -->
<script id="guruMapelFormTemplate" type="text/html">
  <div class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <h3 id="formTitle">Tambah Guru-Mapel</h3>
        <button id="closeFormBtn" class="btn-icon">
          <i class="material-icons">close</i>
        </button>
      </div>
      
      <div class="modal-body">
        <form id="guruMapelForm">
          <div class="form-group">
            <label for="guruInput">Nama Guru:</label>
            <div class="input-with-suggestion">
              <input type="text" id="guruInput" class="form-control" placeholder="Masukkan nama guru">
              <button type="button" id="selectGuruBtn" class="btn btn-secondary">
                <i class="material-icons">person_search</i> Pilih
              </button>
            </div>
            <div id="guruSuggestions" class="suggestions-box hidden">
              <!-- Suggestions will be populated here -->
            </div>
          </div>
          
          <div class="form-group">
            <label for="mapelInput">Mata Pelajaran:</label>
            <div class="input-with-suggestion">
              <input type="text" id="mapelInput" class="form-control" placeholder="Masukkan mata pelajaran">
              <button type="button" id="selectMapelBtn" class="btn btn-secondary">
                <i class="material-icons">book</i> Pilih
              </button>
            </div>
            <div id="mapelSuggestions" class="suggestions-box hidden">
              <!-- Suggestions will be populated here -->
            </div>
          </div>
          
          <div class="form-group">
            <label for="jamPerMingguInput">Jumlah Jam per Minggu:</label>
            <input type="number" id="jamPerMingguInput" class="form-control" min="1" max="40" placeholder="Masukkan jumlah jam">
          </div>
          
          <div class="form-group">
            <label for="warnaInput">Warna Mata Pelajaran:</label>
            <div class="color-picker">
              <input type="color" id="warnaInput" class="form-control-color">
              <div class="preset-colors">
                <button type="button" class="color-preset" data-color="#3498db" style="background-color: #3498db"></button>
                <button type="button" class="color-preset" data-color="#e74c3c" style="background-color: #e74c3c"></button>
                <button type="button" class="color-preset" data-color="#2ecc71" style="background-color: #2ecc71"></button>
                <button type="button" class="color-preset" data-color="#f39c12" style="background-color: #f39c12"></button>
                <button type="button" class="color-preset" data-color="#9b59b6" style="background-color: #9b59b6"></button>
                <button type="button" class="color-preset" data-color="#1abc9c" style="background-color: #1abc9c"></button>
              </div>
            </div>
          </div>
        </form>
      </div>
      
      <div class="modal-footer">
        <button id="cancelFormBtn" class="btn btn-secondary">Batal</button>
        <button id="saveFormBtn" class="btn btn-primary">Simpan</button>
      </div>
    </div>
  </div>
</script>

<!-- Guru Selection Modal -->
<script id="guruSelectionTemplate" type="text/html">
  <div class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Pilih Guru</h3>
        <button id="closeGuruSelectionBtn" class="btn-icon">
          <i class="material-icons">close</i>
        </button>
      </div>
      
      <div class="modal-body">
        <div class="search-box">
          <input type="text" id="guruSearchInput" class="form-control" placeholder="Cari guru...">
        </div>
        
        <div class="guru-list" id="guruList">
          <!-- Guru list will be populated here -->
        </div>
      </div>
      
      <div class="modal-footer">
        <button id="cancelGuruSelectionBtn" class="btn btn-secondary">Batal</button>
      </div>
    </div>
  </div>
</script>

<!-- Mapel Selection Modal -->
<script id="mapelSelectionTemplate" type="text/html">
  <div class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Pilih Mata Pelajaran</h3>
        <button id="closeMapelSelectionBtn" class="btn-icon">
          <i class="material-icons">close</i>
        </button>
      </div>
      
      <div class="modal-body">
        <div class="mapel-list" id="mapelList">
          <!-- Mapel list will be populated here -->
        </div>
        
        <div class="custom-mapel">
          <h4>Tambah Mata Pelajaran Baru:</h4>
          <input type="text" id="customMapelInput" class="form-control" placeholder="Masukkan nama mata pelajaran baru...">
          <button id="addCustomMapelBtn" class="btn btn-secondary">
            <i class="material-icons">add</i> Tambah
          </button>
        </div>
      </div>
      
      <div class="modal-footer">
        <button id="cancelMapelSelectionBtn" class="btn btn-secondary">Batal</button>
      </div>
    </div>
  </div>
</script>
```

### 2. CSS Style

```css
/* Guru-Mapel Page Styles */
.guru-mapel-page {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.table-responsive {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #dee2e6;
}

.table th {
  background-color: #f8f9fa;
  font-weight: 500;
}

/* Form Styles */
.input-with-suggestion {
  display: flex;
  gap: 10px;
}

.input-with-suggestion .form-control {
  flex: 1;
}

.suggestions-box {
  position: absolute;
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  max-height: 200px;
  overflow-y: auto;
  z-index: 1000;
  width: 100%;
}

.suggestion-item {
  padding: 10px;
  cursor: pointer;
}

.suggestion-item:hover {
  background-color: #f8f9fa;
}

.color-picker {
  display: flex;
  align-items: center;
  gap: 15px;
}

.form-control-color {
  width: 50px;
  height: 38px;
  border: 1px solid #ced4da;
  border-radius: 4px;
}

.preset-colors {
  display: flex;
  gap: 8px;
}

.color-preset {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.color-preset:hover {
  transform: scale(1.1);
}

.color-preset.selected {
  border: 2px solid #333;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 8px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #dee2e6;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 15px 20px;
  border-top: 1px solid #dee2e6;
}

/* Selection Modal Styles */
.search-box {
  margin-bottom: 15px;
}

.guru-list,
.mapel-list {
  max-height: 300px;
  overflow-y: auto;
}

.selection-item {
  padding: 10px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}

.selection-item:hover {
  background-color: #f8f9fa;
}

.selection-item.selected {
  background-color: #e3f2fd;
}

.custom-mapel {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.custom-mapel h4 {
  margin-bottom: 10px;
}

.custom-mapel .form-control {
  margin-bottom: 10px;
}

/* Responsive Adjustments */
@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  
  .input-with-suggestion {
    flex-direction: column;
  }
  
  .color-picker {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .modal-content {
    width: 95%;
  }
}
```

### 3. JavaScript Implementation

```javascript
// Guru-Mapel Management Module
const GuruMapelManager = {
  currentEditId: null,
  guruMapelList: [],
  guruList: [],
  mapelList: [],
  
  // Initialize
  init: function() {
    this.loadData();
    this.setupEventListeners();
    this.render();
  },
  
  // Load data from storage
  loadData: function() {
    this.guruMapelList = DataManager.getData('guru_mapel') || [];
    this.guruList = DataManager.getData(DataManager.STORAGE_KEYS.GURU) || [];
    this.mapelList = this.extractMapelList();
  },
  
  // Extract unique mapel list
  extractMapelList: function() {
    const mapelSet = new Set();
    
    // Extract from existing guru-mapel
    this.guruMapelList.forEach(item => {
      mapelSet.add(item.mapel);
    });
    
    // Extract from guru data
    this.guruList.forEach(guru => {
      if (guru.mataPelajaran) {
        guru.mataPelajaran.forEach(mapel => {
          mapelSet.add(mapel);
        });
      }
    });
    
    // Add common subjects if empty
    if (mapelSet.size === 0) {
      return [
        'Matematika', 'Fisika', 'Biologi', 'Kimia',
        'Bahasa Indonesia', 'Bahasa Inggris', 'Sejarah',
        'Geografi', 'Ekonomi', 'Sosiologi',
        'Pendidikan Agama', 'Pendidikan Kewarganegaraan',
        'Seni Budaya', 'Pendidikan Jasmani', 'Teknologi Informasi'
      ];
    }
    
    return Array.from(mapelSet);
  },
  
  // Setup event listeners
  setupEventListeners: function() {
    // Add guru-mapel button
    document.addEventListener('click', (e) => {
      if (e.target.closest('#addGuruMapelBtn')) {
        this.showForm();
      }
    });
    
    // Edit button
    document.addEventListener('click', (e) => {
      if (e.target.closest('.edit-guru-mapel-btn')) {
        const id = e.target.closest('.edit-guru-mapel-btn').dataset.id;
        this.showForm(id);
      }
    });
    
    // Delete button
    document.addEventListener('click', (e) => {
      if (e.target.closest('.delete-guru-mapel-btn')) {
        const id = e.target.closest('.delete-guru-mapel-btn').dataset.id;
        this.deleteGuruMapel(id);
      }
    });
    
    // Form events
    document.addEventListener('click', (e) => {
      if (e.target.closest('#saveFormBtn')) {
        this.saveForm();
      }
      
      if (e.target.closest('#cancelFormBtn') || e.target.closest('#closeFormBtn')) {
        this.closeForm();
      }
      
      if (e.target.closest('#selectGuruBtn')) {
        this.showGuruSelection();
      }
      
      if (e.target.closest('#selectMapelBtn')) {
        this.showMapelSelection();
      }
      
      if (e.target.closest('.color-preset')) {
        this.selectColorPreset(e.target.dataset.color);
      }
    });
    
    // Input events
    document.addEventListener('input', (e) => {
      if (e.target.id === 'guruInput') {
        this.showGuruSuggestions(e.target.value);
      }
      
      if (e.target.id === 'mapelInput') {
        this.showMapelSuggestions(e.target.value);
      }
    });
    
    // Selection modal events
    document.addEventListener('click', (e) => {
      if (e.target.closest('.selection-item')) {
        const type = e.target.closest('.selection-item').dataset.type;
        const value = e.target.closest('.selection-item').dataset.value;
        
        if (type === 'guru') {
          document.getElementById('guruInput').value = value;
          this.closeGuruSelection();
        } else if (type === 'mapel') {
          document.getElementById('mapelInput').value = value;
          this.closeMapelSelection();
        }
      }
      
      if (e.target.closest('#closeGuruSelectionBtn') || e.target.closest('#cancelGuruSelectionBtn')) {
        this.closeGuruSelection();
      }
      
      if (e.target.closest('#closeMapelSelectionBtn') || e.target.closest('#cancelMapelSelectionBtn')) {
        this.closeMapelSelection();
      }
      
      if (e.target.closest('#addCustomMapelBtn')) {
        this.addCustomMapel();
      }
    });
    
    // Search in selection modal
    document.addEventListener('input', (e) => {
      if (e.target.id === 'guruSearchInput') {
        this.filterGuruList(e.target.value);
      }
    });
  },
  
  // Render page
  render: function() {
    const pageContent = document.getElementById('pageContent');
    const template = document.getElementById('guruMapelTemplate');
    
    if (template) {
      pageContent.innerHTML = template.innerHTML;
      this.renderTable();
    }
  },
  
  // Render table
  renderTable: function() {
    const tbody = document.getElementById('guruMapelTableBody');
    if (!tbody) return;
    
    let html = '';
    
    if (this.guruMapelList.length === 0) {
      html = `
        <tr>
          <td colspan="4" class="text-center text-muted">
            Belum ada data guru dan mata pelajaran
          </td>
        </tr>
      `;
    } else {
      this.guruMapelList.forEach(item => {
        html += `
          <tr>
            <td>${item.guruNama || item.guruId}</td>
            <td>
              <span class="subject-badge" style="background-color: ${item.warna || '#ccc'}">
                ${item.mapel}
              </span>
            </td>
            <td>${item.jamPerMinggu} jam</td>
            <td>
              <button class="btn btn-sm btn-secondary edit-guru-mapel-btn" data-id="${item.id}">
                <i class="material-icons">edit</i>
              </button>
              <button class="btn btn-sm btn-danger delete-guru-mapel-btn" data-id="${item.id}">
                <i class="material-icons">delete</i>
              </button>
            </td>
          </tr>
        `;
      });
    }
    
    tbody.innerHTML = html;
  },
  
  // Show form
  showForm: function(id = null) {
    this.currentEditId = id;
    
    const template = document.getElementById('guruMapelFormTemplate');
    if (!template) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.innerHTML = template.innerHTML;
    document.body.appendChild(modal);
    
    // Set form title
    const formTitle = document.getElementById('formTitle');
    if (formTitle) {
      formTitle.textContent = id ? 'Edit Guru-Mapel' : 'Tambah Guru-Mapel';
    }
    
    // Fill form if editing
    if (id) {
      const item = this.guruMapelList.find(gm => gm.id === id);
      if (item) {
        document.getElementById('guruInput').value = item.guruNama || '';
        document.getElementById('mapelInput').value = item.mapel || '';
        document.getElementById('jamPerMingguInput').value = item.jamPerMinggu || '';
        document.getElementById('warnaInput').value = item.warna || '#3498db';
      }
    } else {
      // Set default color
      document.getElementById('warnaInput').value = '#3498db';
    }
  },
  
  // Close form
  closeForm: function() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
      modal.remove();
    }
    this.currentEditId = null;
  },
  
  // Save form
  saveForm: function() {
    const guruInput = document.getElementById('guruInput');
    const mapelInput = document.getElementById('mapelInput');
    const jamPerMingguInput = document.getElementById('jamPerMingguInput');
    const warnaInput = document.getElementById('warnaInput');
    
    if (!guruInput.value || !mapelInput.value || !jamPerMingguInput.value) {
      Utils.showNotification('Harap lengkapi semua field', 'error');
      return;
    }
    
    const formData = {
      guruNama: guruInput.value,
      mapel: mapelInput.value,
      jamPerMinggu: parseInt(jamPerMingguInput.value),
      warna: warnaInput.value
    };
    
    if (this.currentEditId) {
      // Update existing
      const index = this.guruMapelList.findIndex(item => item.id === this.currentEditId);
      if (index !== -1) {
        this.guruMapelList[index] = {
          ...this.guruMapelList[index],
          ...formData,
          updatedAt: new Date().toISOString()
        };
      }
    } else {
      // Add new
      const newItem = {
        id: Utils.generateId(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      this.guruMapelList.push(newItem);
    }
    
    // Save to storage
    DataManager.saveData('guru_mapel', this.guruMapelList);
    
    // Update mapel list
    this.mapelList = this.extractMapelList();
    
    // Close form and refresh
    this.closeForm();
    this.renderTable();
    
    Utils.showNotification('Data berhasil disimpan', 'success');
  },
  
  // Delete guru-mapel
  deleteGuruMapel: function(id) {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      return;
    }
    
    const index = this.guruMapelList.findIndex(item => item.id === id);
    if (index !== -1) {
      this.guruMapelList.splice(index, 1);
      DataManager.saveData('guru_mapel', this.guruMapelList);
      this.renderTable();
      
      Utils.showNotification('Data berhasil dihapus', 'success');
    }
  },
  
  // Show guru suggestions
  showGuruSuggestions: function(query) {
    const suggestionsBox = document.getElementById('guruSuggestions');
    if (!suggestionsBox) return;
    
    if (!query) {
      suggestionsBox.classList.add('hidden');
      return;
    }
    
    const filteredGuru = this.guruList.filter(guru => 
      guru.nama.toLowerCase().includes(query.toLowerCase())
    );
    
    if (filteredGuru.length === 0) {
      suggestionsBox.classList.add('hidden');
      return;
    }
    
    let html = '';
    filteredGuru.forEach(guru => {
      html += `
        <div class="suggestion-item" data-value="${guru.nama}">
          ${guru.nama}
        </div>
      `;
    });
    
    suggestionsBox.innerHTML = html;
    suggestionsBox.classList.remove('hidden');
    
    // Add click event to suggestions
    suggestionsBox.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('click', () => {
        document.getElementById('guruInput').value = item.dataset.value;
        suggestionsBox.classList.add('hidden');
      });
    });
  },
  
  // Show mapel suggestions
  showMapelSuggestions: function(query) {
    const suggestionsBox = document.getElementById('mapelSuggestions');
    if (!suggestionsBox) return;
    
    if (!query) {
      suggestionsBox.classList.add('hidden');
      return;
    }
    
    const filteredMapel = this.mapelList.filter(mapel => 
      mapel.toLowerCase().includes(query.toLowerCase())
    );
    
    if (filteredMapel.length === 0) {
      suggestionsBox.classList.add('hidden');
      return;
    }
    
    let html = '';
    filteredMapel.forEach(mapel => {
      html += `
        <div class="suggestion-item" data-value="${mapel}">
          ${mapel}
        </div>
      `;
    });
    
    suggestionsBox.innerHTML = html;
    suggestionsBox.classList.remove('hidden');
    
    // Add click event to suggestions
    suggestionsBox.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('click', () => {
        document.getElementById('mapelInput').value = item.dataset.value;
        suggestionsBox.classList.add('hidden');
      });
    });
  },
  
  // Show guru selection modal
  showGuruSelection: function() {
    const template = document.getElementById('guruSelectionTemplate');
    if (!template) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.innerHTML = template.innerHTML;
    document.body.appendChild(modal);
    
    // Render guru list
    this.renderGuruList();
  },
  
  // Close guru selection modal
  closeGuruSelection: function() {
    const modal = document.querySelector('#guruSelectionTemplate').closest('.modal-overlay');
    if (modal) {
      modal.remove();
    }
  },
  
  // Render guru list in selection modal
  renderGuruList: function() {
    const guruList = document.getElementById('guruList');
    if (!guruList) return;
    
    let html = '';
    
    if (this.guruList.length === 0) {
      html = '<div class="text-center text-muted p-3">Belum ada data guru</div>';
    } else {
      this.guruList.forEach(guru => {
        html += `
          <div class="selection-item" data-type="guru" data-value="${guru.nama}">
            <div class="guru-name">${guru.nama}</div>
            <div class="guru-nip">${guru.nip || ''}</div>
          </div>
        `;
      });
    }
    
    guruList.innerHTML = html;
  },
  
  // Filter guru list
  filterGuruList: function(query) {
    const guruList = document.getElementById('guruList');
    if (!guruList) return;
    
    const items = guruList.querySelectorAll('.selection-item');
    
    items.forEach(item => {
      const guruName = item.querySelector('.guru-name').textContent.toLowerCase();
      const guruNip = item.querySelector('.guru-nip').textContent.toLowerCase();
      
      if (guruName.includes(query.toLowerCase()) || guruNip.includes(query.toLowerCase())) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  },
  
  // Show mapel selection modal
  showMapelSelection: function() {
    const template = document.getElementById('mapelSelectionTemplate');
    if (!template) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.innerHTML = template.innerHTML;
    document.body.appendChild(modal);
    
    // Render mapel list
    this.renderMapelList();
  },
  
  // Close mapel selection modal
  closeMapelSelection: function() {
    const modal = document.querySelector('#mapelSelectionTemplate').closest('.modal-overlay');
    if (modal) {
      modal.remove();
    }
  },
  
  // Render mapel list in selection modal
  renderMapelList: function() {
    const mapelList = document.getElementById('mapelList');
    if (!mapelList) return;
    
    let html = '';
    
    this.mapelList.forEach(mapel => {
      html += `
        <div class="selection-item" data-type="mapel" data-value="${mapel}">
          ${mapel}
        </div>
      `;
    });
    
    mapelList.innerHTML = html;
  },
  
  // Add custom mapel
  addCustomMapel: function() {
    const input = document.getElementById('customMapelInput');
    if (!input.value) {
      Utils.showNotification('Harap masukkan nama mata pelajaran', 'error');
      return;
    }
    
    // Add to mapel list
    this.mapelList.push(input.value);
    
    // Update form input
    document.getElementById('mapelInput').value = input.value;
    
    // Clear input
    input.value = '';
    
    // Refresh mapel list
    this.renderMapelList();
    
    Utils.showNotification('Mata pelajaran berhasil ditambahkan', 'success');
  },
  
  // Select color preset
  selectColorPreset: function(color) {
    const colorInput = document.getElementById('warnaInput');
    if (colorInput) {
      colorInput.value = color;
    }
    
    // Update selected state
    document.querySelectorAll('.color-preset').forEach(preset => {
      preset.classList.remove('selected');
    });
    
    const selectedPreset = document.querySelector(`.color-preset[data-color="${color}"]`);
    if (selectedPreset) {
      selectedPreset.classList.add('selected');
    }
  },
  
  // Get guru-mapel by ID
  getGuruMapelById: function(id) {
    return this.guruMapelList.find(item => item.id === id);
  },
  
  // Get all guru-mapel
  getAllGuruMapel: function() {
    return this.guruMapelList;
  },
  
  // Get guru-mapel by mapel name
  getGuruMapelByMapel: function(mapel) {
    return this.guruMapelList.filter(item => item.mapel === mapel);
  },
  
  // Get guru-mapel by guru name
  getGuruMapelByGuru: function(guruName) {
    return this.guruMapelList.filter(item => item.guruNama === guruName);
  }
};
```

## Integrasi dengan Grid Jadwal

Untuk mengintegrasikan dengan grid jadwal:

1. **Update ScheduleGrid.js**:
```javascript
// Di dalam ScheduleGrid, tambahkan fungsi untuk mendapatkan warna mapel
getSubjectColor: function(subject) {
  const guruMapel = GuruMapelManager.getAllGuruMapel();
  const subjectData = guruMapel.find(item => item.mapel === subject);
  return subjectData ? subjectData.warna : '#ccc';
}

// Update fungsi renderScheduleGrid untuk menggunakan warna dari GuruMapelManager
const subjectClass = this.getSubjectClass(jadwal.mapel);
const subjectColor = this.getSubjectColor(jadwal.mapel);

html += `
  <div class="schedule-cell ${subjectClass}" 
       style="background-color: ${subjectColor};"
       data-jam-id="${jam.id}" 
       data-hari="${hari}"
       data-jadwal-id="${jadwal.id}">
    <div class="subject-name">${jadwal.mapel}</div>
    <div class="teacher-name">${guru ? guru.nama : ''}</div>
  </div>
`;
```

2. **Update JadwalManager.js**:
```javascript
// Di dalam showScheduleForm, tambahkan opsi untuk memilih dari GuruMapelManager
showScheduleForm: function(kelasId, hari, jamId) {
  // Kode yang sudah ada...
  
  // Tambahkan opsi untuk memilih guru-mapel
  const guruMapelOptions = GuruMapelManager.getAllGuruMapel().map(item => 
    `<option value="${item.guruNama}|${item.mapel}">${item.guruNama} - ${item.mapel}</option>`
  ).join('');
  
  // Gunakan dalam form
  // ...
}
```

## Rencana Implementasi

1. **Buat file HTML template** untuk form guru-mapel
2. **Tambahkan CSS style** untuk form guru-mapel
3. **Buat modul JavaScript** GuruMapelManager
4. **Update DataManager** untuk menyimpan data guru-mapel
5. **Update ScheduleGrid** untuk menggunakan warna dari guru-mapel
6. **Update JadwalManager** untuk integrasi dengan guru-mapel
7. **Test fungsionalitas** lengkap
8. **Dokumentasi** penggunaan

## Testing Plan

1. **Form Validation**:
   - Input guru kosong
   - Input mapel kosong
   - Input jam tidak valid

2. **Data Persistence**:
   - Simpan data baru
   - Edit data yang ada
   - Hapus data

3. **Integration**:
   - Warna muncul di grid jadwal
   - Data guru-mapel tersedia di form jadwal

4. **UI/UX**:
   - Suggestions work correctly
   - Modal interactions
   - Responsive design