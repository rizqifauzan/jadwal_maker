// Jadwal Generator management module
const JadwalGeneratorManager = {
    // Initialize jadwal generator manager
    init: function() {
        this.setupEventListeners();
    },
    
    // Setup event listeners
    setupEventListeners: function() {
        // Start generator button
        document.addEventListener('click', (e) => {
            if (e.target.closest('#startGeneratorBtn')) {
                this.startGenerator();
            }
        });
    },
    
    // Render jadwal generator page
    renderPage: function() {
        const pageContent = document.getElementById('pageContent');
        const template = document.getElementById('jadwalGeneratorTemplate');
        
        if (template) {
            pageContent.innerHTML = template.innerHTML;
        }
    },
    
    // Start generator
    startGenerator: function() {
        // Check prerequisites
        const kelas = DataManager.getData(DataManager.STORAGE_KEYS.KELAS);
        const guru = DataManager.getData(DataManager.STORAGE_KEYS.GURU);
        const jamConfig = DataManager.getActiveJamConfiguration();
        
        if (kelas.length === 0) {
            Utils.showNotification('Belum ada data kelas. Silakan tambahkan kelas terlebih dahulu.', 'error');
            return;
        }
        
        if (guru.length === 0) {
            Utils.showNotification('Belum ada data guru. Silakan tambahkan guru terlebih dahulu.', 'error');
            return;
        }
        
        if (!jamConfig) {
            Utils.showNotification('Belum ada konfigurasi jam pelajaran. Silakan setup jam pelajaran terlebih dahulu.', 'error');
            return;
        }
        
        Utils.showNotification('Generator jadwal akan segera tersedia!', 'info');
    }
};