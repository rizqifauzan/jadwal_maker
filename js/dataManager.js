// Data management using localStorage
const DataManager = {
    // Storage keys
    STORAGE_KEYS: {
        GURU: 'jadwal_guru',
        KELAS: 'jadwal_kelas',
        JAM: 'jadwal_jam',
        JADWAL: 'jadwal_jadwal',
        SETTINGS: 'jadwal_settings'
    },
    
    // Get data from localStorage
    getData: function(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error(`Error getting data for key ${key}:`, error);
            return [];
        }
    },
    
    // Save data to localStorage
    saveData: function(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error(`Error saving data for key ${key}:`, error);
            Utils.showNotification('Gagal menyimpan data', 'error');
            return false;
        }
    },
    
    // Get all data
    getAllData: function() {
        return {
            guru: this.getData(this.STORAGE_KEYS.GURU),
            kelas: this.getData(this.STORAGE_KEYS.KELAS),
            jam: this.getData(this.STORAGE_KEYS.JAM),
            jadwal: this.getData(this.STORAGE_KEYS.JADWAL),
            settings: this.getData(this.STORAGE_KEYS.SETTINGS)
        };
    },
    
    // Initialize with default data if empty
    initializeData: function() {
        const guru = this.getData(this.STORAGE_KEYS.GURU);
        const kelas = this.getData(this.STORAGE_KEYS.KELAS);
        const jam = this.getData(this.STORAGE_KEYS.JAM);
        const jadwal = this.getData(this.STORAGE_KEYS.JADWAL);
        
        if (guru.length === 0) {
            this.saveData(this.STORAGE_KEYS.GURU, []);
        }
        
        if (kelas.length === 0) {
            this.saveData(this.STORAGE_KEYS.KELAS, []);
        }
        
        if (jam.length === 0) {
            // Create default jam configuration
            const defaultJam = [{
                id: Utils.generateId(),
                nama: "Jam Pelajaran Reguler",
                hari: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
                jamPelajaran: [
                    { id: Utils.generateId(), nama: "Jam 1", waktuMulai: "07:00", waktuSelesai: "07:45", isIstirahat: false },
                    { id: Utils.generateId(), nama: "Jam 2", waktuMulai: "07:45", waktuSelesai: "08:30", isIstirahat: false },
                    { id: Utils.generateId(), nama: "Jam 3", waktuMulai: "08:30", waktuSelesai: "09:15", isIstirahat: false },
                    { id: Utils.generateId(), nama: "Istirahat", waktuMulai: "09:15", waktuSelesai: "09:30", isIstirahat: true },
                    { id: Utils.generateId(), nama: "Jam 4", waktuMulai: "09:30", waktuSelesai: "10:15", isIstirahat: false },
                    { id: Utils.generateId(), nama: "Jam 5", waktuMulai: "10:15", waktuSelesai: "11:00", isIstirahat: false },
                    { id: Utils.generateId(), nama: "Istirahat", waktuMulai: "11:00", waktuSelesai: "11:15", isIstirahat: true },
                    { id: Utils.generateId(), nama: "Jam 6", waktuMulai: "11:15", waktuSelesai: "12:00", isIstirahat: false }
                ]
            }];
            this.saveData(this.STORAGE_KEYS.JAM, defaultJam);
        }
        
        if (jadwal.length === 0) {
            this.saveData(this.STORAGE_KEYS.JADWAL, []);
        }
        
        if (localStorage.getItem(this.STORAGE_KEYS.SETTINGS) === null) {
            const defaultSettings = {
                sekolah: {
                    nama: "Sekolah",
                    alamat: "",
                    telepon: ""
                },
                pengaturan: {
                    hariAktif: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"],
                    jamMulai: "07:00",
                    jamSelesai: "12:00"
                }
            };
            this.saveData(this.STORAGE_KEYS.SETTINGS, defaultSettings);
        }
    },
    
    // Export data to JSON
    exportData: function() {
        return JSON.stringify(this.getAllData());
    },
    
    // Import data from JSON
    importData: function(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            
            if (data.guru) this.saveData(this.STORAGE_KEYS.GURU, data.guru);
            if (data.kelas) this.saveData(this.STORAGE_KEYS.KELAS, data.kelas);
            if (data.jam) this.saveData(this.STORAGE_KEYS.JAM, data.jam);
            if (data.jadwal) this.saveData(this.STORAGE_KEYS.JADWAL, data.jadwal);
            if (data.settings) this.saveData(this.STORAGE_KEYS.SETTINGS, data.settings);
            
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            Utils.showNotification('Gagal mengimpor data', 'error');
            return false;
        }
    },
    
    // Clear all data
    clearAllData: function() {
        localStorage.removeItem(this.STORAGE_KEYS.GURU);
        localStorage.removeItem(this.STORAGE_KEYS.KELAS);
        localStorage.removeItem(this.STORAGE_KEYS.JAM);
        localStorage.removeItem(this.STORAGE_KEYS.JADWAL);
        localStorage.removeItem(this.STORAGE_KEYS.SETTINGS);
        Utils.showNotification('Semua data telah dihapus', 'success');
    },
    
    // Backup data
    backupData: function() {
        const data = this.getAllData();
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `jadwal_backup_${timestamp}.json`;
        Utils.exportToJSON(data, filename);
        Utils.showNotification('Backup berhasil dibuat', 'success');
    },
    
    // Restore data
    restoreData: function() {
        Utils.importFromJSON((data) => {
            if (this.importData(JSON.stringify(data))) {
                Utils.showNotification('Data berhasil dipulihkan', 'success');
                // Reload the page to refresh all data
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
            }
        });
    },
    
    // Get data by ID
    getById: function(key, id) {
        const data = this.getData(key);
        return data.find(item => item.id === id);
    },
    
    // Add new item
    add: function(key, item) {
        const data = this.getData(key);
        item.id = Utils.generateId();
        data.push(item);
        return this.saveData(key, data);
    },
    
    // Update item
    update: function(key, id, updatedItem) {
        const data = this.getData(key);
        const index = data.findIndex(item => item.id === id);
        
        if (index !== -1) {
            data[index] = { ...data[index], ...updatedItem };
            return this.saveData(key, data);
        }
        
        return false;
    },
    
    // Delete item
    delete: function(key, id) {
        const data = this.getData(key);
        const filteredData = data.filter(item => item.id !== id);
        return this.saveData(key, filteredData);
    },
    
    // Search data
    search: function(key, query, fields) {
        const data = this.getData(key);
        const lowerQuery = query.toLowerCase();
        
        return data.filter(item => {
            return fields.some(field => {
                const value = item[field];
                return value && value.toString().toLowerCase().includes(lowerQuery);
            });
        });
    },
    
    // Get statistics
    getStatistics: function() {
        const guru = this.getData(this.STORAGE_KEYS.GURU);
        const kelas = this.getData(this.STORAGE_KEYS.KELAS);
        const jadwal = this.getData(this.STORAGE_KEYS.JADWAL);
        const jam = this.getData(this.STORAGE_KEYS.JAM);
        
        return {
            totalGuru: guru.length,
            totalKelas: kelas.length,
            totalJadwal: jadwal.length,
            totalJamKonfigurasi: jam.length
        };
    },
    
    // Validate schedule conflicts
    validateScheduleConflict: function(newSchedule) {
        const jadwal = this.getData(this.STORAGE_KEYS.JADWAL);
        
        // Check for conflicts with existing schedules
        for (const existing of jadwal) {
            // Skip if it's the same schedule (for updates)
            if (existing.id === newSchedule.id) continue;
            
            // Check if same day, same class, and same time
            if (existing.hari === newSchedule.hari && 
                existing.idKelas === newSchedule.idKelas && 
                existing.idJamPelajaran === newSchedule.idJamPelajaran) {
                return {
                    hasConflict: true,
                    type: 'class',
                    message: `Kelas sudah memiliki jadwal pada jam ini`
                };
            }
            
            // Check if same teacher is teaching at the same time
            if (existing.hari === newSchedule.hari && 
                existing.idGuru === newSchedule.idGuru && 
                existing.idJamPelajaran === newSchedule.idJamPelajaran) {
                return {
                    hasConflict: true,
                    type: 'teacher',
                    message: `Guru sudah mengajar pada jam ini di kelas lain`
                };
            }
        }
        
        return { hasConflict: false };
    },
    
    // Get schedule by class
    getScheduleByClass: function(classId) {
        const jadwal = this.getData(this.STORAGE_KEYS.JADWAL);
        return jadwal.filter(item => item.idKelas === classId);
    },
    
    // Get schedule by teacher
    getScheduleByTeacher: function(teacherId) {
        const jadwal = this.getData(this.STORAGE_KEYS.JADWAL);
        return jadwal.filter(item => item.idGuru === teacherId);
    },
    
    // Get schedule by day
    getScheduleByDay: function(day) {
        const jadwal = this.getData(this.STORAGE_KEYS.JADWAL);
        return jadwal.filter(item => item.hari === day);
    },
    
    // Get active jam configuration
    getActiveJamConfiguration: function() {
        const jam = this.getData(this.STORAGE_KEYS.JAM);
        return jam.length > 0 ? jam[0] : null;
    }
};