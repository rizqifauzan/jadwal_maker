# Spesifikasi Teknis Aplikasi Jadwal Pelajaran

## Persyaratan Teknis

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Resolusi Minimum
- Desktop: 1024x768
- Tablet: 768x1024
- Mobile: 360x640

## Struktur File Detail

### HTML (index.html)
```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jadwal Pelajaran Maker</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap">
    <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="header-content">
            <div class="logo">
                <i class="material-icons">schedule</i>
                <h1>Jadwal Pelajaran Maker</h1>
            </div>
            <nav class="nav-desktop">
                <ul>
                    <li><a href="#dashboard" class="nav-link active" data-page="dashboard">Dashboard</a></li>
                    <li><a href="#guru" class="nav-link" data-page="guru">Guru</a></li>
                    <li><a href="#kelas" class="nav-link" data-page="kelas">Kelas</a></li>
                    <li><a href="#jam" class="nav-link" data-page="jam">Jam Pelajaran</a></li>
                    <li><a href="#jadwal" class="nav-link" data-page="jadwal">Jadwal</a></li>
                </ul>
            </nav>
            <button class="menu-toggle" id="menuToggle">
                <i class="material-icons">menu</i>
            </button>
        </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
        <!-- Page content will be dynamically loaded here -->
        <div id="pageContent"></div>
    </main>

    <!-- Bottom Navigation (Mobile) -->
    <nav class="nav-mobile">
        <a href="#dashboard" class="nav-link active" data-page="dashboard">
            <i class="material-icons">dashboard</i>
            <span>Dashboard</span>
        </a>
        <a href="#guru" class="nav-link" data-page="guru">
            <i class="material-icons">person</i>
            <span>Guru</span>
        </a>
        <a href="#kelas" class="nav-link" data-page="kelas">
            <i class="material-icons">class</i>
            <span>Kelas</span>
        </a>
        <a href="#more" class="nav-link" data-page="more">
            <i class="material-icons">more_horiz</i>
            <span>Lainnya</span>
        </a>
    </nav>

    <!-- Modal Container -->
    <div class="modal-container" id="modalContainer"></div>

    <!-- Scripts -->
    <script src="js/utils.js"></script>
    <script src="js/dataManager.js"></script>
    <script src="js/guruManager.js"></script>
    <script src="js/kelasManager.js"></script>
    <script src="js/jamManager.js"></script>
    <script src="js/jadwalManager.js"></script>
    <script src="js/app.js"></script>
</body>
</html>
```

### CSS Structure

#### css/style.css
```css
/* Global Styles */
:root {
    --primary-color: #2196F3;
    --secondary-color: #FFC107;
    --success-color: #4CAF50;
    --danger-color: #F44336;
    --warning-color: #FF9800;
    --info-color: #00BCD4;
    --text-primary: #212121;
    --text-secondary: #757575;
    --background: #F5F5F5;
    --surface: #FFFFFF;
    --border: #E0E0E0;
    --shadow: 0 2px 4px rgba(0,0,0,0.1);
    --shadow-lg: 0 4px 8px rgba(0,0,0,0.15);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Roboto', sans-serif;
    background-color: var(--background);
    color: var(--text-primary);
    line-height: 1.5;
}

/* Header Styles */
.header {
    background-color: var(--primary-color);
    color: white;
    padding: 0 16px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    box-shadow: var(--shadow);
}

.header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    height: 64px;
}

.logo {
    display: flex;
    align-items: center;
    gap: 8px;
}

.logo i {
    font-size: 24px;
}

.logo h1 {
    font-size: 20px;
    font-weight: 500;
}

/* Navigation */
.nav-desktop ul {
    display: flex;
    list-style: none;
    gap: 8px;
}

.nav-link {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    padding: 8px 16px;
    border-radius: 4px;
    transition: all 0.2s;
}

.nav-link:hover,
.nav-link.active {
    background-color: rgba(255, 255, 255, 0.2);
    color: white;
}

.menu-toggle {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    display: none;
}

/* Main Content */
.main-content {
    margin-top: 64px;
    padding: 16px;
    min-height: calc(100vh - 64px);
}

/* Mobile Navigation */
.nav-mobile {
    display: none;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: var(--surface);
    box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
    z-index: 1000;
}

.nav-mobile {
    display: flex;
    justify-content: space-around;
    padding: 8px 0;
}

.nav-mobile .nav-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: var(--text-secondary);
    text-decoration: none;
    padding: 4px;
    font-size: 12px;
    transition: color 0.2s;
}

.nav-mobile .nav-link i {
    font-size: 24px;
    margin-bottom: 4px;
}

.nav-mobile .nav-link.active {
    color: var(--primary-color);
}

/* Responsive */
@media (max-width: 768px) {
    .nav-desktop {
        display: none;
    }
    
    .menu-toggle {
        display: block;
    }
    
    .nav-mobile {
        display: flex;
    }
    
    .main-content {
        margin-bottom: 60px;
    }
}
```

#### css/components.css
```css
/* Card Component */
.card {
    background-color: var(--surface);
    border-radius: 8px;
    box-shadow: var(--shadow);
    padding: 16px;
    margin-bottom: 16px;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.card-title {
    font-size: 18px;
    font-weight: 500;
}

/* Button Styles */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 8px 16px;
    border: none;
    border-radius: 4px;
    font-family: inherit;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
}

.btn-primary {
    background-color: var(--primary-color);
    color: white;
}

.btn-primary:hover {
    background-color: #1976D2;
}

.btn-secondary {
    background-color: var(--secondary-color);
    color: var(--text-primary);
}

.btn-danger {
    background-color: var(--danger-color);
    color: white;
}

.btn-danger:hover {
    background-color: #D32F2F;
}

.btn-icon {
    padding: 8px;
    border-radius: 50%;
}

/* Form Styles */
.form-group {
    margin-bottom: 16px;
}

.form-label {
    display: block;
    margin-bottom: 4px;
    font-weight: 500;
}

.form-input {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid var(--border);
    border-radius: 4px;
    font-family: inherit;
    font-size: 14px;
}

.form-input:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.2);
}

/* Table Styles */
.table-container {
    overflow-x: auto;
}

.table {
    width: 100%;
    border-collapse: collapse;
}

.table th,
.table td {
    padding: 12px 16px;
    text-align: left;
    border-bottom: 1px solid var(--border);
}

.table th {
    background-color: #FAFAFA;
    font-weight: 500;
}

.table tr:hover {
    background-color: #F5F5F5;
}

/* Modal Styles */
.modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    padding: 16px;
}

.modal-content {
    background-color: var(--surface);
    border-radius: 8px;
    max-width: 500px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
}

.modal-header {
    padding: 16px;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-title {
    font-size: 18px;
    font-weight: 500;
}

.modal-close {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: var(--text-secondary);
}

.modal-body {
    padding: 16px;
}

.modal-footer {
    padding: 16px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: flex-end;
    gap: 8px;
}

/* Schedule Grid */
.schedule-grid {
    display: grid;
    grid-template-columns: 80px repeat(auto-fill, minmax(120px, 1fr));
    gap: 1px;
    background-color: var(--border);
    border: 1px solid var(--border);
    border-radius: 4px;
    overflow: hidden;
}

.schedule-cell {
    background-color: var(--surface);
    padding: 8px;
    min-height: 60px;
    font-size: 12px;
}

.schedule-header {
    background-color: #F5F5F5;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
}

.schedule-time {
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
}

.schedule-subject {
    font-weight: 500;
    margin-bottom: 4px;
}

.schedule-teacher {
    color: var(--text-secondary);
    font-size: 11px;
}

.schedule-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-secondary);
    background-color: #FAFAFA;
}

/* Responsive Schedule Grid */
@media (max-width: 768px) {
    .schedule-grid {
        grid-template-columns: 60px repeat(auto-fill, minmax(100px, 1fr));
        font-size: 11px;
    }
    
    .schedule-cell {
        padding: 4px;
        min-height: 50px;
    }
}

/* Utility Classes */
.text-center { text-align: center; }
.text-right { text-align: right; }
.text-muted { color: var(--text-secondary); }
.mb-0 { margin-bottom: 0; }
.mb-1 { margin-bottom: 8px; }
.mb-2 { margin-bottom: 16px; }
.mb-3 { margin-bottom: 24px; }
.mt-0 { margin-top: 0; }
.mt-1 { margin-top: 8px; }
.mt-2 { margin-top: 16px; }
.mt-3 { margin-top: 24px; }
.p-0 { padding: 0; }
.p-1 { padding: 8px; }
.p-2 { padding: 16px; }
.p-3 { padding: 24px; }
.d-flex { display: flex; }
.justify-content-between { justify-content: space-between; }
.align-items-center { align-items: center; }
.flex-column { flex-direction: column; }
```

## JavaScript Modules

### js/utils.js
```javascript
// Utility functions
const Utils = {
    // Generate unique ID
    generateId: function() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    // Format time
    formatTime: function(time) {
        const [hours, minutes] = time.split(':');
        return `${hours}:${minutes}`;
    },
    
    // Validate time format
    validateTimeFormat: function(time) {
        const regex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
        return regex.test(time);
    },
    
    // Sort array by property
    sortByProperty: function(arr, prop, direction = 'asc') {
        return arr.sort((a, b) => {
            if (direction === 'asc') {
                return a[prop] > b[prop] ? 1 : -1;
            } else {
                return a[prop] < b[prop] ? 1 : -1;
            }
        });
    },
    
    // Filter array by property
    filterByProperty: function(arr, prop, value) {
        return arr.filter(item => item[prop] === value);
    },
    
    // Show notification
    showNotification: function(message, type = 'info') {
        // Implementation for showing notification
        console.log(`${type}: ${message}`);
    },
    
    // Format date
    formatDate: function(date) {
        return new Date(date).toLocaleDateString('id-ID');
    },
    
    // Deep clone object
    deepClone: function(obj) {
        return JSON.parse(JSON.stringify(obj));
    },
    
    // Debounce function
    debounce: function(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }
};
```

### js/dataManager.js
```javascript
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
    }
};
```

## Implementasi Fitur

### 1. Routing System
Menggunakan hash-based routing untuk SPA (Single Page Application):

```javascript
// In app.js
const Router = {
    routes: {},
    
    addRoute: function(path, callback) {
        this.routes[path] = callback;
    },
    
    navigate: function(path) {
        window.location.hash = path;
    },
    
    init: function() {
        window.addEventListener('hashchange', () => {
            const path = window.location.hash.slice(1) || 'dashboard';
            if (this.routes[path]) {
                this.routes[path]();
            } else {
                this.routes['dashboard']();
            }
        });
        
        // Initial route
        const path = window.location.hash.slice(1) || 'dashboard';
        if (this.routes[path]) {
            this.routes[path]();
        }
    }
};
```

### 2. Component System
Menggunakan template-based component system:

```javascript
// Component helper functions
const Component = {
    render: function(templateId, data, containerId) {
        const template = document.getElementById(templateId);
        const container = document.getElementById(containerId);
        
        if (template && container) {
            const html = this.compileTemplate(template.innerHTML, data);
            container.innerHTML = html;
        }
    },
    
    compileTemplate: function(template, data) {
        // Simple template compilation
        return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
            return data[key] || '';
        });
    }
};
```

### 3. Validation System
Menggunakan form validation:

```javascript
const Validator = {
    rules: {
        required: (value) => value && value.trim() !== '',
        email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        time: (value) => Utils.validateTimeFormat(value)
    },
    
    validate: function(data, rules) {
        const errors = {};
        
        for (const field in rules) {
            const fieldRules = rules[field];
            const value = data[field];
            
            for (const rule of fieldRules) {
                if (typeof rule === 'string' && !this.rules[rule](value)) {
                    errors[field] = `${field} is invalid`;
                    break;
                } else if (typeof rule === 'function' && !rule(value)) {
                    errors[field] = `${field} is invalid`;
                    break;
                }
            }
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};
```

## Performance Optimizations

### 1. Lazy Loading
- Load components only when needed
- Use dynamic imports for large modules

### 2. Debouncing
- Debounce search inputs
- Debounce auto-save operations

### 3. Virtual Scrolling
- For large lists of data
- Implement virtual scrolling for tables

### 4. Caching
- Cache DOM queries
- Cache computed values

## Security Considerations

### 1. Input Validation
- Validate all user inputs
- Sanitize data before storing

### 2. XSS Prevention
- Escape HTML when rendering user data
- Use textContent instead of innerHTML when possible

### 3. Data Integrity
- Validate data structure when loading from localStorage
- Implement data migration for version updates

## Testing Strategy

### 1. Unit Testing
- Test utility functions
- Test data management functions
- Test validation functions

### 2. Integration Testing
- Test component interactions
- Test data flow between modules

### 3. Manual Testing
- Test user workflows
- Test responsive design
- Test browser compatibility

## Deployment

### 1. Build Process
- Minify CSS and JavaScript
- Optimize images
- Generate service worker for offline capability

### 2. Hosting
- Can be hosted on any static hosting service
- No server-side requirements
- Works offline after first load