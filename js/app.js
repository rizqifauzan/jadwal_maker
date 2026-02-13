// Main application module
const App = {
    currentPage: 'dashboard',
    
    // Initialize application
    init: function() {
        // Initialize data manager
        DataManager.initializeData();
        
        // Initialize all managers
        GuruManager.init();
        KelasManager.init();
        JamManager.init();
        JadwalManager.init();
        
        // Setup routing
        this.setupRouting();
        
        // Setup navigation
        this.setupNavigation();
        
        // Setup mobile menu
        this.setupMobileMenu();
        
        // Load initial page
        this.navigateToPage('dashboard');
        
        // Setup global event listeners
        this.setupGlobalEventListeners();
        
        console.log('Jadwal Pelajaran Maker initialized');
    },
    
    // Setup routing
    setupRouting: function() {
        // Handle hash change
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.slice(1);
            if (hash) {
                this.navigateToPage(hash);
            }
        });
        
        // Handle initial hash
        const hash = window.location.hash.slice(1);
        if (hash) {
            this.navigateToPage(hash);
        }
    },
    
    // Setup navigation
    setupNavigation: function() {
        // Desktop navigation
        const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                this.navigateToPage(page);
            });
        });
        
        // Mobile navigation
        const mobileNavLinks = document.querySelectorAll('.nav-mobile .nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                
                // Handle "more" navigation
                if (page === 'more') {
                    this.showMoreMenu();
                } else {
                    this.navigateToPage(page);
                }
            });
        });
    },
    
    // Setup mobile menu
    setupMobileMenu: function() {
        const menuToggle = document.getElementById('menuToggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                // Toggle mobile menu (implementation depends on design)
                console.log('Mobile menu toggle clicked');
            });
        }
    },
    
    // Setup global event listeners
    setupGlobalEventListeners: function() {
        // Handle dashboard quick actions
        document.addEventListener('click', (e) => {
            if (e.target.closest('#addGuruBtn')) {
                this.navigateToPage('guru');
                setTimeout(() => {
                    GuruManager.showAddForm();
                }, 100);
            }
            
            if (e.target.closest('#addKelasBtn')) {
                this.navigateToPage('kelas');
                setTimeout(() => {
                    KelasManager.showAddForm();
                }, 100);
            }
            
        });
        
        // Handle keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S to save (prevent default browser save)
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                // Trigger save if there's an open modal with a save button
                const saveButton = document.querySelector('.modal .save-btn, #saveBtn');
                if (saveButton) {
                    saveButton.click();
                }
            }
            
            // Escape to close modal
            if (e.key === 'Escape') {
                const modal = document.querySelector('.modal');
                if (modal) {
                    Utils.closeModal();
                }
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', Utils.debounce(() => {
            // Re-render current page if needed for responsive design
            this.navigateToPage(this.currentPage);
        }, 300));
    },
    
    // Navigate to page
    navigateToPage: function(page) {
        // Update current page
        this.currentPage = page;
        
        // Update URL hash
        window.location.hash = page;
        
        // Update navigation active state
        this.updateNavigationActiveState(page);
        
        // Render page content
        this.renderPage(page);
    },
    
    // Update navigation active state
    updateNavigationActiveState: function(page) {
        // Update desktop navigation
        const desktopLinks = document.querySelectorAll('.nav-desktop .nav-link');
        desktopLinks.forEach(link => {
            if (link.dataset.page === page) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Update mobile navigation
        const mobileLinks = document.querySelectorAll('.nav-mobile .nav-link');
        mobileLinks.forEach(link => {
            if (link.dataset.page === page) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    },
    
    // Render page
    renderPage: function(page) {
        const pageContent = document.getElementById('pageContent');
        if (!pageContent) return;
        
        // Show loading state
        pageContent.innerHTML = `
            <div class="text-center p-3">
                <i class="material-icons spin">refresh</i>
                <p>Memuat...</p>
            </div>
        `;
        
        // Render specific page
        setTimeout(() => {
            switch (page) {
                case 'dashboard':
                    this.renderDashboard();
                    break;
                case 'guru':
                    GuruManager.renderPage();
                    break;
                case 'kelas':
                    KelasManager.renderPage();
                    break;
                case 'jam':
                    JamManager.renderPage();
                    break;
                case 'jadwal':
                    JadwalManager.renderPage();
                    break;
                case 'jadwal-grid':
                    JadwalManager.renderGridView();
                    break;
                case 'guru-mapel':
                    GuruMapelManager.render();
                    break;
                default:
                    this.render404();
            }
        }, 100);
    },
    
    // Render dashboard
    renderDashboard: function() {
        const pageContent = document.getElementById('pageContent');
        const template = document.getElementById('dashboardTemplate');
        
        if (template) {
            pageContent.innerHTML = template.innerHTML;
            this.updateDashboardStats();
        }
    },
    
    // Update dashboard statistics
    updateDashboardStats: function() {
        const stats = DataManager.getStatistics();
        
        // Update total guru
        const totalGuruElement = document.getElementById('totalGuru');
        if (totalGuruElement) {
            totalGuruElement.textContent = stats.totalGuru;
        }
        
        // Update total kelas
        const totalKelasElement = document.getElementById('totalKelas');
        if (totalKelasElement) {
            totalKelasElement.textContent = stats.totalKelas;
        }
    },
    
    // Render 404 page
    render404: function() {
        const pageContent = document.getElementById('pageContent');
        if (pageContent) {
            pageContent.innerHTML = `
                <div class="text-center p-3">
                    <h2>Halaman Tidak Ditemukan</h2>
                    <p>Halaman yang Anda cari tidak ada.</p>
                    <button class="btn btn-primary" onclick="App.navigateToPage('dashboard')">
                        Kembali ke Dashboard
                    </button>
                </div>
            `;
        }
    },
    
    // Show more menu (for mobile navigation)
    showMoreMenu: function() {
        const modal = Utils.createModal('moreMenuTemplate');
        if (!modal) {
            // Create modal manually if template doesn't exist
            const modalHtml = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 class="modal-title">Menu Lainnya</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="menu-list">
                            <a href="#jam" class="menu-item">
                                <i class="material-icons">schedule</i>
                                <span>Jam Pelajaran</span>
                            </a>
                            <a href="#settings" class="menu-item">
                                <i class="material-icons">settings</i>
                                <span>Pengaturan</span>
                            </a>
                            <a href="#about" class="menu-item">
                                <i class="material-icons">info</i>
                                <span>Tentang</span>
                            </a>
                        </div>
                    </div>
                </div>
            `;
            
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = modalHtml;
            
            const container = document.getElementById('modalContainer');
            container.innerHTML = '';
            container.appendChild(modal);
            
            // Add event listeners
            const closeButtons = modal.querySelectorAll('.modal-close');
            closeButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    Utils.closeModal();
                });
            });
            
            // Close on backdrop click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    Utils.closeModal();
                }
            });
            
            // Add menu item listeners
            const menuItems = modal.querySelectorAll('.menu-item');
            menuItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    const href = item.getAttribute('href');
                    const page = href.substring(1);
                    
                    Utils.closeModal();
                    
                    if (page === 'settings') {
                        this.showSettings();
                    } else if (page === 'about') {
                        this.showAbout();
                    } else {
                        this.navigateToPage(page);
                    }
                });
            });
        }
    },
    
    // Show settings
    showSettings: function() {
        const settings = DataManager.getData(DataManager.STORAGE_KEYS.SETTINGS);
        
        const modal = Utils.createModal('settingsTemplate', settings);
        if (!modal) {
            // Create modal manually if template doesn't exist
            const modalHtml = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 class="modal-title">Pengaturan</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="settingsForm">
                            <div class="form-group">
                                <label class="form-label">Nama Sekolah</label>
                                <input type="text" id="sekolahNama" class="form-input" value="${settings.sekolah ? settings.sekolah.nama : ''}">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Alamat Sekolah</label>
                                <input type="text" id="sekolahAlamat" class="form-input" value="${settings.sekolah ? settings.sekolah.alamat : ''}">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Telepon Sekolah</label>
                                <input type="text" id="sekolahTelepon" class="form-input" value="${settings.sekolah ? settings.sekolah.telepon : ''}">
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="Utils.closeModal()">Batal</button>
                        <button type="button" class="btn btn-primary" onclick="App.saveSettings()">Simpan</button>
                    </div>
                </div>
            `;
            
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = modalHtml;
            
            const container = document.getElementById('modalContainer');
            container.innerHTML = '';
            container.appendChild(modal);
            
            // Add event listeners
            const closeButtons = modal.querySelectorAll('.modal-close');
            closeButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    Utils.closeModal();
                });
            });
            
            // Close on backdrop click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    Utils.closeModal();
                }
            });
        }
    },
    
    // Save settings
    saveSettings: function() {
        const form = document.getElementById('settingsForm');
        if (!form) return;
        
        const settings = DataManager.getData(DataManager.STORAGE_KEYS.SETTINGS);
        
        settings.sekolah = {
            nama: form.sekolahNama.value.trim(),
            alamat: form.sekolahAlamat.value.trim(),
            telepon: form.sekolahTelepon.value.trim()
        };
        
        if (DataManager.saveData(DataManager.STORAGE_KEYS.SETTINGS, settings)) {
            Utils.showNotification('Pengaturan berhasil disimpan', 'success');
            Utils.closeModal();
        } else {
            Utils.showNotification('Gagal menyimpan pengaturan', 'error');
        }
    },
    
    // Show about
    showAbout: function() {
        const modalHtml = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">Tentang Aplikasi</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="about-content">
                        <h4>Jadwal Pelajaran Maker</h4>
                        <p>Versi 1.0.0</p>
                        <p>Aplikasi web untuk membuat jadwal pelajaran tanpa database.</p>
                        <p>Semua data disimpan di browser Anda.</p>
                        
                        <h5>Fitur:</h5>
                        <ul>
                            <li>Manajemen data guru</li>
                            <li>Manajemen data kelas</li>
                            <li>Konfigurasi jam pelajaran</li>
                            <li>Pembuatan jadwal pelajaran</li>
                            <li>Validasi jadwal untuk mencegah bentrok</li>
                            <li>Export data jadwal</li>
                        </ul>
                        
                        <h5>Teknologi:</h5>
                        <p>HTML5, CSS3, JavaScript (ES6+), localStorage</p>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-primary" onclick="Utils.closeModal()">Tutup</button>
                </div>
            </div>
        `;
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = modalHtml;
        
        const container = document.getElementById('modalContainer');
        container.innerHTML = '';
        container.appendChild(modal);
        
        // Add event listeners
        const closeButtons = modal.querySelectorAll('.modal-close');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                Utils.closeModal();
            });
        });
        
        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                Utils.closeModal();
            }
        });
    }
};

// Add CSS for spinning icon
const style = document.createElement('style');
style.textContent = `
    .spin {
        animation: spin 2s linear infinite;
        display: inline-block;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .menu-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    
    .menu-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: 4px;
        text-decoration: none;
        color: var(--text-primary);
        transition: background-color 0.2s;
    }
    
    .menu-item:hover {
        background-color: #F5F5F5;
    }
    
    .about-content h4 {
        margin-bottom: 8px;
    }
    
    .about-content h5 {
        margin-top: 16px;
        margin-bottom: 8px;
    }
    
    .about-content ul {
        margin-left: 20px;
        margin-bottom: 16px;
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});