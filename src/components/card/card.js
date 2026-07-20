// src/components/card/card.js

export const CardHelper = {
    /**
     * Mengaktifkan fungsi navigasi pada kartu yang memiliki class 'card-clickable'
     */
    initClickableCards: () => {
        const cards = document.querySelectorAll('.card.card-clickable');
        
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Cegah klik kartu memicu perpindahan halaman JIKA yang diklik adalah tombol di dalamnya
                if (e.target.closest('button') || e.target.closest('a')) {
                    return; 
                }

                const targetRoute = card.getAttribute('data-href');
                if (targetRoute) {
                    window.location.hash = targetRoute;
                }
            });
        });
    }
};