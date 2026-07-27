// Configuration file for the application

const Config = {
    // API endpoints
    API: {
        BASE_URL: 'http://localhost:8000/api',
        ENDPOINTS: {
            AUTH: '/auth',
            USERS: '/users',
            SCHEDULES: '/schedules',
            TRAINERS: '/trainers',
            TRAINEES: '/trainees',
            REPORTS: '/reports',
            DASHBOARD: '/dashboard'
        }
    },

    // Application settings
    APP: {
        NAME: 'Schedule Management System',
        VERSION: '1.0.0',
        ENVIRONMENT: 'development'
    },

    // Storage keys
    STORAGE: {
        USER: 'sms_user',
        TOKEN: 'sms_token',
        ROLE: 'sms_role',
        PREFERENCES: 'sms_preferences'
    },

    // User roles
    ROLES: {
        ADMIN: 'admin',
        TRAINER: 'trainer',
        TRAINEE: 'trainee',
        COORDINATOR: 'coordinator'
    },

    // Pagination
    PAGINATION: {
        DEFAULT_PAGE_SIZE: 10,
        MAX_PAGE_SIZE: 100
    },

    // Timeout values (in milliseconds)
    TIMEOUT: {
        API_REQUEST: 30000,
        SESSION: 1800000  // 30 minutes
    },

    // Date formats
    DATE_FORMAT: {
        SHORT: 'DD/MM/YYYY',
        LONG: 'DD MMMM YYYY',
        TIME: 'HH:mm',
        DATETIME: 'DD/MM/YYYY HH:mm'
    },

    // Error codes
    ERROR_CODES: {
        UNAUTHORIZED: 401,
        FORBIDDEN: 403,
        NOT_FOUND: 404,
        SERVER_ERROR: 500,
        NETWORK_ERROR: 0
    },

    // Feature flags
    FEATURES: {
        ENABLE_NOTIFICATIONS: true,
        ENABLE_EXPORT: true,
        ENABLE_ADVANCED_REPORTS: true
    }
};

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Config;
}
