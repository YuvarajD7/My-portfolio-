/* ===============================================
   ACHIEVEMENT PAGE — reveal, filter, cert lightbox
   =============================================== */

const achievementCards = document.querySelectorAll('.achievement-card');

/* Scroll reveal */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

achievementCards.forEach(card => revealObserver.observe(card));

/* Filter tabs */
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        achievementCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const matches = filter === 'all' || category === filter;

            if (matches) {
                card.classList.remove('hidden-filter');
                if (!card.classList.contains('in-view')) revealObserver.observe(card);
            } else {
                card.classList.add('hidden-filter');
            }
        });
    });
});

/* ===============================================
   CERTIFICATE LIGHTBOX
   =============================================== */

const certModal = document.getElementById('certModal');
const certModalTitle = document.getElementById('certModalTitle');
const certModalMeta = document.getElementById('certModalMeta');
const certModalBody = document.getElementById('certModalBody');
const certDownloadLink = document.getElementById('certDownloadLink');
const certVerifyLink = document.getElementById('certVerifyLink');

function openCertModal(card) {
    const title = card.getAttribute('data-title') || 'Certificate';
    const issuer = card.getAttribute('data-issuer') || '';
    const date = card.getAttribute('data-date') || '';
    const certSrc = card.getAttribute('data-cert');
    const certType = card.getAttribute('data-cert-type') || 'image';
    const verifyUrl = card.getAttribute('data-verify');

    certModalTitle.textContent = title;
    certModalMeta.textContent = [issuer, date].filter(Boolean).join(' · ');

    // Build the viewer body
    certModalBody.innerHTML = '';
    if (certSrc) {
        if (certType === 'pdf') {
            const iframe = document.createElement('iframe');
            iframe.src = certSrc;
            iframe.title = title;
            certModalBody.appendChild(iframe);
        } else {
            const img = document.createElement('img');
            img.src = certSrc;
            img.alt = title + ' certificate';
            img.onerror = () => {
                certModalBody.innerHTML = `
                    <div class="cert-missing">
                        <i class="fas fa-file-circle-exclamation"></i>
                        Couldn't load this certificate file.<br>
                        Check that <code>${certSrc}</code> exists in your /certificates folder.
                    </div>`;
            };
            certModalBody.appendChild(img);
        }
    } else {
        certModalBody.innerHTML = `
            <div class="cert-missing">
                <i class="fas fa-file-circle-exclamation"></i>
                No certificate file linked yet.
            </div>`;
    }

    // Download link
    if (certSrc) {
        certDownloadLink.href = certSrc;
        certDownloadLink.style.display = 'inline-flex';
    } else {
        certDownloadLink.style.display = 'none';
    }

    // Verify link
    if (verifyUrl) {
        certVerifyLink.href = verifyUrl;
        certVerifyLink.style.display = 'inline-flex';
    } else {
        certVerifyLink.style.display = 'none';
    }

    certModal.classList.add('open');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeCertModal() {
    certModal.classList.remove('open');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Stop any embedded PDF/media
    certModalBody.innerHTML = '';
}

document.querySelectorAll('.btn-view-cert').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.achievement-card');
        if (card) openCertModal(card);
    });
});

document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeCertModal);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('open')) closeCertModal();
});
