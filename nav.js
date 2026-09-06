/* ===============================================
   NAV.JS — active-link highlighting across the site
   Include this on every page, after script.js.
   Each nav <a> needs a data-nav attribute matching:
   "index.html" | "about.html" | "skill.html" |
   "project.html" | "achievement.html" | "contact"
   =============================================== */

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a[data-nav]');
    if (!navLinks.length) return;

    function setActive(key) {
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-nav') === key);
        });
    }

    // 1) Default: highlight based on the current file name
    let currentPage = window.location.pathname.split('/').pop();
    if (currentPage === '') currentPage = 'index.html';

    // If we've landed on index.html with a #contact hash, start on Contact
    if (currentPage === 'index.html' && window.location.hash === '#contact') {
        setActive('contact');
    } else {
        setActive(currentPage);
    }

    // 2) On index.html only: scroll-spy between the Home and Contact sections,
    //    since both live as anchors on the same page rather than separate files.
    const homeSection = document.getElementById('home');
    const contactSection = document.getElementById('contact');

    if (homeSection && contactSection) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActive(entry.target.id === 'home' ? 'index.html' : 'contact');
                }
            });
        }, { threshold: 0.5, rootMargin: '-40% 0px -40% 0px' });

        spy.observe(homeSection);
        spy.observe(contactSection);
    }
});
