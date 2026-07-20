// src/components/button/button.js

export const ButtonHelper = {
    /**
     * Mengatur status loading pada tombol
     * @param {HTMLElement} buttonElement - Elemen tombol DOM
     * @param {boolean} isLoading - True untuk loading, False untuk selesai
     */
    setLoading: (buttonElement, isLoading) => {
        if (!buttonElement) return;

        if (isLoading) {
            buttonElement.classList.add('is-loading');
            buttonElement.setAttribute('disabled', 'true');
        } else {
            buttonElement.classList.remove('is-loading');
            buttonElement.removeAttribute('disabled');
        }
    }
};