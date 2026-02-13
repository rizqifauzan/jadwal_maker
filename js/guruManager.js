// Guru management module
const GuruManager = {
    currentEditId: null,
    currentPage: 1,
    itemsPerPage: 10,
    searchQuery: '',
    
    // Initialize guru manager
    init: function() {
        this.setupEventListeners();
    },
    
    // Setup event listeners
    setupEventListeners: function() {
        // Add guru button
        document.addEventListener('click', (e) => {
            if (e.target.closest('#addGuruBtn')) {
                this.showAddForm();
            }
        });
        
        // Save guru form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#saveGuruForm')) {
                this.saveGuru();
            }
        });
        
        // Cancel guru form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#cancelGuruForm')) {
                Utils.closeModal();
            }
        });
        
        // Close guru form
        document.addEventListener('click', (e) => {
            if (e.target.closest('#closeGuruForm')) {
                Utils.closeModal();
            }
        });
        
        // Add mata pelajaran
        document.addEventListener('click', (e) => {
            if (e.target.closest('#addMataPelajaran')) {
                this.addMataPelajaran();
            }
        });
        
        // Search guru
        document.addEventListener('input', (e) => {
            if (e.target.id === 'searchGuru') {
                this.searchQuery = e.target.value;
                this.currentPage = 1;
                this.renderGuruTable();
            }
        });
    },
    
    // Render guru page
    renderPage: function() {
        const pageContent = document.getElementById('pageContent');
        const template = document.getElementById('guruTemplate');
        
        if (template) {
            pageContent.innerHTML = template.innerHTML;
            this.renderGuruTable();
        }
    },
    
    // Render guru table
    renderGuruTable: function() {
        const tbody = document.getElementById('guruTableBody');
        if (!tbody) return;
        
        let guru = DataManager.getData(DataManager.STORAGE_KEYS.GURU);
        
        // Apply search filter
        if (this.searchQuery) {
            guru = DataManager.search(
                DataManager.STORAGE_KEYS.GURU, 
                this.searchQuery, 
                ['nama', 'nip', 'mataPelajaran']
            );
        }
        
        // Sort by name
        guru = Utils.sortByProperty(guru, 'nama');
        
        // Calculate pagination
        const totalItems = guru.length;
        const totalPages = Math.ceil(totalItems / this.itemsPerPage);
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const paginatedGuru = guru.slice(startIndex, endIndex);
        
        // Clear table
        tbody.innerHTML = '';
        
        if (paginatedGuru.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted">
                        ${this.searchQuery ? 'Tidak ada guru yang cocok dengan pencarian' : 'Belum ada data guru'}
                    </td>
                </tr>
            `;
            return;
        }
        
        // Populate table
        paginatedGuru.forEach((guru, index) => {
            const row = document.createElement('tr');
            const mataPelajaranText = Array.isArray(guru.mataPelajaran) 
                ? guru.mataPelajaran.join(', ') 
                : '';
            
            row.innerHTML = `
                <td>${startIndex + index + 1}</td>
                <td>${guru.nama}</td>
                <td>${guru.nip || '-'}</td>
                <td>${mataPelajaranText}</td>
                <td>
                    <button class="btn btn-icon btn-primary edit-btn" data-id="${guru.id}">
                        <i class="material-icons">edit</i>
                    </button>
                    <button class="btn btn-icon btn-danger delete-btn" data-id="${guru.id}">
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
                this.deleteGuru(id);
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
                        this.renderGuruTable();
                    }
                });
            });
        }
    },
    
    // Show add form
    showAddForm: function() {
        this.currentEditId = null;
        
        const modal = Utils.showModal('guruFormTemplate', {}, {
            onSave: () => this.saveGuru(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Reset form
            const form = modal.querySelector('#guruForm');
            if (form) form.reset();
            
            // Clear mata pelajaran list
            const mataPelajaranList = modal.querySelector('#mataPelajaranList');
            if (mataPelajaranList) {
                mataPelajaranList.innerHTML = '';
            }
            
            // Update form title
            const title = modal.querySelector('#guruFormTitle');
            if (title) {
                title.textContent = 'Tambah Guru';
            }
        }
    },
    
    // Show edit form
    showEditForm: function(id) {
        this.currentEditId = id;
        
        const guru = DataManager.getById(DataManager.STORAGE_KEYS.GURU, id);
        if (!guru) {
            Utils.showNotification('Data guru tidak ditemukan', 'error');
            return;
        }
        
        const modal = Utils.showModal('guruFormTemplate', guru, {
            onSave: () => this.saveGuru(),
            onCancel: () => Utils.closeModal()
        });
        
        if (modal) {
            // Update form title
            const title = modal.querySelector('#guruFormTitle');
            if (title) {
                title.textContent = 'Edit Guru';
            }
            
            // Populate mata pelajaran
            if (guru.mataPelajaran && Array.isArray(guru.mataPelajaran)) {
                const mataPelajaranList = modal.querySelector('#mataPelajaranList');
                if (mataPelajaranList) {
                    mataPelajaranList.innerHTML = '';
                    guru.mataPelajaran.forEach(mp => {
                        this.addMataPelajaranTag(mp, mataPelajaranList);
                    });
                }
            }
        }
    },
    
    // Add mata pelajaran
    addMataPelajaran: function() {
        const input = document.getElementById('guruMataPelajaran');
        const list = document.getElementById('mataPelajaranList');
        
        if (input && list) {
            const value = input.value.trim();
            if (value) {
                // Check if already exists
                const existingTags = list.querySelectorAll('.tag');
                let exists = false;
                
                existingTags.forEach(tag => {
                    const text = tag.textContent.replace('close', '').trim();
                    if (text === value) {
                        exists = true;
                    }
                });
                
                if (!exists) {
                    this.addMataPelajaranTag(value, list);
                    input.value = '';
                } else {
                    Utils.showNotification('Mata pelajaran sudah ditambahkan', 'warning');
                }
            }
        }
    },
    
    // Add mata pelajaran tag
    addMataPelajaranTag: function(text, container) {
        const tag = Utils.createTag(text, (tagElement) => {
            tagElement.remove();
        });
        
        container.appendChild(tag);
    },
    
    // Get mata pelajaran from form
    getMataPelajaranFromForm: function() {
        const list = document.querySelector('#mataPelajaranList');
        if (!list) return [];
        
        const tags = list.querySelectorAll('.tag');
        const mataPelajaran = [];
        
        tags.forEach(tag => {
            const text = tag.textContent.replace('close', '').trim();
            if (text) {
                mataPelajaran.push(text);
            }
        });
        
        return mataPelajaran;
    },
    
    // Save guru
    saveGuru: function() {
        const form = document.getElementById('guruForm');
        if (!form) return;
        
        // Validate form
        if (!Utils.validateForm(form)) {
            Utils.showNotification('Harap lengkapi semua field yang wajib diisi', 'error');
            return;
        }
        
        // Get form data
        const guruData = {
            nama: form.guruNama.value.trim(),
            nip: form.guruNIP.value.trim(),
            mataPelajaran: this.getMataPelajaranFromForm(),
            kontak: form.guruKontak.value.trim()
        };
        
        // Tidak perlu validasi mata pelajaran saat membuat guru
        // Guru bisa mengajar mata pelajaran apa saja saat membuat jadwal
        
        // Save or update
        if (this.currentEditId) {
            // Update existing guru
            if (DataManager.update(DataManager.STORAGE_KEYS.GURU, this.currentEditId, guruData)) {
                Utils.showNotification('Data guru berhasil diperbarui', 'success');
                Utils.closeModal();
                this.renderGuruTable();
            } else {
                Utils.showNotification('Gagal memperbarui data guru', 'error');
            }
        } else {
            // Add new guru
            if (DataManager.add(DataManager.STORAGE_KEYS.GURU, guruData)) {
                Utils.showNotification('Guru berhasil ditambahkan', 'success');
                Utils.closeModal();
                this.renderGuruTable();
            } else {
                Utils.showNotification('Gagal menambahkan guru', 'error');
            }
        }
    },
    
    // Delete guru
    deleteGuru: function(id) {
        const guru = DataManager.getById(DataManager.STORAGE_KEYS.GURU, id);
        if (!guru) {
            Utils.showNotification('Data guru tidak ditemukan', 'error');
            return;
        }
        
        // Check if guru is used in any schedule
        const jadwal = DataManager.getScheduleByTeacher(id);
        if (jadwal.length > 0) {
            Utils.showNotification(`Guru tidak dapat dihapus karena masih ada ${jadwal.length} jadwal yang menggunakan guru ini`, 'error');
            return;
        }
        
        // Confirm deletion
        Utils.confirm(
            `Apakah Anda yakin ingin menghapus guru "${guru.nama}"?`,
            () => {
                if (DataManager.delete(DataManager.STORAGE_KEYS.GURU, id)) {
                    Utils.showNotification('Guru berhasil dihapus', 'success');
                    this.renderGuruTable();
                } else {
                    Utils.showNotification('Gagal menghapus guru', 'error');
                }
            }
        );
    },
    
    // Get guru options for select
    getGuruOptions: function() {
        const guru = DataManager.getData(DataManager.STORAGE_KEYS.GURU);
        const options = ['<option value="">Pilih Guru</option>'];
        
        Utils.sortByProperty(guru, 'nama').forEach(g => {
            const text = g.nama;
            options.push(`<option value="${g.id}">${text}</option>`);
        });
        
        return options.join('');
    },
    
    // Get guru by ID
    getGuruById: function(id) {
        return DataManager.getById(DataManager.STORAGE_KEYS.GURU, id);
    }
};