import { Utils } from '../../utils/utilities.js';

/**
 * Komponen Footer - English Mate AI
 * Bersifat modular menggunakan ES Module.
 */

export async function initFooter() {
    const container = document.getElementById('footer-container');
    if (!container) {
        console.warn('Container #footer-container tidak ditemukan di DOM.');
        return;
    }

    try {
        const response = await fetch(`./src/components/footer/footer.html?v=${new Date().getTime()}`);
        if (!response.ok) throw new Error('Gagal memuat template footer.');
        
        const html = await response.text();
        container.innerHTML = html;
    } catch (error) {
        console.error('Error saat inisialisasi Footer:', error);
    }
}