import { LayoutHelper } from '../layout/layout.js';

export function initNavbar() {
    const container = document.getElementById('navbar-container');
    if (!container) {
        console.warn('Container #navbar-container tidak ditemukan di DOM.');
        return;
    }

    container.innerHTML = `
        <nav class="navbar" style="display: flex !important; justify-content: space-between !important; align-items: center !important; width: 100% !important; padding: 0 20px !important; box-sizing: border-box !important;">
            
            <!-- BAGIAN KIRI -->
            <div class="navbar-left" style="display: flex !important; align-items: center !important; gap: 16px !important;">
                <button class="navbar-icon-btn mobile-menu-toggle" id="mobile-menu-btn" aria-label="Toggle Sidebar" style="background: transparent; border: none; cursor: pointer; display: flex; align-items: center;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
                
                <div class="navbar-brand" style="display: flex !important; align-items: center !important; gap: 12px !important;">
                    <div class="brand-logo" style="color: #2563eb; display: flex; align-items: center;">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="28" height="28"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                    </div>
                    <!-- Menggunakan variabel CSS var(--text-primary) agar otomatis menyesuaikan terang/gelap -->
                    <h1 class="brand-name" id="brand-title-text" style="font-size: 18px !important; font-weight: bold !important; color: var(--text-primary, #111827) !important; margin: 0 !important; display: block !important;">English Mate AI</h1>
                </div>
            </div>

            <!-- BAGIAN KANAN: SEMUA TOMBOL LENGKAP -->
            <div class="navbar-right" style="display: flex !important; align-items: center !important; gap: 8px !important;">
                <button class="navbar-icon-btn" id="navbar-search-btn" aria-label="Search" style="background: transparent; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </button>

                <button class="navbar-icon-btn" id="theme-toggle-btn" aria-label="Toggle Theme" style="background: transparent; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                </button>

                <button class="navbar-icon-btn" id="navbar-notif-btn" aria-label="Notifications" style="position: relative; background: transparent; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                    <span class="notif-badge" style="position: absolute; top: 6px; right: 8px; width: 8px; height: 8px; background-color: #dc2626; border-radius: 50%;"></span>
                </button>

                <button class="navbar-profile-btn" id="navbar-profile-btn" aria-label="Profile" style="background: transparent; border: none; cursor: pointer; padding: 0; margin-left: 8px;">
                    <div class="profile-avatar" style="width: 36px; height: 36px; background-color: #2563eb; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: bold;">EM</div>
                </button>
            </div>
        </nav>
    `;

    bindNavbarEvents();
}

function bindNavbarEvents() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const brandTitle = document.getElementById('brand-title-text');

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            // Toggle class dark-theme pada body
            document.body.classList.toggle('dark-theme');
            
            // Penyesuaian warna teks secara dinamis jika variabel CSS belum terikat sempurna
            const isDark = document.body.classList.contains('dark-theme');
            if (brandTitle) {
                brandTitle.style.color = isDark ? '#f3f4f6' : '#111827';
            }
        });
    }

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', LayoutHelper.toggleSidebar);
    }
}