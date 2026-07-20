/**
 * Komponen Sidebar - English Mate AI
 * Integrasi Storage Manager, Template HTML Inline, & Firebase Logout (Sprint 07B)
 */

import { AuthService } from '../../services/auth-service.js';
import * as StorageModule from '../../core/storage.js';

const StorageManager = StorageModule.StorageManager || StorageModule.default || StorageModule;

export async function initSidebar() {
    const container = document.getElementById('sidebar-container');
    if (!container) {
        console.warn('Container #sidebar-container tidak ditemukan di DOM.');
        return;
    }

    try {
        // Render template HTML secara langsung (inline) termasuk elemen tombol Logout di bagian footer
        container.innerHTML = `
            <aside class="app-sidebar" id="app-sidebar">
                <div class="sidebar-header" style="display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 1.25rem 0.5rem;">
                    <span class="menu-title" style="font-size: 0.75rem; color: var(--text-secondary, #9ca3af); font-weight: 600; letter-spacing: 0.05em;">MENU UTAMA</span>
                    <button id="sidebar-close-btn" class="sidebar-close-btn" aria-label="Tutup Sidebar">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <nav class="sidebar-nav">
                    <ul class="sidebar-menu-list">
                        <li class="sidebar-item">
                            <a href="#dashboard" class="sidebar-link" data-link="dashboard">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                                <span class="sidebar-text">Dashboard</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#vocabulary" class="sidebar-link" data-link="vocabulary">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                                <span class="sidebar-text">Vocabulary</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#grammar" class="sidebar-link" data-link="grammar">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg>
                                <span class="sidebar-text">Grammar</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#reading" class="sidebar-link" data-link="reading">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                                </svg>
                                <span class="sidebar-text">Reading</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#listening" class="sidebar-link" data-link="listening">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
                                <span class="sidebar-text">Listening</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#speaking" class="sidebar-link" data-link="speaking">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v1a7 7 0 0 1-14 0v-1"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                                <span class="sidebar-text">Speaking</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#writing" class="sidebar-link" data-link="writing">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                <span class="sidebar-text">Writing</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#quiz" class="sidebar-link" data-link="quiz">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                                <span class="sidebar-text">Quiz</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#aiteacher" class="sidebar-link" data-link="aiteacher">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                                <span class="sidebar-text">AI Teacher</span>
                            </a>
                        </li>
                    </ul>
                </nav>
                <div class="sidebar-footer">
                    <ul class="sidebar-menu-list">
                        <li class="sidebar-item">
                            <a href="#profile" class="sidebar-link" data-link="profile">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                <span class="sidebar-text">Profile</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#settings" class="sidebar-link" data-link="settings">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                <span class="sidebar-text">Settings</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#logout" id="logout-btn" class="sidebar-link logout-btn" data-link="logout">
                                <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                                <span class="sidebar-text">Logout</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </aside>
            <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
        `;

        // Pulihkan status collapse dari Local Storage / StorageManager
        let savedCollapseState = false;
        if (StorageManager && typeof StorageManager.get === 'function') {
            savedCollapseState = StorageManager.get('sidebar_collapsed');
        } else {
            savedCollapseState = localStorage.getItem('sidebar_collapsed');
        }
        
        if (savedCollapseState === true || savedCollapseState === 'true') {
            document.body.classList.add('sidebar-collapsed');
        }

        setupSidebarEvents();
        setupLogoutHandler();
        updateActiveMenu();
        window.addEventListener('hashchange', updateActiveMenu);

    } catch (error) {
        console.error('Error saat inisialisasi Sidebar:', error);
    }
}

function setupSidebarEvents() {
    const links = document.querySelectorAll('.sidebar-link');
    const backdrop = document.getElementById('sidebar-backdrop');
    const closeBtn = document.getElementById('sidebar-close-btn');

    links.forEach(link => {
        link.addEventListener('click', () => {
            // Abaikan penutupan mobile otomatis jika tombol logout diklik (karena akan diredirect)
            if (link.id === 'logout-btn' || link.classList.contains('logout-btn')) {
                return;
            }
            if (window.innerWidth <= 1024) {
                toggleMobileSidebar(false);
            }
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            toggleMobileSidebar(false);
        });
    }

    if (backdrop) {
        backdrop.addEventListener('click', () => {
            toggleMobileSidebar(false);
        });
    }
}

function setupLogoutHandler() {
    const logoutBtn = document.getElementById('logout-btn') || document.querySelector('.logout-btn');
    if (!logoutBtn) return;

    if (logoutBtn.dataset.logoutInitialized) return;
    logoutBtn.dataset.logoutInitialized = 'true';

    logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();

        const isConfirmed = window.confirm('Apakah Anda yakin ingin keluar dari akun?');
        if (!isConfirmed) {
            return;
        }

        try {
            await AuthService.logout();
            showToastMessage('Anda berhasil keluar.');

            setTimeout(() => {
                window.location.hash = '#login';
            }, 800);

        } catch (error) {
            console.error('Logout Error:', error.message);
            const errorMessage = 'Gagal keluar dari sesi. Silakan coba lagi.';
            showToastMessage(errorMessage);
        }
    });
}

function showToastMessage(message) {
    if (window.showToast) {
        window.showToast(message);
    } else {
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message } }));
    }
}

function updateActiveMenu() {
    let currentHash = window.location.hash ? window.location.hash.substring(1) : 'dashboard';
    currentHash = currentHash.replace('/', '');

    const links = document.querySelectorAll('.sidebar-link');
    links.forEach(link => {
        const linkTarget = link.getAttribute('data-link');
        if (linkTarget === currentHash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

export const SidebarHelper = {
    toggleCollapse: () => {
        document.body.classList.toggle('sidebar-collapsed');
        const isCollapsed = document.body.classList.contains('sidebar-collapsed');
        
        if (StorageManager && typeof StorageManager.set === 'function') {
            StorageManager.set('sidebar_collapsed', isCollapsed);
        } else {
            localStorage.setItem('sidebar_collapsed', isCollapsed);
        }
    },

    toggleMobile: (forceState) => {
        const isOpen = forceState !== undefined ? forceState : !document.body.classList.contains('sidebar-mobile-open');
        document.body.classList.toggle('sidebar-mobile-open', isOpen);
    }
};

function toggleMobileSidebar(open) {
    SidebarHelper.toggleMobile(open);
}