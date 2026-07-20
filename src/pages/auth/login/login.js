/**
 * Login Page - English Mate AI
 * Sprint 07B - Task 03: Firebase Authentication Integration
 */
import { createInput, initInputInteractions } from '../../../components/input/input.js';
import { AuthService } from '../../../services/auth-service.js';

export function render(container) {
    if (!container) return;

    if (!document.getElementById('login-css')) {
        const link = document.createElement('link');
        link.id = 'login-css';
        link.rel = 'stylesheet';
        link.href = './src/pages/auth/login/login.css';
        document.head.appendChild(link);
    }

    container.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-header">
                    <h1 class="auth-title">Welcome Back</h1>
                    <p class="auth-subtitle">Sign in to continue your learning journey</p>
                </div>
                <form id="login-form" class="auth-form" novalidate>
                    ${createInput({ id: 'email', label: 'Email Address', type: 'email', placeholder: 'name@example.com' })}
                    ${createInput({ id: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password' })}
                    <div class="auth-options">
                        <a href="#forgot-password" class="forgot-link">Forgot password?</a>
                    </div>
                    <button type="submit" id="submit-btn" class="auth-btn">Sign In</button>
                </form>
                <div class="auth-footer">
                    <p>Don't have an account? <a href="#register">Sign up</a></p>
                </div>
            </div>
        </div>
    `;

    initInputInteractions();
    setupLoginValidation();
}

function setupLoginValidation() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const submitBtn = document.getElementById('submit-btn');

        let isValid = true;

        // Reset Error styles & messages
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));

        // 1. Validasi Email Wajib & Format Valid
        const emailVal = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal) {
            setError('email', 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            setError('email', 'Invalid email format');
            isValid = false;
        }

        // 2. Validasi Password Minimal 8 Karakter
        const passwordVal = passwordInput.value;
        if (!passwordVal) {
            setError('password', 'Password is required');
            isValid = false;
        } else if (passwordVal.length < 8) {
            setError('password', 'Password must be at least 8 characters');
            isValid = false;
        }

        if (!isValid) return;

        // Tampilkan State Loading & Panggil AuthService
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';

        try {
            // Memanggil AuthService.login (Tidak mengakses Firebase langsung)
            await AuthService.login(emailVal, passwordVal);

            // Tampilkan Toast Sukses
            showToastMessage('Selamat datang kembali!');

            // Redirect ke halaman dashboard
            setTimeout(() => {
                window.location.hash = '#dashboard';
            }, 1000);

        } catch (error) {
            console.error('Login Error:', error.message);
            
            // Tangani error Firebase dan tampilkan pesan yang mudah dipahami
            let errorMessage = 'Failed to sign in. Please check your credentials.';
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                errorMessage = 'Invalid email or password.';
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Access temporarily blocked due to too many failed login attempts. Try again later.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email address format.';
            }

            setError('password', errorMessage);

            // Kembalikan tombol ke keadaan semula
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign In';
        }
    });
}

function setError(id, message) {
    const input = document.getElementById(id);
    const errorEl = document.querySelector(`[data-error="${id}"]`);
    if (input) input.classList.add('error');
    if (errorEl) errorEl.textContent = message;
}

function showToastMessage(message) {
    if (window.showToast) {
        window.showToast(message);
    } else {
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message } }));
    }
}

export function destroy() {
    const link = document.getElementById('login-css');
    if (link) link.remove();
}