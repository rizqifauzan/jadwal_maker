// Jam Pelajaran management module
const JamManager = {
    currentEditId: null,
    currentConfigId: null,
    
    // Initialize jam manager
    init: function() {
        this.setupEventListeners();
    },
    
    // Setup event listeners
    setupEventListeners: function() {
        // Add jam button
        document.addEventListener('click', (e) => {
            if (e.target.closest('#addJamBtn')) {
                this.showAddForm();
            }
        });
        
        // Add jam pelajaran
        document.addEventListener('click', (e) => {
            if (e.target.closest('#addJamPelajaran')) {
                this.addJamPelajaran();
            }
        });
        
        // Save jam form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#saveJamForm')) {
                this.saveJam();
            }
        });
        
        // Cancel jam form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#cancelJamForm')) {
                Utils.closeModal();
            }
        });
        
        // Close jam form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#closeJamForm')) {
                Utils.closeModal();
            }
        });
        
        // Edit jam configuration
        document.addEventListener('click', (e) => {
            if (e.target.closest('.edit-jam-btn')) {
                const btn = e.target.closest('.edit-jam-btn');
                const id = btn.dataset.id;
                this.showEditForm(id);
            }
        });
        
        // Delete jam configuration
        document.addEventListener('click', (e) => {
            if (e.target.closest('.delete-jam-btn')) {
                const btn = e.target.closest('.delete-jam-btn');
                const id = btn.dataset.id;
                this.deleteJam(id);
            }
        });
        
        // Edit jam pelajaran
        document.addEventListener('click', (e) => {
            if (e.target.closest('.edit-jam-pelajaran-btn')) {
                const btn = e.target.closest('.edit-jam-pelajaran-btn');
                const configId = btn.dataset.configId;
                const jamId = btn.dataset.jamId;
                this.editJamPelajaran(configId, jamId);
            }
        });
        
        // Delete jam pelajaran
        document.addEventListener('click', (e) => {
            if (e.target.closest('.delete-jam-pelajaran-btn')) {
                const btn = e.target.closest('.delete-jam-pelajaran-btn');
                const configId = btn.dataset.configId;
                const jamId = btn.dataset.jamId;
                this.deleteJamPelajaran(configId, jamId);
            }
        });
        
        // Save jam pelajaran form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#saveJamPelajaranForm')) {
                this.saveJamPelajaranToConfig();
            }
        });
        
        // Update jam pelajaran form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#updateJamPelajaranForm')) {
                this.updateJamPelajaran(this.currentEditJamId);
            }
        });
    },
    
    // Render jam page
    renderPage: function() {
        const pageContent = document.getElementById('pageContent');
        const template = document.getElementById('jamTemplate');
        
        if (template) {
            pageContent.innerHTML = template.innerHTML;
            this.renderJamConfigList();
        }
    },
    
    // Render jam configuration list
    renderJamConfigList: function() {
        const container = document.getElementById('jamConfigList');
        if (!container) return;
        
        const jamConfigs = DataManager.getData(DataManager.STORAGE_KEYS.JAM);
        
        if (jamConfigs.length === 0) {
            container.innerHTML = `
                <div class="card">
                    <div class="text-center text-muted p-3">
                        <p>Belum ada konfigurasi jam pelajaran</p>
                        <button class="btn btn-primary" id="addFirstJamBtn">
                            <i class="material-icons">add</i>
                            Tambah Konfigurasi Jam
                        </button>
                    </div>
                </div>
            `;
            
            // Add event listener to first jam button
            const firstJamBtn = container.querySelector('#addFirstJamBtn');
            if (firstJamBtn) {
                firstJamBtn.addEventListener('click', () => {
                    this.showAddForm();
                });
            }
            return;
        }
        
        container.innerHTML = '';
        
        jamConfigs.forEach(config => {
            const configCard = document.createElement('div');
            configCard.className = 'jam-config';
            
            const jamListHtml = config.jamPelajaran.map((jam, index) => `
                <div class="jam-item">
                    <span class="jam-number">${index + 1}.</span>
                    <span class="jam-name">${jam.nama}</span>
                    <span class="jam-time">${jam.waktuMulai} - ${jam.waktuSelesai}</span>
                    ${jam.isIstirahat ? '<span class="jam-rest">Istirahat</span>' : ''}
                    <div class="jam-actions">
                        <button class="btn btn-icon btn-primary edit-jam-pelajaran-btn" 
                                data-config-id="${config.id}" 
                                data-jam-id="${jam.id}">
                            <i class="material-icons">edit</i>
                        </button>
                        <button class="btn btn-icon btn-danger delete-jam-pelajaran-btn" 
                                data-config-id="${config.id}" 
                                data-jam-id="${jam.id}">
                            <i class="material-icons">delete</i>
                        </button>
                    </div>
                </div>
            `).join('');
            
            const hariList = config.hari.join(', ');
            
            configCard.innerHTML = `
                <div class="jam-config-header">
                    <h3 class="jam-config-title">${config.nama}</h3>
                    <div class="jam-config-actions">
                        <button class="btn btn-primary edit-jam-btn" data-id="${config.id}">
                            <i class="material-icons">edit</i>
                            Edit
                        </button>
                        <button class="btn btn-danger delete-jam-btn" data-id="${config.id}">
                            <i class="material-icons">delete</i>
                            Hapus
                        </button>
                    </div>
                </div>
                <div class="jam-config-info">
                    <p><strong>Hari Aktif:</strong> ${hariList}</p>
                    <p><strong>Total Jam:</strong> ${config.jamPelajaran.length} jam</p>
                </div>
                <div class="jam-list">
                    <h4>Daftar Jam Pelajaran</h4>
                    ${jamListHtml}
                    <button class="btn btn-secondary" id="addJamToConfig-${config.id}">
                        <i class="material-icons">add</i>
                        Tambah Jam
                    </button>
                </div>
            `;
            
            container.appendChild(configCard);
        });
        
        // Add event listeners for "Add Jam" buttons
        jamConfigs.forEach(config => {
            const addJamBtn = container.querySelector(`#addJamToConfig-${config.id}`);
            if (addJamBtn) {
                addJamBtn.addEventListener('click', () => {
                    this.addJamPelajaranToConfig(config.id);
                });
            }
        });
    },
    
    // Show add form
    showAddForm: function() {
        this.currentEditId = null;
        
        const modal = Utils.showModal('jamFormTemplate', {
            nama: '',
            hari: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'],
            jamPelajaran: []
        }, {
            onSave: () => this.saveJam(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Reset form
            const form = modal.querySelector('#jamForm');
            if (form) form.reset();
            
            // Check all days by default
            const dayCheckboxes = modal.querySelectorAll('.day-checkbox');
            dayCheckboxes.forEach(checkbox => {
                checkbox.checked = true;
            });
            
            // Clear jam pelajaran list
            const jamPelajaranList = modal.querySelector('#jamPelajaranList');
            if (jamPelajaranList) {
                jamPelajaranList.innerHTML = '';
            }
            
            // Update form title
            const title = modal.querySelector('#jamFormTitle');
            if (title) {
                title.textContent = 'Tambah Konfigurasi Jam Pelajaran';
            }
        }
    },
    
    // Show edit form
    showEditForm: function(id) {
        this.currentEditId = id;
        
        const jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, id);
        if (!jamConfig) {
            Utils.showNotification('Konfigurasi jam tidak ditemukan', 'error');
            return;
        }
        
        const modal = Utils.showModal('jamFormTemplate', jamConfig, {
            onSave: () => this.saveJam(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Update form title
            const title = modal.querySelector('#jamFormTitle');
            if (title) {
                title.textContent = 'Edit Konfigurasi Jam Pelajaran';
            }
            
            // Check days
            const dayCheckboxes = modal.querySelectorAll('.day-checkbox');
            dayCheckboxes.forEach(checkbox => {
                checkbox.checked = jamConfig.hari.includes(checkbox.value);
            });
            
            // Populate jam pelajaran
            if (jamConfig.jamPelajaran && Array.isArray(jamConfig.jamPelajaran)) {
                const jamPelajaranList = modal.querySelector('#jamPelajaranList');
                if (jamPelajaranList) {
                    jamPelajaranList.innerHTML = '';
                    jamConfig.jamPelajaran.forEach(jam => {
                        this.addJamPelajaranToForm(jam, jamPelajaranList);
                    });
                }
            }
        }
    },
    
    // Add jam pelajaran to form
    addJamPelajaranToForm: function(jamData, container) {
        const jamItem = document.createElement('div');
        jamItem.className = 'jam-item-form';
        jamItem.dataset.jamId = jamData.id || Utils.generateId();
        
        jamItem.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label class="form-label">Nama Jam</label>
                    <input type="text" class="form-input jam-nama" value="${jamData.nama || ''}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Waktu Mulai</label>
                    <input type="time" class="form-input jam-mulai" value="${jamData.waktuMulai || ''}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Waktu Selesai</label>
                    <input type="time" class="form-input jam-selesai" value="${jamData.waktuSelesai || ''}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">
                        <input type="checkbox" class="jam-istirahat" ${jamData.isIstirahat ? 'checked' : ''}>
                        Istirahat
                    </label>
                </div>
                <div class="form-group">
                    <button type="button" class="btn btn-danger remove-jam-btn">
                        <i class="material-icons">delete</i>
                    </button>
                </div>
            </div>
        `;
        
        // Add remove button event listener
        const removeBtn = jamItem.querySelector('.remove-jam-btn');
        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                jamItem.remove();
            });
        }
        
        container.appendChild(jamItem);
    },
    
    // Add jam pelajaran
    addJamPelajaran: function() {
        const jamPelajaranList = document.querySelector('#jamPelajaranList');
        if (!jamPelajaranList) return;
        
        const jamData = {
            id: Utils.generateId(),
            nama: '',
            waktuMulai: '',
            waktuSelesai: '',
            isIstirahat: false
        };
        
        this.addJamPelajaranToForm(jamData, jamPelajaranList);
    },
    
    // Add jam pelajaran to config
    addJamPelajaranToConfig: function(configId) {
        this.currentConfigId = configId;
        this.currentEditJamId = null;
        
        const jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, configId);
        if (!jamConfig) {
            Utils.showNotification('Konfigurasi jam tidak ditemukan', 'error');
            return;
        }
        
        const modal = Utils.showModal('jamPelajaranFormTemplate', {}, {
            onSave: () => this.saveJamPelajaranToConfig(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Reset form
            const form = modal.querySelector('#jamPelajaranForm');
            if (form) form.reset();
            
            // Update form title
            const title = modal.querySelector('#jamPelajaranFormTitle');
            if (title) {
                title.textContent = `Tambah Jam Pelajaran ke ${jamConfig.nama}`;
            }
            
            // Ensure button has correct ID for adding
            const saveBtn = modal.querySelector('#updateJamPelajaranForm');
            if (saveBtn) {
                saveBtn.id = 'saveJamPelajaranForm';
                saveBtn.textContent = 'Simpan';
            }
        }
    },
    
    // Save jam pelajaran to config
    saveJamPelajaranToConfig: function() {
        const form = document.querySelector('#jamPelajaranForm');
        if (!form) return;
        
        // Validate form
        if (!Utils.validateForm(form)) {
            Utils.showNotification('Harap lengkapi semua field yang wajib diisi', 'error');
            return;
        }
        
        // Get form data
        const jamData = {
            id: Utils.generateId(),
            nama: form.jamNama.value.trim(),
            waktuMulai: form.jamMulai.value,
            waktuSelesai: form.jamSelesai.value,
            isIstirahat: form.jamIstirahat.checked
        };
        
        // Validate time
        if (!Utils.validateTimeFormat(jamData.waktuMulai) || !Utils.validateTimeFormat(jamData.waktuSelesai)) {
            Utils.showNotification('Format waktu tidak valid', 'error');
            return;
        }
        
        // Get current config
        const jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, this.currentConfigId);
        if (!jamConfig) {
            Utils.showNotification('Konfigurasi jam tidak ditemukan', 'error');
            return;
        }
        
        // Add jam pelajaran to config
        jamConfig.jamPelajaran.push(jamData);
        
        // Sort jam pelajaran by start time
        jamConfig.jamPelajaran.sort((a, b) => {
            return a.waktuMulai.localeCompare(b.waktuMulai);
        });
        
        // Update config
        if (DataManager.update(DataManager.STORAGE_KEYS.JAM, this.currentConfigId, jamConfig)) {
            Utils.showNotification('Jam pelajaran berhasil ditambahkan', 'success');
            Utils.closeModal();
            this.renderJamConfigList();
        } else {
            Utils.showNotification('Gagal menambahkan jam pelajaran', 'error');
        }
    },
    
    // Edit jam pelajaran
    editJamPelajaran: function(configId, jamId) {
        this.currentConfigId = configId;
        this.currentEditJamId = jamId;
        
        const jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, configId);
        if (!jamConfig) {
            Utils.showNotification('Konfigurasi jam tidak ditemukan', 'error');
            return;
        }
        
        const jam = jamConfig.jamPelajaran.find(j => j.id === jamId);
        if (!jam) {
            Utils.showNotification('Jam pelajaran tidak ditemukan', 'error');
            return;
        }
        
        const modal = Utils.showModal('jamPelajaranFormTemplate', jam, {
            onSave: () => this.updateJamPelajaran(jamId),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Update form title
            const title = modal.querySelector('#jamPelajaranFormTitle');
            if (title) {
                title.textContent = `Edit Jam Pelajaran - ${jamConfig.nama}`;
            }
            
            // Change save button to update button
            const saveBtn = modal.querySelector('#saveJamPelajaranForm');
            if (saveBtn) {
                saveBtn.id = 'updateJamPelajaranForm';
                saveBtn.textContent = 'Perbarui';
            }
        }
    },
    
    // Update jam pelajaran
    updateJamPelajaran: function(jamId) {
        const form = document.querySelector('#jamPelajaranForm');
        if (!form) return;
        
        // Validate form
        if (!Utils.validateForm(form)) {
            Utils.showNotification('Harap lengkapi semua field yang wajib diisi', 'error');
            return;
        }
        
        // Get form data
        const jamData = {
            nama: form.jamNama.value.trim(),
            waktuMulai: form.jamMulai.value,
            waktuSelesai: form.jamSelesai.value,
            isIstirahat: form.jamIstirahat.checked
        };
        
        // Validate time
        if (!Utils.validateTimeFormat(jamData.waktuMulai) || !Utils.validateTimeFormat(jamData.waktuSelesai)) {
            Utils.showNotification('Format waktu tidak valid', 'error');
            return;
        }
        
        // Get current config
        const jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, this.currentConfigId);
        if (!jamConfig) {
            Utils.showNotification('Konfigurasi jam tidak ditemukan', 'error');
            return;
        }
        
        // Find and update jam pelajaran
        const jamIndex = jamConfig.jamPelajaran.findIndex(j => j.id === jamId);
        if (jamIndex === -1) {
            Utils.showNotification('Jam pelajaran tidak ditemukan', 'error');
            return;
        }
        
        jamConfig.jamPelajaran[jamIndex] = { ...jamConfig.jamPelajaran[jamIndex], ...jamData };
        
        // Sort jam pelajaran by start time
        jamConfig.jamPelajaran.sort((a, b) => {
            return a.waktuMulai.localeCompare(b.waktuMulai);
        });
        
        // Update config
        if (DataManager.update(DataManager.STORAGE_KEYS.JAM, this.currentConfigId, jamConfig)) {
            Utils.showNotification('Jam pelajaran berhasil diperbarui', 'success');
            Utils.closeModal();
            this.renderJamConfigList();
        } else {
            Utils.showNotification('Gagal memperbarui jam pelajaran', 'error');
        }
    },
    
    // Delete jam pelajaran
    deleteJamPelajaran: function(configId, jamId) {
        const jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, configId);
        if (!jamConfig) {
            Utils.showNotification('Konfigurasi jam tidak ditemukan', 'error');
            return;
        }
        
        const jam = jamConfig.jamPelajaran.find(j => j.id === jamId);
        if (!jam) {
            Utils.showNotification('Jam pelajaran tidak ditemukan', 'error');
            return;
        }
        
        // Check if jam is used in any schedule
        const jadwal = DataManager.getData(DataManager.STORAGE_KEYS.JADWAL);
        const usedInSchedule = jadwal.some(j => j.idJamPelajaran === jamId);
        
        if (usedInSchedule) {
            Utils.showNotification('Jam tidak dapat dihapus karena masih digunakan dalam jadwal', 'error');
            return;
        }
        
        // Confirm deletion
        Utils.confirm(
            `Apakah Anda yakin ingin menghapus jam "${jam.nama}"?`,
            () => {
                jamConfig.jamPelajaran = jamConfig.jamPelajaran.filter(j => j.id !== jamId);
                
                if (DataManager.update(DataManager.STORAGE_KEYS.JAM, configId, jamConfig)) {
                    Utils.showNotification('Jam pelajaran berhasil dihapus', 'success');
                    this.renderJamConfigList();
                } else {
                    Utils.showNotification('Gagal menghapus jam pelajaran', 'error');
                }
            }
        );
    },
    
    // Save jam configuration
    saveJam: function() {
        const form = document.getElementById('jamForm');
        if (!form) return;
        
        // Validate form
        if (!Utils.validateForm(form)) {
            Utils.showNotification('Harap lengkapi semua field yang wajib diisi', 'error');
            return;
        }
        
        // Get form data
        const jamConfigData = {
            nama: form.jamNama.value.trim(),
            hari: this.getSelectedHari(),
            jamPelajaran: this.getJamPelajaranFromForm()
        };
        
        // Validate jam pelajaran
        if (jamConfigData.jamPelajaran.length === 0) {
            Utils.showNotification('Harap tambahkan minimal satu jam pelajaran', 'error');
            return;
        }
        
        // Validate jam pelajaran times
        for (const jam of jamConfigData.jamPelajaran) {
            if (!Utils.validateTimeFormat(jam.waktuMulai) || !Utils.validateTimeFormat(jam.waktuSelesai)) {
                Utils.showNotification('Format waktu tidak valid', 'error');
                return;
            }
            
            if (jam.waktuMulai >= jam.waktuSelesai) {
                Utils.showNotification('Waktu mulai harus sebelum waktu selesai', 'error');
                return;
            }
        }
        
        // Check for overlapping times
        for (let i = 0; i < jamConfigData.jamPelajaran.length; i++) {
            for (let j = i + 1; j < jamConfigData.jamPelajaran.length; j++) {
                const jam1 = jamConfigData.jamPelajaran[i];
                const jam2 = jamConfigData.jamPelajaran[j];
                
                if (Utils.isTimeOverlap(jam1.waktuMulai, jam1.waktuSelesai, jam2.waktuMulai, jam2.waktuSelesai)) {
                    Utils.showNotification(`Jam "${jam1.nama}" dan "${jam2.nama}" bertabrakan`, 'error');
                    return;
                }
            }
        }
        
        // Save or update
        if (this.currentEditId) {
            // Update existing jam configuration
            if (DataManager.update(DataManager.STORAGE_KEYS.JAM, this.currentEditId, jamConfigData)) {
                Utils.showNotification('Konfigurasi jam berhasil diperbarui', 'success');
                Utils.closeModal();
                this.renderJamConfigList();
            } else {
                Utils.showNotification('Gagal memperbarui konfigurasi jam', 'error');
            }
        } else {
            // Add new jam configuration
            if (DataManager.add(DataManager.STORAGE_KEYS.JAM, jamConfigData)) {
                Utils.showNotification('Konfigurasi jam berhasil ditambahkan', 'success');
                Utils.closeModal();
                this.renderJamConfigList();
            } else {
                Utils.showNotification('Gagal menambahkan konfigurasi jam', 'error');
            }
        }
    },
    
    // Get selected hari
    getSelectedHari: function() {
        const checkboxes = document.querySelectorAll('.day-checkbox:checked');
        return Array.from(checkboxes).map(cb => cb.value);
    },
    
    // Get jam pelajaran from form
    getJamPelajaranFromForm: function() {
        const jamItems = document.querySelectorAll('.jam-item-form');
        const jamPelajaran = [];
        
        jamItems.forEach(item => {
            const nama = item.querySelector('.jam-nama').value.trim();
            const waktuMulai = item.querySelector('.jam-mulai').value;
            const waktuSelesai = item.querySelector('.jam-selesai').value;
            const isIstirahat = item.querySelector('.jam-istirahat').checked;
            
            if (nama && waktuMulai && waktuSelesai) {
                jamPelajaran.push({
                    id: item.dataset.jamId,
                    nama,
                    waktuMulai,
                    waktuSelesai,
                    isIstirahat
                });
            }
        });
        
        return jamPelajaran;
    },
    
    // Delete jam configuration
    deleteJam: function(id) {
        const jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, id);
        if (!jamConfig) {
            Utils.showNotification('Konfigurasi jam tidak ditemukan', 'error');
            return;
        }
        
        // Check if jam configuration is used in any schedule
        const jadwal = DataManager.getData(DataManager.STORAGE_KEYS.JADWAL);
        const usedInSchedule = jadwal.some(j => jamConfig.jamPelajaran.some(jp => jp.id === j.idJamPelajaran));
        
        if (usedInSchedule) {
            Utils.showNotification('Konfigurasi jam tidak dapat dihapus karena masih digunakan dalam jadwal', 'error');
            return;
        }
        
        // Confirm deletion
        Utils.confirm(
            `Apakah Anda yakin ingin menghapus konfigurasi jam "${jamConfig.nama}"?`,
            () => {
                if (DataManager.delete(DataManager.STORAGE_KEYS.JAM, id)) {
                    Utils.showNotification('Konfigurasi jam berhasil dihapus', 'success');
                    this.renderJamConfigList();
                } else {
                    Utils.showNotification('Gagal menghapus konfigurasi jam', 'error');
                }
            }
        );
    },
    
    // Get jam options for select
    getJamOptions: function(configId = null) {
        let jamConfig;
        
        if (configId) {
            jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, configId);
        } else {
            jamConfig = DataManager.getActiveJamConfiguration();
        }
        
        if (!jamConfig || !jamConfig.jamPelajaran) {
            return '<option value="">Tidak ada jam pelajaran</option>';
        }
        
        const options = ['<option value="">Pilih Jam</option>'];
        
        jamConfig.jamPelajaran.forEach(jam => {
            const text = `${jam.nama} (${jam.waktuMulai} - ${jam.waktuSelesai})`;
            options.push(`<option value="${jam.id}">${text}</option>`);
        });
        
        return options.join('');
    },
    
    // Get jam by ID
    getJamById: function(configId, jamId) {
        const jamConfig = DataManager.getById(DataManager.STORAGE_KEYS.JAM, configId);
        if (!jamConfig) return null;
        
        return jamConfig.jamPelajaran.find(j => j.id === jamId);
    }
};