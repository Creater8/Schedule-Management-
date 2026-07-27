// Authentication script

document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    
    if (path.includes('login.html')) {
        initLoginPage();
    } else if (path.includes('forgot-password.html')) {
        initForgotPasswordPage();
    }
});

function initLoginPage() {
    // Password toggle functionality
    const passwordToggle = document.getElementById('passwordToggle');
    const passwordInput = document.getElementById('password');
    
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', function(e) {
            e.preventDefault();
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
        });
    }
    
    // Form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Load Remember Me if exists
    const rememberCheckbox = document.getElementById('rememberMe');
    const employeeIdInput = document.getElementById('employeeId');
    
    if (rememberCheckbox && employeeIdInput) {
        const savedEmployeeId = localStorage.getItem('rememberedEmployeeId');
        if (savedEmployeeId) {
            employeeIdInput.value = savedEmployeeId;
            rememberCheckbox.checked = true;
        }
    }
}

function initForgotPasswordPage() {
    // Forgot password form submission
    const form = document.getElementById('loginForm');
    // Note: This will be updated when we create forgot-password.html
}

async function handleLogin(e) {
    e.preventDefault();
    
    const employeeId = document.getElementById('employeeId').value;
    const password = document.getElementById('password').value;
    const role = document.querySelector('input[name="role"]:checked').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validate inputs
    if (!employeeId || employeeId.trim() === '') {
        showAlert('Please enter Employee ID', 'error');
        return;
    }
    
    if (!password || password.trim() === '') {
        showAlert('Please enter Password', 'error');
        return;
    }
    
    try {
        // Show loading state
        const loginBtn = document.querySelector('.login-btn');
        const originalText = loginBtn.innerHTML;
        loginBtn.disabled = true;
        loginBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Logging in...';
        
        // Simulate API call - Replace with actual API endpoint
        // For now, we'll just store the credentials and redirect
        
        // Store user data in localStorage
        localStorage.setItem('userRole', role);
        localStorage.setItem('employeeId', employeeId);
        
        if (rememberMe) {
            localStorage.setItem('rememberedEmployeeId', employeeId);
        } else {
            localStorage.removeItem('rememberedEmployeeId');
        }
        
        // Simulate a small delay for API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Redirect based on role
        const redirectUrl = getRedirectUrl(role);
        window.location.href = redirectUrl;
        
    } catch (error) {
        console.error('Login error:', error);
        showAlert('Login failed. Please try again.', 'error');
        
        // Reset button
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.disabled = false;
        loginBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> LOGIN';
    }
}

async function handleForgotPassword(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    
    // Validate email
    if (!email || email.trim() === '') {
        showAlert('Please enter your email', 'error');
        return;
    }
    
    try {
        // Show loading state
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        showAlert('Password reset link has been sent to your email', 'success');
        
        // Redirect after success
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        
    } catch (error) {
        console.error('Forgot password error:', error);
        showAlert('Error processing your request', 'error');
        
        // Reset button
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Reset Link';
    }
}

function getRedirectUrl(role) {
    switch(role) {
        case 'admin':
            return '../admin/dashboard.html';
        case 'trainer':
            return '../trainer/index.html';
        case 'trainee':
            return '../trainee/index.html';
        case 'coordinator':
            return '../coordinator/index.html';
        default:
            return '../index.html';
    }
}

function showAlert(message, type = 'info') {
    // Create a simple alert notification
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 6px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-size: 14px;
        font-weight: 500;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    if (type === 'error') {
        alertDiv.style.background = '#fee';
        alertDiv.style.color = '#c33';
        alertDiv.style.border = '1px solid #fcc';
    } else if (type === 'success') {
        alertDiv.style.background = '#efe';
        alertDiv.style.color = '#3c3';
        alertDiv.style.border = '1px solid #cfc';
    } else {
        alertDiv.style.background = '#eef';
        alertDiv.style.color = '#33c';
        alertDiv.style.border = '1px solid #ccf';
    }
    
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);
    
    // Remove after 4 seconds
    setTimeout(() => {
        alertDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alertDiv.remove(), 300);
    }, 4000);
}
