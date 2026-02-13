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
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.padding = '12px 20px';
        notification.style.borderRadius = '4px';
        notification.style.color = 'white';
        notification.style.zIndex = '3000';
        notification.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
        
        // Set background color based on type
        switch (type) {
            case 'success':
                notification.style.backgroundColor = '#4CAF50';
                break;
            case 'error':
                notification.style.backgroundColor = '#F44336';
                break;
            case 'warning':
                notification.style.backgroundColor = '#FF9800';
                break;
            default:
                notification.style.backgroundColor = '#2196F3';
        }
        
        // Add to document
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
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
    },
    
    // Create modal
    createModal: function(templateId, data = {}) {
        const template = document.getElementById(templateId);
        if (!template) {
            console.error(`Template with id ${templateId} not found`);
            return null;
        }
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = template.innerHTML;
        
        // Apply data to template if provided
        if (data) {
            for (const key in data) {
                const elements = modal.querySelectorAll(`[data-${key}]`);
                elements.forEach(el => {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                        el.value = data[key];
                    } else {
                        el.textContent = data[key];
                    }
                });
            }
        }
        
        return modal;
    },
    
    // Show modal
    showModal: function(templateId, data = {}, callbacks = {}) {
        const modal = this.createModal(templateId, data);
        if (!modal) return null;
        
        const container = document.getElementById('modalContainer');
        container.innerHTML = '';
        container.appendChild(modal);
        
        // Add event listeners for close buttons
        const closeButtons = modal.querySelectorAll('.modal-close, .cancel-btn');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModal();
                if (callbacks.onCancel) callbacks.onCancel();
            });
        });
        
        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
                if (callbacks.onCancel) callbacks.onCancel();
            }
        });
        
        // Add save button listener if provided
        const saveButton = modal.querySelector('.save-btn, #saveBtn');
        if (saveButton && callbacks.onSave) {
            saveButton.addEventListener('click', () => {
                callbacks.onSave();
            });
        }
        
        return modal;
    },
    
    // Close modal
    closeModal: function() {
        const container = document.getElementById('modalContainer');
        container.innerHTML = '';
    },
    
    // Confirm dialog
    confirm: function(message, onConfirm, onCancel) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">Konfirmasi</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>${message}</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary cancel-btn">Batal</button>
                    <button class="btn btn-danger confirm-btn">Hapus</button>
                </div>
            </div>
        `;
        
        const container = document.getElementById('modalContainer');
        container.innerHTML = '';
        container.appendChild(modal);
        
        // Add event listeners
        const closeButtons = modal.querySelectorAll('.modal-close, .cancel-btn');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModal();
                if (onCancel) onCancel();
            });
        });
        
        const confirmButton = modal.querySelector('.confirm-btn');
        confirmButton.addEventListener('click', () => {
            this.closeModal();
            if (onConfirm) onConfirm();
        });
        
        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
                if (onCancel) onCancel();
            }
        });
    },
    
    // Get days of week
    getDaysOfWeek: function() {
        return ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
    },
    
    // Check if two time ranges overlap
    isTimeOverlap: function(start1, end1, start2, end2) {
        const s1 = this.timeToMinutes(start1);
        const e1 = this.timeToMinutes(end1);
        const s2 = this.timeToMinutes(start2);
        const e2 = this.timeToMinutes(end2);
        
        return (s1 < e2 && s2 < e1);
    },
    
    // Convert time string to minutes
    timeToMinutes: function(time) {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    },
    
    // Convert minutes to time string
    minutesToTime: function(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    },
    
    // Create tag element
    createTag: function(text, onRemove) {
        const tag = document.createElement('div');
        tag.className = 'tag';
        tag.innerHTML = `
            ${text}
            <i class="material-icons">close</i>
        `;
        
        const removeIcon = tag.querySelector('i');
        if (removeIcon && onRemove) {
            removeIcon.addEventListener('click', () => onRemove(tag));
        }
        
        return tag;
    },
    
    // Export data to JSON file
    exportToJSON: function(data, filename) {
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },
    
    // Import data from JSON file
    importFromJSON: function(callback) {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    if (callback) callback(data);
                } catch (error) {
                    Utils.showNotification('File JSON tidak valid', 'error');
                }
            };
            reader.readAsText(file);
        });
        
        input.click();
    },
    
    // Validate form
    validateForm: function(formElement) {
        const inputs = formElement.querySelectorAll('[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                isValid = false;
            } else {
                input.classList.remove('error');
            }
        });
        
        return isValid;
    }
};