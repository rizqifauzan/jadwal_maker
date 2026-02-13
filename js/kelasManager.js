// Kelas management module
const KelasManager = {
    currentEditId: null,
    currentPage: 1,
    itemsPerPage: 10,
    searchQuery: '',
    
    // Initialize kelas manager
    init: function() {
        this.setupEventListeners();
    },
    
    // Setup event listeners
    setupEventListeners: function() {
        // Add kelas button
        document.addEventListener('click', (e) => {
            if (e.target.closest('#addKelasBtn')) {
                this.showAddForm();
            }
        });
        
        // Save kelas form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#saveKelasForm')) {
                this.saveKelas();
            }
        });
        
        // Cancel kelas form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#cancelKelasForm')) {
                Utils.closeModal();
            }
        });
        
        // Close kelas form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#closeKelasForm')) {
                Utils.closeModal();
            }
        });
        
        // Search kelas
        document.addEventListener('input', (e) => {
            if (e.target.id === 'searchKelas') {
                this.searchQuery = e.target.value;
                this.currentPage = 1;
                this.renderKelasTable();
            }
        });
    },
    
    // Render kelas page
    renderPage: function() {
        const pageContent = document.getElementById('pageContent');
        const template = document.getElementById('kelasTemplate');
        
        if (template) {
            pageContent.innerHTML = template.innerHTML;
            this.renderKelasTable();
        }
    },
    
    // Render kelas table
    renderKelasTable: function() {
        const tbody = document.getElementById('kelasTableBody');
        if (!tbody) return;
        
        let kelas = DataManager.getData(DataManager.STORAGE_KEYS.KELAS);
        
        // Apply search filter
        if (this.searchQuery) {
            kelas = DataManager.search(
                DataManager.STORAGE_KEYS.KELAS, 
                this.searchQuery, 
                ['nama', 'tingkat', 'jurusan']
            );
        }
        
        // Sort by tingkat then nama
        kelas = Utils.sortByProperty(kelas, 'tingkat');
        kelas = Utils.sortByProperty(kelas, 'nama');
        
        // Calculate pagination
        const totalItems = kelas.length;
        const totalPages = Math.ceil(totalItems / this.itemsPerPage);
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const paginatedKelas = kelas.slice(startIndex, endIndex);
        
        // Clear table
        tbody.innerHTML = '';
        
        if (paginatedKelas.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-muted">
                        ${this.searchQuery ? 'Tidak ada kelas yang cocok dengan pencarian' : 'Belum ada data kelas'}
                    </td>
                </tr>
            `;
            return;
        }
        
        // Populate table
        paginatedKelas.forEach((kelas, index) => {
            const row = document.createElement('tr');
            const waliKelas = kelas.waliKelas ? this.getGuruName(kelas.waliKelas) : '-';
            
            row.innerHTML = `
                <td>${startIndex + index + 1}</td>
                <td>${kelas.nama}</td>
                <td>${kelas.tingkat || '-'}</td>
                <td>${kelas.jurusan || '-'}</td>
                <td>${waliKelas}</td>
                <td>
                    <button class="btn btn-icon btn-primary edit-btn" data-id="${kelas.id}">
                        <i class="material-icons">edit</i>
                    </button>
                    <button class="btn btn-icon btn-danger delete-btn" data-id="${kelas.id}">
                        <i class="material-icons">delete</i>
                    </button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        // Add event listeners to edit and delete buttons
        tbody.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                this.showEditForm(id);
            });
        });
        
        tbody.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                this.deleteKelas(id);
            });
        });
        
        // Render pagination if needed
        if (totalPages > 1) {
            this.renderPagination(totalPages);
        }
    },
    
    // Render pagination
    renderPagination: function(totalPages) {
        let paginationHtml = '<div class="pagination">';
        
        // Previous button
        if (this.currentPage > 1) {
            paginationHtml += `<button class="btn btn-secondary" data-page="${this.currentPage - 1}">Previous</button>`;
        }
        
        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            const activeClass = i === this.currentPage ? 'btn-primary' : 'btn-secondary';
            paginationHtml += `<button class="btn ${activeClass}" data-page="${i}">${i}</button>`;
        }
        
        // Next button
        if (this.currentPage < totalPages) {
            paginationHtml += `<button class="btn btn-secondary" data-page="${this.currentPage + 1}">Next</button>`;
        }
        
        paginationHtml += '</div>';
        
        // Find table container and add pagination
        const tableContainer = document.querySelector('.table-container');
        if (tableContainer) {
            // Remove existing pagination
            const existingPagination = tableContainer.querySelector('.pagination');
            if (existingPagination) {
                existingPagination.remove();
            }
            
            // Add new pagination
            tableContainer.insertAdjacentHTML('afterend', paginationHtml);
            
            // Add event listeners to pagination buttons
            tableContainer.nextElementSibling.querySelectorAll('button').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const page = parseInt(e.target.dataset.page);
                    if (page) {
                        this.currentPage = page;
                        this.renderKelasTable();
                    }
                });
            });
        }
    },
    
    // Show add form
    showAddForm: function() {
        this.currentEditId = null;
        
        const modal = Utils.showModal('kelasFormTemplate', {}, {
            onSave: () => this.saveKelas(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Reset form
            const form = modal.querySelector('#kelasForm');
            if (form) form.reset();
            
            // Populate wali kelas options
            this.populateWaliKelasOptions(modal);
            
            // Update form title
            const title = modal.querySelector('#kelasFormTitle');
            if (title) {
                title.textContent = 'Tambah Kelas';
            }
        }
    },
    
    // Show edit form
    showEditForm: function(id) {
        this.currentEditId = id;
        
        const kelas = DataManager.getById(DataManager.STORAGE_KEYS.KELAS, id);
        if (!kelas) {
            Utils.showNotification('Data kelas tidak ditemukan', 'error');
            return;
        }
        
        const modal = Utils.showModal('kelasFormTemplate', kelas, {
            onSave: () => this.saveKelas(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Update form title
            const title = modal.querySelector('#kelasFormTitle');
            if (title) {
                title.textContent = 'Edit Kelas';
            }
            
            // Populate wali kelas options
            this.populateWaliKelasOptions(modal, kelas.waliKelas);
        }
    },
    
    // Populate wali kelas options
    populateWaliKelasOptions: function(modal, selectedId = '') {
        const select = modal.querySelector('#kelasWaliKelas');
        if (!select) return;
        
        select.innerHTML = '<option value="">Pilih Wali Kelas</option>';
        
        const guru = DataManager.getData(DataManager.STORAGE_KEYS.GURU);
        Utils.sortByProperty(guru, 'nama').forEach(g => {
            const option = document.createElement('option');
            option.value = g.id;
            option.textContent = g.nama;
            if (g.id === selectedId) {
                option.selected = true;
            }
            select.appendChild(option);
        });
    },
    
    // Save kelas
    saveKelas: function() {
        const form = document.getElementById('kelasForm');
        if (!form) return;
        
        // Validate form
        if (!Utils.validateForm(form)) {
            Utils.showNotification('Harap lengkapi semua field yang wajib diisi', 'error');
            return;
        }
        
        // Get form data
        const kelasData = {
            nama: form.kelasNama.value.trim(),
            tingkat: form.kelasTingkat.value,
            jurusan: form.kelasJurusan.value || null,
            waliKelas: form.kelasWaliKelas.value || null,
            kapasitas: form.kelasKapasitas.value ? parseInt(form.kelasKapasitas.value) : null
        };
        
        // Check for duplicate name (except when editing)
        const kelas = DataManager.getData(DataManager.STORAGE_KEYS.KELAS);
        const duplicate = kelas.find(k => 
            k.nama.toLowerCase() === kelasData.nama.toLowerCase() && 
            k.id !== this.currentEditId
        );
        
        if (duplicate) {
            Utils.showNotification('Nama kelas sudah digunakan', 'error');
            return;
        }
        
        // Save or update
        if (this.currentEditId) {
            // Update existing kelas
            if (DataManager.update(DataManager.STORAGE_KEYS.KELAS, this.currentEditId, kelasData)) {
                Utils.showNotification('Data kelas berhasil diperbarui', 'success');
                Utils.closeModal();
                this.renderKelasTable();
            } else {
                Utils.showNotification('Gagal memperbarui data kelas', 'error');
            }
        } else {
            // Add new kelas
            if (DataManager.add(DataManager.STORAGE_KEYS.KELAS, kelasData)) {
                Utils.showNotification('Kelas berhasil ditambahkan', 'success');
                Utils.closeModal();
                this.renderKelasTable();
            } else {
                Utils.showNotification('Gagal menambahkan kelas', 'error');
            }
        }
    },
    
    // Delete kelas
    deleteKelas: function(id) {
        const kelas = DataManager.getById(DataManager.STORAGE_KEYS.KELAS, id);
        if (!kelas) {
            Utils.showNotification('Data kelas tidak ditemukan', 'error');
            return;
        }
        
        // Check if kelas is used in any schedule
        const jadwal = DataManager.getScheduleByClass(id);
        if (jadwal.length > 0) {
            Utils.showNotification(`Kelas tidak dapat dihapus karena masih ada ${jadwal.length} jadwal untuk kelas ini`, 'error');
            return;
        }
        
        // Confirm deletion
        Utils.confirm(
            `Apakah Anda yakin ingin menghapus kelas "${kelas.nama}"?`,
            () => {
                if (DataManager.delete(DataManager.STORAGE_KEYS.KELAS, id)) {
                    Utils.showNotification('Kelas berhasil dihapus', 'success');
                    this.renderKelasTable();
                } else {
                    Utils.showNotification('Gagal menghapus kelas', 'error');
                }
            }
        );
    },
    
    // Get kelas options for select
    getKelasOptions: function() {
        const kelas = DataManager.getData(DataManager.STORAGE_KEYS.KELAS);
        const options = ['<option value="">Pilih Kelas</option>'];
        
        Utils.sortByProperty(kelas, 'tingkat');
        Utils.sortByProperty(kelas, 'nama').forEach(k => {
            const text = k.tingkat ? `${k.tingkat} ${k.nama}` : k.nama;
            options.push(`<option value="${k.id}">${text}</option>`);
        });
        
        return options.join('');
    },
    
    // Get kelas by ID
    getKelasById: function(id) {
        return DataManager.getById(DataManager.STORAGE_KEYS.KELAS, id);
    },
    
    // Get guru name by ID
    getGuruName: function(id) {
        const guru = DataManager.getById(DataManager.STORAGE_KEYS.GURU, id);
        return guru ? guru.nama : '-';
    }
};