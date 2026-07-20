/**
 * Login Page - English Mate AI
 */
import { createInput, initInputInteractions } from '../../../components/input/input.js';

export function render(container) {
    if (!container) return;

    // Muat CSS secara dinamis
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
                    ${createInput({ id: 'password', label: 'Password', type: 'password', placeholder: 'At least 8 characters' })}
                    <button type="submit" id="submit-btn" class="auth-btn">Sign In</button>
                </form>
                <div class="auth-footer">
                    <p>Don't have an account? <a href="#register">Sign up</a></p>
                    <p style="margin-top: 0.5rem;"><a href="#forgot-password">Forgot password?</a></p>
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

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const submitBtn = document.getElementById('submit-btn');

        let isValid = true;

        // Reset Error
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));

        // Validasi Email
        const emailVal = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal) {
            setError('email', 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            setError('email', 'Invalid email format');
            isValid = false;
        }

        // Validasi Password
        const passwordVal = passwordInput.value;
        if (!passwordVal) {
            setError('password', 'Password is required');
            isValid = false;
        } else if (passwordVal.length < 8) {
            setError('password', 'Password must be at least 8 characters');
            isValid = false;
        }

        if (isValid) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Signing in...';
            
            // Simulasi Proses Loading UI
            setTimeout(() => {
                alert('Login UI simulated successfully! Redirecting to Dashboard...');
                window.location.hash = '#dashboard';
            }, 1500);
        }
    });
}

function setError(id, message) {
    const input = document.getElementById(id);
    const errorEl = document.querySelector(`[data-error="${id}"]`);
    if (input) input.classList.add('error');
    if (errorEl) errorEl.textContent = message;
}

export function destroy() {
    const link = document.getElementById('login-css');
    if (link) link.remove();
}