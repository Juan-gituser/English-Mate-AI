/**
 * Forgot Password Page - English Mate AI
 */
import { createInput, initInputInteractions } from '../../../components/input/input.js';

export function render(container) {
    if (!container) return;

    if (!document.getElementById('forgot-css')) {
        const link = document.createElement('link');
        link.id = 'forgot-css';
        link.rel = 'stylesheet';
        link.href = './src/pages/auth/forgot-password/forgot-password.css';
        document.head.appendChild(link);
    }

    container.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-header">
                    <h1 class="auth-title">Reset Password</h1>
                    <p class="auth-subtitle">Enter your email address to receive recovery instructions</p>
                </div>
                <form id="forgot-form" class="auth-form" novalidate>
                    ${createInput({ id: 'email', label: 'Email Address', type: 'email', placeholder: 'name@example.com' })}
                    <button type="submit" id="submit-btn" class="auth-btn">Send Reset Link</button>
                </form>
                <div class="auth-footer">
                    <p>Remember your password? <a href="#login">Sign in</a></p>
                </div>
            </div>
        </div>
    `;

    initInputInteractions();
    setupForgotValidation();
}

function setupForgotValidation() {
    const form = document.getElementById('forgot-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('email');
        const submitBtn = document.getElementById('submit-btn');

        let isValid = true;

        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));

        const emailVal = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailVal) {
            setError('email', 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            setError('email', 'Invalid email format');
            isValid = false;
        }

        if (isValid) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending link...';

            setTimeout(() => {
                alert('Password reset instructions sent! (Simulated UI)');
                window.location.hash = '#login';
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
    const link = document.getElementById('forgot-css');
    if (link) link.remove();
}