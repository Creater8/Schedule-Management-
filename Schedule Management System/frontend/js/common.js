// Common utility functions

class CommonUtils {
    // Authentication functions
    static isAuthenticated() {
        return localStorage.getItem(Config.STORAGE.TOKEN) !== null;
    }

    static getUser() {
        const user = localStorage.getItem(Config.STORAGE.USER);
        return user ? JSON.parse(user) : null;
    }

    static setUser(user) {
        localStorage.setItem(Config.STORAGE.USER, JSON.stringify(user));
    }

    static getToken() {
        return localStorage.getItem(Config.STORAGE.TOKEN);
    }

    static setToken(token) {
        localStorage.setItem(Config.STORAGE.TOKEN, token);
    }

    static getUserRole() {
        return localStorage.getItem(Config.STORAGE.ROLE);
    }

    static setUserRole(role) {
        localStorage.setItem(Config.STORAGE.ROLE, role);
    }

    static logout() {
        localStorage.removeItem(Config.STORAGE.USER);
        localStorage.removeItem(Config.STORAGE.TOKEN);
        localStorage.removeItem(Config.STORAGE.ROLE);
        window.location.href = '../auth/login.html';
    }

    // API request functions
    static async makeRequest(endpoint, method = 'GET', data = null) {
        try {
            const options = {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.getToken()}`
                }
            };

            if (data && (method === 'POST' || method === 'PUT')) {
                options.body = JSON.stringify(data);
            }

            const response = await fetch(`${Config.API.BASE_URL}${endpoint}`, options);

            if (!response.ok) {
                if (response.status === 401) {
                    this.logout();
                }
                throw new Error(`API Error: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Request error:', error);
            throw error;
        }
    }

    // Loader functions
    static showLoader() {
        const loader = document.getElementById('page-loader');
        if (loader) {
            loader.style.display = 'flex';
        }
    }

    static hideLoader() {
        const loader = document.getElementById('page-loader');
        if (loader) {
            loader.style.display = 'none';
        }
    }

    // Alert functions
    static showAlert(message, type = 'info', container = document.body) {
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} alert-dismissible fade show`;
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        container.insertBefore(alert, container.firstChild);

        // Auto-dismiss after 5 seconds
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }

    // Form validation
    static validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    static validatePassword(password) {
        return password.length >= 8;
    }

    static validatePhoneNumber(phone) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        return phoneRegex.test(phone);
    }

    // String utilities
    static capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    static truncateString(string, length) {
        if (string.length > length) {
            return string.substring(0, length) + '...';
        }
        return string;
    }

    // Date utilities
    static formatDate(date, format = Config.DATE_FORMAT.SHORT) {
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');

        switch (format) {
            case Config.DATE_FORMAT.SHORT:
                return `${day}/${month}/${year}`;
            case Config.DATE_FORMAT.TIME:
                return `${hours}:${minutes}`;
            case Config.DATE_FORMAT.DATETIME:
                return `${day}/${month}/${year} ${hours}:${minutes}`;
            default:
                return d.toString();
        }
    }

    // Data conversion
    static csvToArray(str) {
        const arr = [];
        let quote = false;
        for (let row = 0, col = 0, c = 0; c < str.length; c++) {
            let cc = str[c], nc = str[c + 1];
            arr[row] = arr[row] || [];
            arr[row][col] = arr[row][col] || '';

            if (cc == '"') quote = !quote;
            else if (cc == ',' && !quote) arr[row][++col] = '';
            else arr[row][col] += cc;
        }
        return arr;
    }

    // Local storage utilities
    static setLocalStorage(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    static getLocalStorage(key) {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    }

    static removeLocalStorage(key) {
        localStorage.removeItem(key);
    }

    static clearLocalStorage() {
        localStorage.clear();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!CommonUtils.isAuthenticated() && !window.location.pathname.includes('auth')) {
        window.location.href = '../auth/login.html';
    }

    // Load components
    CommonUtils.loadComponent('navbar', '#navbar');
    CommonUtils.loadComponent('sidebar', '#sidebar');
    CommonUtils.loadComponent('footer', '#footer');
    CommonUtils.loadComponent('loader', '#loader');
});

CommonUtils.loadComponent = async function(componentName, selector) {
    try {
        const response = await fetch(`../components/${componentName}.html`);
        const html = await response.text();
        const element = document.querySelector(selector);
        if (element) {
            element.innerHTML = html;
        }
    } catch (error) {
        console.error(`Error loading component ${componentName}:`, error);
    }
};
