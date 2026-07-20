/**
 * Komponen Breadcrumb - English Mate AI
 * Bersifat Reusable dan mendukung pembaruan dinamis berdasarkan rute.
 */

// Peta rute yang didukung beserta label tampilannya
const ROUTE_LABELS = {
    'dashboard': 'Dashboard',
    'vocabulary': 'Vocabulary',
    'grammar': 'Grammar',
    'reading': 'Reading',
    'listening': 'Listening',
    'speaking': 'Speaking',
    'writing': 'Writing',
    'quiz': 'Quiz',
    'aiteacher': 'AI Teacher',
    'profile': 'Profile',
    'settings': 'Settings'
};

export async function initBreadcrumb() {
    const container = document.getElementById('breadcrumb-container');
    if (!container) {
        console.warn('Container #breadcrumb-container tidak ditemukan di DOM.');
        return;
    }

    try {
        const response = await fetch(`./src/components/breadcrumb/breadcrumb.html?v=${new Date().getTime()}`);
        if (!response.ok) throw new Error('Gagal memuat template breadcrumb.');
        
        const html = await response.text();
        container.innerHTML = html;

        // Render awal berdasarkan hash URL saat halaman dimuat
        renderBreadcrumb();

        // Perbarui breadcrumb setiap kali hash URL berubah
        window.addEventListener('hashchange', renderBreadcrumb);

    } catch (error) {
        console.error('Error saat inisialisasi Breadcrumb:', error);
    }
}

/**
 * Fungsi utama untuk merender item breadcrumb secara dinamis
 */
export function renderBreadcrumb() {
    const listElement = document.getElementById('breadcrumb-list');
    if (!listElement) return;

    // Ambil rute dari hash URL (contoh: #vocabulary -> vocabulary)
    const currentHash = window.location.hash ? window.location.hash.substring(1) : 'dashboard';
    
    // Selalu mulai dengan Home/Dashboard sebagai akar
    let crumbs = [{ label: 'Dashboard', path: '#dashboard' }];

    // Jika rute bukan dashboard, tambahkan rute aktif saat ini
    if (currentHash && currentHash !== 'dashboard' && ROUTE_LABELS[currentHash]) {
        crumbs.push({
            label: ROUTE_LABELS[currentHash],
            path: `#${currentHash}`
        });
    }

    // Bangun elemen HTML list
    listElement.innerHTML = crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;
        
        if (isLast) {
            return `<li class="breadcrumb-item active" aria-current="page">${crumb.label}</li>`;
        } else {
            return `
                <li class="breadcrumb-item">
                    <a href="${crumb.path}" class="breadcrumb-link">${crumb.label}</a>
                </li>
            `;
        }
    }).join('');
}