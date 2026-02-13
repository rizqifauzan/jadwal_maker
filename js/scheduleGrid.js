// Schedule Grid Module
const ScheduleGrid = {
  currentClassId: null,
  currentDays: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
  currentJamConfig: null,
  kelasGuruMapelList: [],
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
    this.loadKelasGuruMapel();
    this.setupEventListeners();
    this.renderClassTabs();
    this.renderScheduleGrid();
    this.renderSidebar();
  },
  
  // Load jam configuration
  loadJamConfig: function() {
    const jamConfigs = DataManager.getData(DataManager.STORAGE_KEYS.JAM);
    if (jamConfigs.length > 0) {
      this.currentJamConfig = jamConfigs[0];
    }
  },
  
  // Load kelas guru-mapel data
  loadKelasGuruMapel: function() {
    this.kelasGuruMapelList = DataManager.getData('kelas_guru_mapel') || [];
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
    
    // Add kelas guru-mapel button
    document.addEventListener('click', (e) => {
      if (e.target.closest('#addKelasGuruMapelBtn')) {
        this.showKelasGuruMapelForm();
      }
    });
    
    // Save kelas form
    document.addEventListener('click', (e) => {
      if (e.target.closest('#saveKelasFormBtn')) {
        this.saveKelasGuruMapelForm();
      }
    });
    
    // Cancel kelas form
    document.addEventListener('click', (e) => {
      if (e.target.closest('#cancelKelasFormBtn') || e.target.closest('#closeKelasFormBtn')) {
        this.closeKelasGuruMapelForm();
      }
    });
    
    // Select guru button
    document.addEventListener('click', (e) => {
      if (e.target.closest('#selectKelasGuruBtn')) {
        this.showKelasGuruSelection();
      }
    });
    
    // Edit kelas guru-mapel
    document.addEventListener('click', (e) => {
      if (e.target.closest('.edit-kelas-guru-mapel-btn')) {
        const id = e.target.closest('.edit-kelas-guru-mapel-btn').dataset.id;
        this.showKelasGuruMapelForm(id);
      }
    });
    
    // Delete kelas guru-mapel
    document.addEventListener('click', (e) => {
      if (e.target.closest('.delete-kelas-guru-mapel-btn')) {
        const id = e.target.closest('.delete-kelas-guru-mapel-btn').dataset.id;
        this.deleteKelasGuruMapel(id);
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
    const guruMapelList = DataManager.getData('guru_mapel') || [];
    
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
    
    const guruMapelMap = {};
    guruMapelList.forEach(item => {
      guruMapelMap[item.mapel] = item;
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
          const subjectColor = this.getSubjectColor(jadwal.mapel, guruMapelMap);
          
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
  
  // Get subject color from GuruMapelManager
  getSubjectColor: function(subject, guruMapelMap) {
    const subjectData = guruMapelMap[subject];
    return subjectData ? subjectData.warna : '#ccc';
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
    this.renderSidebar();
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
  },
  
  // Render sidebar
  renderSidebar: function() {
    if (!this.currentClassId) return;
    
    // Render kelas info
    this.renderKelasInfo();
    
    // Render guru-mapel list
    this.renderKelasGuruMapelList();
  },
  
  // Render kelas info
  renderKelasInfo: function() {
    const container = document.getElementById('kelasInfo');
    if (!container) return;
    
    const kelasList = DataManager.getData(DataManager.STORAGE_KEYS.KELAS);
    const kelas = kelasList.find(k => k.id === this.currentClassId);
    
    if (!kelas) {
      container.innerHTML = '<p>Kelas tidak ditemukan</p>';
      return;
    }
    
    container.innerHTML = `
      <h4>${kelas.nama}</h4>
      <p><strong>Tingkat:</strong> ${kelas.tingkat || '-'}</p>
      <p><strong>Wali Kelas:</strong> ${kelas.waliKelas || '-'}</p>
    `;
  },
  
  // Render kelas guru-mapel list
  renderKelasGuruMapelList: function() {
    const container = document.getElementById('kelasGuruMapelList');
    if (!container) return;
    
    const kelasGuruMapel = this.kelasGuruMapelList.filter(item => item.kelasId === this.currentClassId);
    
    if (kelasGuruMapel.length === 0) {
      container.innerHTML = '<p class="text-center text-muted">Belum ada data guru-mapel untuk kelas ini</p>';
      return;
    }
    
    let html = '';
    kelasGuruMapel.forEach(item => {
      html += `
        <div class="kelas-guru-mapel-item">
          <div class="kelas-guru-mapel-header">
            <div class="kelas-guru-mapel-title">${item.mapel}</div>
            <div class="kelas-guru-mapel-actions">
              <button class="btn btn-sm btn-secondary edit-kelas-guru-mapel-btn" data-id="${item.id}">
                <i class="material-icons">edit</i>
              </button>
              <button class="btn btn-sm btn-danger delete-kelas-guru-mapel-btn" data-id="${item.id}">
                <i class="material-icons">delete</i>
              </button>
            </div>
          </div>
          <div class="kelas-guru-mapel-subtitle">Guru: ${item.guruNama}</div>
          <div class="kelas-guru-mapel-badge" style="background-color: ${item.warna || '#ccc'}">
            ${item.jamPerMinggu} jam/minggu
          </div>
        </div>
      `;
    });
    
    container.innerHTML = html;
  },
  
  // Show kelas guru-mapel form
  showKelasGuruMapelForm: function(id = null) {
    const template = document.getElementById('kelasGuruMapelFormTemplate');
    if (!template) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.innerHTML = template.innerHTML;
    document.body.appendChild(modal);
    
    // Set form title
    const formTitle = document.getElementById('kelasFormTitle');
    if (formTitle) {
      formTitle.textContent = id ? 'Edit Guru-Mapel Kelas' : 'Tambah Guru-Mapel Kelas';
    }
    
    // Fill form with kelas info
    const kelasIdInput = document.getElementById('kelasIdInput');
    if (kelasIdInput) {
      kelasIdInput.value = this.currentClassId;
    }
    
    // Fill form if editing
    if (id) {
      const item = this.kelasGuruMapelList.find(gm => gm.id === id);
      if (item) {
        document.getElementById('kelasGuruInput').value = item.guruNama || '';
        document.getElementById('kelasMapelInput').value = item.mapel || '';
        document.getElementById('kelasJamPerMingguInput').value = item.jamPerMinggu || '';
        document.getElementById('kelasWarnaInput').value = item.warna || '#3498db';
      }
    } else {
      // Set default color
      document.getElementById('kelasWarnaInput').value = '#3498db';
    }
  },
  
  // Close kelas guru-mapel form
  closeKelasGuruMapelForm: function() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
      modal.remove();
    }
  },
  
  // Save kelas guru-mapel form
  saveKelasGuruMapelForm: function() {
    const guruInput = document.getElementById('kelasGuruInput');
    const mapelInput = document.getElementById('kelasMapelInput');
    const jamPerMingguInput = document.getElementById('kelasJamPerMingguInput');
    const warnaInput = document.getElementById('kelasWarnaInput');
    
    if (!guruInput.value || !mapelInput.value || !jamPerMingguInput.value) {
      Utils.showNotification('Harap lengkapi semua field', 'error');
      return;
    }
    
    const formData = {
      kelasId: this.currentClassId,
      guruNama: guruInput.value,
      mapel: mapelInput.value,
      jamPerMinggu: parseInt(jamPerMingguInput.value),
      warna: warnaInput.value
    };
    
    // Check if item already exists
    const existingIndex = this.kelasGuruMapelList.findIndex(item =>
      item.kelasId === this.currentClassId &&
      item.mapel === formData.mapel
    );
    
    if (existingIndex !== -1) {
      // Update existing
      this.kelasGuruMapelList[existingIndex] = {
        ...this.kelasGuruMapelList[existingIndex],
        ...formData,
        updatedAt: new Date().toISOString()
      };
    } else {
      // Add new
      const newItem = {
        id: Utils.generateId(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      this.kelasGuruMapelList.push(newItem);
    }
    
    // Save to storage
    DataManager.saveData('kelas_guru_mapel', this.kelasGuruMapelList);
    
    // Close form and refresh
    this.closeKelasGuruMapelForm();
    this.renderSidebar();
    
    Utils.showNotification('Data berhasil disimpan', 'success');
  },
  
  // Delete kelas guru-mapel
  deleteKelasGuruMapel: function(id) {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      return;
    }
    
    const index = this.kelasGuruMapelList.findIndex(item => item.id === id);
    if (index !== -1) {
      this.kelasGuruMapelList.splice(index, 1);
      DataManager.saveData('kelas_guru_mapel', this.kelasGuruMapelList);
      this.renderSidebar();
      
      Utils.showNotification('Data berhasil dihapus', 'success');
    }
  },
  
  // Show kelas guru selection
  showKelasGuruSelection: function() {
    const template = document.getElementById('guruSelectionTemplate');
    if (!template) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.innerHTML = template.innerHTML;
    document.body.appendChild(modal);
    
    // Render guru list
    this.renderKelasGuruList();
  },
  
  // Render guru list in kelas selection modal
  renderKelasGuruList: function() {
    const guruList = document.getElementById('guruList');
    if (!guruList) return;
    
    const guruData = DataManager.getData(DataManager.STORAGE_KEYS.GURU);
    
    let html = '';
    
    if (guruData.length === 0) {
      html = '<div class="text-center text-muted p-3">Belum ada data guru</div>';
    } else {
      guruData.forEach(guru => {
        html += `
          <div class="selection-item" data-type="guru" data-value="${guru.nama}">
            <div class="guru-name">${guru.nama}</div>
            <div class="guru-nip">${guru.nip || ''}</div>
          </div>
        `;
      });
    }
    
    guruList.innerHTML = html;
  }
};