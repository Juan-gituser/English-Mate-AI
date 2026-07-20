// src/app.js
import { initTheme } from './core/theme-manager.js';
import { initRouter } from './core/router.js';
import { initAuth } from './core/auth-manager.js';
import { initNavbar } from './components/navbar/navbar.js';
import { initSidebar, SidebarHelper } from './components/sidebar/sidebar.js';
import { initFooter } from './components/footer/footer.js';
import { initToast } from './components/toast/toast.js';
import { initLoader } from './components/loader/loader.js';
import { initBreadcrumb } from './components/breadcrumb/breadcrumb.js';
import * as DashboardPage from './pages/dashboard/dashboard.js';
import * as LoginPage from './pages/auth/login/login.js';
import * as RegisterPage from './pages/auth/register/register.js';
import * as ForgotPage from './pages/auth/forgot-password/forgot-password.js';

// Variabel untuk menyimpan fungsi pembersihan halaman aktif
let currentDestroyFn = null;

async function bootstrap() {
    // 1. Inisialisasi Core Systems
    initTheme();
    initAuth();

    // 2. Inisialisasi Seluruh Komponen UI secara Paralel
    await Promise.all([
        initLoader(),
        initToast(),
        initSidebar(),
        initNavbar(),
        initFooter(),
        initBreadcrumb()
    ]);

    // 3. Hubungkan Interaksi Antar Komponen (Navbar Toggle -> Sidebar)
    setupLayoutInteractions();

    // 4. Inisialisasi Router Navigasi & Penanganan Halaman
    initRouter();
    setupRouteHandling();
}

/**
 * Mengatur pemuatan halaman berdasarkan Hash URL (#dashboard, #login, #register, dll)
 */
function setupRouteHandling() {
    async function loadRoute() {
        const hash = window.location.hash.replace('#', '') || 'dashboard';
        const container = document.getElementById('router-view');

        if (!container) {
            console.warn('Container #router-view tidak ditemukan di DOM.');
            return;
        }

        // Bersihkan halaman sebelumnya jika ada fungsi destroy aktif
        if (typeof currentDestroyFn === 'function') {
            currentDestroyFn();
            currentDestroyFn = null;
        }

        // Bersihkan konten container sebelumnya
        container.innerHTML = '';

        // Render halaman berdasarkan rute aktif
        if (hash === 'dashboard' || hash === '') {
            DashboardPage.render(container);
            currentDestroyFn = typeof DashboardPage.destroy === 'function' ? DashboardPage.destroy : null;
        } else if (hash === 'login') {
            LoginPage.render(container);
            currentDestroyFn = LoginPage.destroy;
        } else if (hash === 'register') {
            RegisterPage.render(container);
            currentDestroyFn = RegisterPage.destroy;
        } else if (hash === 'forgot-password') {
            ForgotPage.render(container);
            currentDestroyFn = ForgotPage.destroy;
        } else {
            // Placeholder sementara untuk halaman modul lain
            container.innerHTML = `
                <div style="padding: 2rem; text-align: center;">
                    <h2 style="color: var(--text-primary); font-size: 1.5rem; margin-bottom: 0.5rem;">
                        ${hash.charAt(0).toUpperCase() + hash.slice(1)} Module
                    </h2>
                    <p style="color: var(--text-secondary);">Halaman ini sedang dalam tahap pengembangan.</p>
                </div>
            `;
            currentDestroyFn = null;
        }
    }

    // Dengarkan perubahan hash pada URL
    window.addEventListener('hashchange', loadRoute);

    // Jalankan pemuatan rute pertama kali saat halaman siap
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        loadRoute();
    } else {
        window.addEventListener('DOMContentLoaded', loadRoute);
    }
}

/**
 * Menghubungkan interaksi tombol Navbar dengan fungsi Sidebar
 */
function setupLayoutInteractions() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Layar besar (> 1024px): Collapse/Expand Desktop
            // Layar kecil (<= 1024px): Buka Mobile Drawer
            if (window.innerWidth > 1024) {
                SidebarHelper.toggleCollapse();
            } else {
                SidebarHelper.toggleMobile();
            }
        });
    } else {
        console.warn('Elemen #mobile-menu-btn tidak ditemukan saat setup interaksi.');
    }
}

// Jalankan bootstrap saat DOM siap sepenuhnya
document.addEventListener('DOMContentLoaded', bootstrap);