/**
 * Reusable Input Component & Helper - English Mate AI
 */

/**
 * Membuat template HTML untuk input field
 * @param {Object} options
 * @returns {string} HTML string
 */
export function createInput({ 
    id, 
    label = '', 
    type = 'text', 
    placeholder = '', 
    value = '', 
    error = '', 
    helperText = '',
    iconLeft = '',
    iconRight = ''
}) {
    const isPassword = type === 'password';
    const hasError = Boolean(error);
    const stateClass = hasError ? 'is-error' : '';

    return `
        <div class="input-group form-group ${stateClass}" id="${id}-group" data-input-container="${id}">
            ${label ? `<label class="input-label form-label" for="${id}">${label}</label>` : ''}
            <div class="input-wrapper">
                ${iconLeft ? `<span class="input-icon left">${iconLeft}</span>` : ''}
                <input 
                    type="${type}" 
                    id="${id}" 
                    name="${id}" 
                    class="input form-input ${hasError ? 'error' : ''} ${iconLeft ? 'has-icon-left' : ''} ${isPassword || iconRight ? 'has-icon-right' : ''}" 
                    placeholder="${placeholder}" 
                    value="${value}"
                />
                ${isPassword ? `
                    <button type="button" class="password-toggle-btn toggle-password input-icon right" data-toggle="${id}" aria-label="Toggle password visibility">
                        Show
                    </button>
                ` : (iconRight ? `<span class="input-icon right">${iconRight}</span>` : '')}
            </div>
            <span class="input-helper error-message" data-error="${id}">${error || helperText}</span>
        </div>
    `;
}

/**
 * Inisialisasi interaksi komponen input (Show/Hide Password)
 */
export function initInputInteractions() {
    const toggleButtons = document.querySelectorAll('.password-toggle-btn, .toggle-password');
    
    toggleButtons.forEach(btn => {
        // Cegah duplikasi event listener jika diinisialisasi berulang kali
        if (btn.dataset.initialized) return;
        btn.dataset.initialized = 'true';

        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-toggle');
            let inputEl = null;

            if (targetId) {
                inputEl = document.getElementById(targetId);
            } else {
                // Fallback ke elemen sebelumnya jika data-toggle tidak ada
                inputEl = btn.previousElementSibling;
            }

            if (inputEl && inputEl.tagName === 'INPUT') {
                const isPassword = inputEl.type === 'password';
                inputEl.type = isPassword ? 'text' : 'password';
                btn.textContent = isPassword ? 'Hide' : 'Show';
                btn.style.opacity = isPassword ? '0.7' : '1';
            }
        });
    });
}

/**
 * Helper object untuk manajemen state dan interaksi input
 */
export const InputHelper = {
    /**
     * Inisialisasi fitur Toggle Show/Hide Password
     */
    initPasswordToggle: () => {
        initInputInteractions();
    },

    /**
     * Mengatur status error/success pada input group
     * @param {string} groupId - ID dari elemen group (bisa ID input atau ID group berakhiran '-group')
     * @param {string} status - 'error' | 'success' | 'default'
     * @param {string} message - Pesan helper text / error yang baru (opsional)
     */
    setValidationState: (groupId, status, message = null) => {
        let group = document.getElementById(groupId);
        if (!group) {
            group = document.getElementById(`${groupId}-group`);
        }
        if (!group) return;

        // Reset state kelas
        group.classList.remove('is-error', 'is-success');
        const inputEl = group.querySelector('input');
        if (inputEl) inputEl.classList.remove('error');

        // Terapkan state baru
        if (status === 'error') {
            group.classList.add('is-error');
            if (inputEl) inputEl.classList.add('error');
        }
        if (status === 'success') {
            group.classList.add('is-success');
        }

        // Perbarui pesan teks jika disediakan
        if (message !== null) {
            const helperText = group.querySelector('.input-helper, .error-message');
            if (helperText) helperText.textContent = message;
        }
    }
};