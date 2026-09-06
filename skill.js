/* ===============================================
   SKILL PAGE — reveal on scroll + animated bars
   =============================================== */

const skillCards = document.querySelectorAll('.skill-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');

            // Animate the proficiency bar once the card is visible
            const fill = entry.target.querySelector('.level-bar-fill');
            if (fill) {
                const level = fill.getAttribute('data-level') || 0;
                // Slight delay so the card fade-in reads first
                setTimeout(() => { fill.style.width = level + '%'; }, 150);
            }

            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

skillCards.forEach(card => revealObserver.observe(card));

/* ===============================================
   FILTER TABS
   =============================================== */

const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        skillCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const matches = filter === 'all' || category === filter;

            if (matches) {
                card.classList.remove('hidden-filter');
                // Re-trigger the reveal + bar animation if it was previously hidden
                if (!card.classList.contains('in-view')) {
                    revealObserver.observe(card);
                } else {
                    const fill = card.querySelector('.level-bar-fill');
                    if (fill) {
                        const level = fill.getAttribute('data-level') || 0;
                        fill.style.width = level + '%';
                    }
                }
            } else {
                card.classList.add('hidden-filter');
            }
        });
    });
});
