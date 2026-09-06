/* ===============================================
   PROJECT PAGE — reveal on scroll + category filter
   =============================================== */

const projectCards = document.querySelectorAll('.project-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

projectCards.forEach(card => revealObserver.observe(card));

/* ===============================================
   FILTER TABS
   =============================================== */

const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const matches = filter === 'all' || category === filter;

            if (matches) {
                card.classList.remove('hidden-filter');
                if (!card.classList.contains('in-view')) {
                    revealObserver.observe(card);
                }
            } else {
                card.classList.add('hidden-filter');
            }
        });
    });
});
