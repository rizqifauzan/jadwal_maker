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