// src/components/layout/layout.js

export const LayoutHelper = {
    /**
     * Inisialisasi event listener dasar untuk layout
     */
    init: () => {
        const app = document.getElementById('app');
        const mainLayout = document.getElementById('main-layout');

        // Menutup sidebar otomatis jika pengguna mengklik area konten (main-layout) 
        // saat menggunakan tampilan mobile
        if (mainLayout) {
            mainLayout.addEventListener('click', () => {
                if (window.innerWidth <= 768 && app.classList.contains('sidebar-open')) {
                    LayoutHelper.closeSidebar();
                }
            });
        }
    },

    /**
     * Membuka/Menutup (Toggle) Sidebar (biasanya dipanggil dari tombol Hamburger di Navbar)
     */
    toggleSidebar: () => {
        const app = document.getElementById('app');
        if (app) app.classList.toggle('sidebar-open');
    },

    /**
     * Memaksa Sidebar Terbuka
     */
    openSidebar: () => {
        const app = document.getElementById('app');
        if (app) app.classList.add('sidebar-open');
    },

    /**
     * Memaksa Sidebar Tertutup
     */
    closeSidebar: () => {
        const app = document.getElementById('app');
        if (app) app.classList.remove('sidebar-open');
    }
};