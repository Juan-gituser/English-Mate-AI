/**
 * Register Page - English Mate AI
 * Sprint 07B - Task 02: Firebase Authentication Integration
 */
import { createInput, initInputInteractions } from '../../../components/input/input.js';
import { AuthService } from '../../../services/auth-service.js';

export function render(container) {
    if (!container) return;

    if (!document.getElementById('register-css')) {
        const link = document.createElement('link');
        link.id = 'register-css';
        link.rel = 'stylesheet';
        link.href = './src/pages/auth/register/register.css';
        document.head.appendChild(link);
    }

    container.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-header">
                    <h1 class="auth-title">Create Account</h1>
                    <p class="auth-subtitle">Start your English learning journey today</p>
                </div>
                <form id="register-form" class="auth-form" novalidate>
                    ${createInput({ id: 'fullname', label: 'Full Name', type: 'text', placeholder: 'John Doe' })}
                    ${createInput({ id: 'email', label: 'Email Address', type: 'email', placeholder: 'name@example.com' })}
                    ${createInput({ id: 'password', label: 'Password', type: 'password', placeholder: 'At least 8 characters' })}
                    ${createInput({ id: 'confirm-password', label: 'Confirm Password', type: 'password', placeholder: 'Repeat password' })}
                    <button type="submit" id="submit-btn" class="auth-btn">Sign Up</button>
                </form>
                <div class="auth-footer">
                    <p>Already have an account? <a href="#login">Sign in</a></p>
                </div>
            </div>
        </div>
    `;

    initInputInteractions();
    setupRegisterValidation();
}

function setupRegisterValidation() {
    const form = document.getElementById('register-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('fullname');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmInput = document.getElementById('confirm-password');
        const submitBtn = document.getElementById('submit-btn');

        let isValid = true;

        // Reset Error
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));

        // 1. Validasi Nama Wajib
        const nameVal = nameInput.value.trim();
        if (!nameVal) {
            setError('fullname', 'Full name is required');
            isValid = false;
        }

        // 2. Validasi Email Wajib & Format Valid
        const emailVal = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal) {
            setError('email', 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            setError('email', 'Invalid email format');
            isValid = false;
        }

        // 3. Validasi Password Minimal 8 Karakter
        const passwordVal = passwordInput.value;
        if (!passwordVal) {
            setError('password', 'Password is required');
            isValid = false;
        } else if (passwordVal.length < 8) {
            setError('password', 'Password must be at least 8 characters');
            isValid = false;
        }

        // 4. Validasi Konfirmasi Password Harus Sama
        const confirmVal = confirmInput.value;
        if (!confirmVal) {
            setError('confirm-password', 'Please confirm your password');
            isValid = false;
        } else if (confirmVal !== passwordVal) {
            setError('confirm-password', 'Passwords do not match');
            isValid = false;
        }

        if (!isValid) return;

        // Tampilkan State Loading & Panggil AuthService
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating account...';

        try {
            // Memanggil AuthService (Tidak mengakses Firebase langsung)
            await AuthService.register(emailVal, passwordVal);

            // Tampilkan Toast Sukses
            showToastMessage('Registrasi berhasil!');

            // Redirect ke halaman login setelah berhasil
            setTimeout(() => {
                window.location.hash = '#login';
            }, 1000);

        } catch (error) {
            console.error('Registration Error:', error.message);
            
            // Tangani error Firebase dan tampilkan ke pengguna
            let errorMessage = error.message;
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'Email is already registered.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email address.';
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'Password is too weak.';
            }

            setError('email', errorMessage);

            // Kembalikan tombol ke keadaan semula
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign Up';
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
    const link = document.getElementById('register-css');
    if (link) link.remove();
}