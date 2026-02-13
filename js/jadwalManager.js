// Jadwal management module
const JadwalManager = {
    currentEditId: null,
    currentClassId: null,
    currentDay: 'Senin',
    currentJamConfigId: null,
    
    // Initialize jadwal manager
    init: function() {
        this.setupEventListeners();
    },
    
    // Setup event listeners
    setupEventListeners: function() {
        // Create jadwal button
        document.addEventListener('click', (e) => {
            if (e.target.closest('#createJadwalBtn')) {
                this.showCreateForm();
            }
        });
        
        // Filter kelas
        document.addEventListener('change', (e) => {
            if (e.target.id === 'filterKelas') {
                this.currentClassId = e.target.value;
                this.renderScheduleView();
            }
        });
        
        // Save jadwal form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#saveJadwalForm')) {
                this.saveJadwal();
            }
        });
        
        // Cancel jadwal form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#cancelJadwalForm')) {
                Utils.closeModal();
            }
        });
        
        // Close jadwal form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#closeJadwalForm')) {
                Utils.closeModal();
            }
        });
        
        // Day selector
        document.addEventListener('change', (e) => {
            if (e.target.id === 'hariSelector') {
                this.currentDay = e.target.value;
                this.renderScheduleGrid();
            }
        });
        
        // Class selector in create form
        document.addEventListener('change', (e) => {
            if (e.target.id === 'kelasSelector') {
                this.currentClassId = e.target.value;
                this.renderScheduleGrid();
            }
        });
        
        // Schedule cell click
        document.addEventListener('click', (e) => {
            if (e.target.closest('.schedule-cell:not(.schedule-header):not(.schedule-time)')) {
                const cell = e.target.closest('.schedule-cell');
                const jamId = cell.dataset.jamId;
                const hari = cell.dataset.hari;
                const kelasId = this.currentClassId;
                
                if (jamId && hari && kelasId) {
                    this.showScheduleForm(kelasId, hari, jamId);
                }
            }
        });
        
        // Delete schedule
        document.addEventListener('click', (e) => {
            if (e.target.closest('.delete-schedule-btn')) {
                const id = e.currentTarget.dataset.id;
                this.deleteJadwal(id);
            }
        });
        
        // Export jadwal
        document.addEventListener('click', (e) => {
            if (e.target.closest('#exportJadwalBtn')) {
                this.exportJadwal();
            }
        });
    },
    
    // Render jadwal page
    renderPage: function() {
        const pageContent = document.getElementById('pageContent');
        const template = document.getElementById('jadwalTemplate');
        
        if (template) {
            pageContent.innerHTML = template.innerHTML;
            this.renderScheduleView();
        }
    },
    
    // Render grid view
    renderGridView: function() {
        const pageContent = document.getElementById('pageContent');
        const template = document.getElementById('scheduleGridTemplate');
        
        if (template) {
            pageContent.innerHTML = template.innerHTML;
            ScheduleGrid.init();
        }
    },
    
    // Render schedule view
    renderScheduleView: function() {
        const container = document.getElementById('scheduleContainer');
        const filterSelect = document.getElementById('filterKelas');
        
        if (!container || !filterSelect) return;
        
        // Populate kelas options
        filterSelect.innerHTML = KelasManager.getKelasOptions();
        
        if (this.currentClassId) {
            filterSelect.value = this.currentClassId;
        }
        
        if (!this.currentClassId) {
            container.innerHTML = `
                <div class="card">
                    <div class="text-center text-muted p-3">
                        <p>Silakan pilih kelas untuk melihat jadwal</p>
                    </div>
                </div>
            `;
            return;
        }
        
        this.renderScheduleGrid();
    },
    
    // Render schedule grid
    renderScheduleGrid: function() {
        const container = document.getElementById('scheduleContainer');
        if (!container) return;
        
        const kelas = KelasManager.getKelasById(this.currentClassId);
        if (!kelas) {
            container.innerHTML = `
                <div class="card">
                    <div class="text-center text-muted p-3">
                        <p>Kelas tidak ditemukan</p>
                    </div>
                </div>
            `;
            return;
        }
        
        // Get active jam configuration
        const jamConfig = DataManager.getActiveJamConfiguration();
        if (!jamConfig) {
            container.innerHTML = `
                <div class="card">
                    <div class="text-center text-muted p-3">
                        <p>Belum ada konfigurasi jam pelajaran</p>
                        <a href="#jam" class="btn btn-primary">Buat Konfigurasi Jam</a>
                    </div>
                </div>
            `;
            return;
        }
        
        // Get schedule for this class
        const jadwal = DataManager.getScheduleByClass(this.currentClassId);
        
        // Create schedule grid
        const gridHtml = this.createScheduleGrid(kelas, jamConfig, jadwal);
        container.innerHTML = gridHtml;
    },
    
    // Create schedule grid HTML
    createScheduleGrid: function(kelas, jamConfig, jadwal) {
        const days = jamConfig.hari;
        const jamPelajaran = jamConfig.jamPelajaran;
        
        let html = `
            <div class="schedule-header-info">
                <h3>Jadwal Kelas: ${kelas.tingkat ? kelas.tingkat + ' ' : ''}${kelas.nama}</h3>
                <div class="schedule-actions">
                    <button class="btn btn-primary" id="createJadwalBtn">
                        <i class="material-icons">add</i>
                        Tambah Jadwal
                    </button>
                    <button class="btn btn-secondary" id="exportJadwalBtn">
                        <i class="material-icons">download</i>
                        Export
                    </button>
                </div>
            </div>
            <div class="schedule-grid">
        `;
        
        // Header row
        html += '<div class="schedule-cell schedule-header">Jam</div>';
        days.forEach(day => {
            html += `<div class="schedule-cell schedule-header">${day}</div>`;
        });
        
        // Schedule rows
        jamPelajaran.forEach(jam => {
            html += `<div class="schedule-cell schedule-time">${jam.waktuMulai} - ${jam.waktuSelesai}</div>`;
            
            days.forEach(day => {
                const schedule = jadwal.find(j => j.hari === day && j.idJamPelajaran === jam.id);
                
                if (schedule) {
                    const guru = GuruManager.getGuruById(schedule.idGuru);
                    const guruName = guru ? guru.nama : 'Guru tidak ditemukan';
                    
                    html += `
                        <div class="schedule-cell" data-jam-id="${jam.id}" data-hari="${day}">
                            <div class="schedule-subject">${schedule.mataPelajaran}</div>
                            <div class="schedule-teacher">${guruName}</div>
                            <div class="schedule-actions">
                                <button class="btn btn-icon btn-primary edit-schedule-btn" data-id="${schedule.id}">
                                    <i class="material-icons">edit</i>
                                </button>
                                <button class="btn btn-icon btn-danger delete-schedule-btn" data-id="${schedule.id}">
                                    <i class="material-icons">delete</i>
                                </button>
                            </div>
                        </div>
                    `;
                } else if (jam.isIstirahat) {
                    html += `
                        <div class="schedule-cell schedule-rest">
                            <div class="schedule-subject">${jam.nama}</div>
                        </div>
                    `;
                } else {
                    html += `
                        <div class="schedule-cell schedule-empty" data-jam-id="${jam.id}" data-hari="${day}">
                            <span>Kosong</span>
                        </div>
                    `;
                }
            });
        });
        
        html += '</div>';
        
        return html;
    },
    
    // Show create form
    showCreateForm: function() {
        this.currentEditId = null;
        
        // Check if there are kelas and guru
        const kelas = DataManager.getData(DataManager.STORAGE_KEYS.KELAS);
        const guru = DataManager.getData(DataManager.STORAGE_KEYS.GURU);
        const jamConfig = DataManager.getActiveJamConfiguration();
        
        if (kelas.length === 0) {
            Utils.showNotification('Belum ada data kelas', 'error');
            return;
        }
        
        if (guru.length === 0) {
            Utils.showNotification('Belum ada data guru', 'error');
            return;
        }
        
        if (!jamConfig) {
            Utils.showNotification('Belum ada konfigurasi jam pelajaran', 'error');
            return;
        }
        
        const modal = Utils.showModal('jadwalFormTemplate', {}, {
            onSave: () => this.saveJadwal(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Reset form
            const form = modal.querySelector('#jadwalForm');
            if (form) form.reset();
            
            // Populate options
            this.populateJadwalFormOptions(modal);
            
            // Update form title
            const title = modal.querySelector('#jadwalFormTitle');
            if (title) {
                title.textContent = 'Tambah Jadwal';
            }
        }
    },
    
    // Show schedule form for specific cell
    showScheduleForm: function(kelasId, hari, jamId) {
        this.currentEditId = null;
        this.currentClassId = kelasId;
        this.currentDay = hari;
        
        // Check if there's already a schedule for this slot
        const existingSchedule = DataManager.getData(DataManager.STORAGE_KEYS.JADWAL).find(
            j => j.idKelas === kelasId && j.hari === hari && j.idJamPelajaran === jamId
        );
        
        const modal = Utils.showModal('jadwalFormTemplate', existingSchedule || {}, {
            onSave: () => this.saveJadwal(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Populate options
            this.populateJadwalFormOptions(modal);
            
            // Set form values
            const form = modal.querySelector('#jadwalForm');
            if (form) {
                form.kelasSelector.value = kelasId;
                form.hariSelector.value = hari;
                form.jamSelector.value = jamId;
            }
            
            // Update form title
            const title = modal.querySelector('#jadwalFormTitle');
            if (title) {
                title.textContent = existingSchedule ? 'Edit Jadwal' : 'Tambah Jadwal';
            }
        }
    },
    
    // Populate jadwal form options
    populateJadwalFormOptions: function(modal) {
        // Populate kelas options
        const kelasSelect = modal.querySelector('#kelasSelector');
        if (kelasSelect) {
            kelasSelect.innerHTML = KelasManager.getKelasOptions();
            if (this.currentClassId) {
                kelasSelect.value = this.currentClassId;
            }
        }
        
        // Populate guru options
        const guruSelect = modal.querySelector('#guruSelector');
        if (guruSelect) {
            guruSelect.innerHTML = GuruManager.getGuruOptions();
        }
        
        // Populate hari options
        const hariSelect = modal.querySelector('#hariSelector');
        if (hariSelect) {
            const jamConfig = DataManager.getActiveJamConfiguration();
            if (jamConfig && jamConfig.hari) {
                const options = jamConfig.hari.map(hari => 
                    `<option value="${hari}" ${hari === this.currentDay ? 'selected' : ''}>${hari}</option>`
                ).join('');
                hariSelect.innerHTML = options;
            }
        }
        
        // Populate jam options
        const jamSelect = modal.querySelector('#jamSelector');
        if (jamSelect) {
            jamSelect.innerHTML = JamManager.getJamOptions();
        }
        
        // Handle guru selection to populate mata pelajaran
        if (guruSelect) {
            guruSelect.addEventListener('change', () => {
                this.populateMataPelajaranOptions(modal, guruSelect.value);
            });
            
            // Initial populate if guru is selected
            if (guruSelect.value) {
                this.populateMataPelajaranOptions(modal, guruSelect.value);
            }
        }
    },
    
    // Populate mata pelajaran options
    populateMataPelajaranOptions: function(modal, guruId) {
        const mpSelect = modal.querySelector('#mataPelajaranSelector');
        if (!mpSelect) return;
        
        // Get all unique mata pelajaran from all teachers
        const allGuru = DataManager.getData(DataManager.STORAGE_KEYS.GURU);
        const allMataPelajaran = new Set();
        
        allGuru.forEach(guru => {
            if (guru.mataPelajaran && Array.isArray(guru.mataPelajaran)) {
                guru.mataPelajaran.forEach(mp => {
                    allMataPelajaran.add(mp);
                });
            }
        });
        
        // Create options
        let options = ['<option value="">Pilih Mata Pelajaran</option>'];
        Array.from(allMataPelajaran).sort().forEach(mp => {
            options.push(`<option value="${mp}">${mp}</option>`);
        });
        
        mpSelect.innerHTML = options.join('');
    },
    
    // Save jadwal
    saveJadwal: function() {
        const form = document.getElementById('jadwalForm');
        if (!form) return;
        
        // Validate form
        if (!Utils.validateForm(form)) {
            Utils.showNotification('Harap lengkapi semua field yang wajib diisi', 'error');
            return;
        }
        
        // Get form data
        const jadwalData = {
            idKelas: form.kelasSelector.value,
            idGuru: form.guruSelector.value,
            idJamPelajaran: form.jamSelector.value,
            hari: form.hariSelector.value,
            mataPelajaran: form.mataPelajaranSelector.value,
            ruangan: form.ruangan.value.trim() || null
        };
        
        // Validate schedule conflict
        const conflictCheck = DataManager.validateScheduleConflict({
            ...jadwalData,
            id: this.currentEditId
        });
        
        if (conflictCheck.hasConflict) {
            Utils.showNotification(conflictCheck.message, 'error');
            return;
        }
        
        // Save or update
        if (this.currentEditId) {
            // Update existing jadwal
            if (DataManager.update(DataManager.STORAGE_KEYS.JADWAL, this.currentEditId, jadwalData)) {
                Utils.showNotification('Jadwal berhasil diperbarui', 'success');
                Utils.closeModal();
                this.renderScheduleGrid();
            } else {
                Utils.showNotification('Gagal memperbarui jadwal', 'error');
            }
        } else {
            // Add new jadwal
            if (DataManager.add(DataManager.STORAGE_KEYS.JADWAL, jadwalData)) {
                Utils.showNotification('Jadwal berhasil ditambahkan', 'success');
                Utils.closeModal();
                this.renderScheduleGrid();
            } else {
                Utils.showNotification('Gagal menambahkan jadwal', 'error');
            }
        }
    },
    
    // Delete jadwal
    deleteJadwal: function(id) {
        const jadwal = DataManager.getById(DataManager.STORAGE_KEYS.JADWAL, id);
        if (!jadwal) {
            Utils.showNotification('Jadwal tidak ditemukan', 'error');
            return;
        }
        
        // Confirm deletion
        Utils.confirm(
            `Apakah Anda yakin ingin menghapus jadwal "${jadwal.mataPelajaran}" pada hari ${jadwal.hari}?`,
            () => {
                if (DataManager.delete(DataManager.STORAGE_KEYS.JADWAL, id)) {
                    Utils.showNotification('Jadwal berhasil dihapus', 'success');
                    this.renderScheduleGrid();
                } else {
                    Utils.showNotification('Gagal menghapus jadwal', 'error');
                }
            }
        );
    },
    
    // Export jadwal
    exportJadwal: function() {
        if (!this.currentClassId) {
            Utils.showNotification('Silakan pilih kelas terlebih dahulu', 'error');
            return;
        }
        
        const kelas = KelasManager.getKelasById(this.currentClassId);
        if (!kelas) {
            Utils.showNotification('Kelas tidak ditemukan', 'error');
            return;
        }
        
        const jadwal = DataManager.getScheduleByClass(this.currentClassId);
        const jamConfig = DataManager.getActiveJamConfiguration();
        
        if (!jamConfig) {
            Utils.showNotification('Konfigurasi jam tidak ditemukan', 'error');
            return;
        }
        
        // Create export data
        const exportData = {
            kelas: kelas,
            jamConfig: jamConfig,
            jadwal: jadwal,
            exportDate: new Date().toISOString()
        };
        
        // Create filename
        const className = kelas.tingkat ? `${kelas.tingkat} ${kelas.nama}` : kelas.nama;
        const filename = `jadwal_${className.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.json`;
        
        // Export data
        Utils.exportToJSON(exportData, filename);
        Utils.showNotification('Jadwal berhasil diekspor', 'success');
    },
    
    // Check for schedule conflicts
    checkScheduleConflicts: function() {
        const jadwal = DataManager.getData(DataManager.STORAGE_KEYS.JADWAL);
        const conflicts = [];
        
        for (let i = 0; i < jadwal.length; i++) {
            for (let j = i + 1; j < jadwal.length; j++) {
                const j1 = jadwal[i];
                const j2 = jadwal[j];
                
                // Check for same class, same day, same time
                if (j1.idKelas === j2.idKelas && 
                    j1.hari === j2.hari && 
                    j1.idJamPelajaran === j2.idJamPelajaran) {
                    conflicts.push({
                        type: 'class',
                        message: `Kelas memiliki jadwal ganda pada ${j1.hari}`,
                        jadwal1: j1,
                        jadwal2: j2
                    });
                }
                
                // Check for same teacher, same day, same time
                if (j1.idGuru === j2.idGuru && 
                    j1.hari === j2.hari && 
                    j1.idJamPelajaran === j2.idJamPelajaran) {
                    conflicts.push({
                        type: 'teacher',
                        message: `Guru mengajar di dua kelas pada waktu yang sama`,
                        jadwal1: j1,
                        jadwal2: j2
                    });
                }
            }
        }
        
        return conflicts;
    },
    
    // Show conflicts notification
    showConflictsNotification: function() {
        const conflicts = this.checkScheduleConflicts();
        
        if (conflicts.length > 0) {
            const notificationList = document.getElementById('notificationList');
            if (notificationList) {
                let html = '<div class="conflict-list">';
                
                conflicts.forEach(conflict => {
                    html += `
                        <div class="conflict-item">
                            <div class="conflict-type">${conflict.type === 'class' ? 'Kelas' : 'Guru'}</div>
                            <div class="conflict-message">${conflict.message}</div>
                        </div>
                    `;
                });
                
                html += '</div>';
                notificationList.innerHTML = html;
            }
        }
    }
};