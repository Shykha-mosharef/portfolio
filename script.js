// script.js - Shykha.dev Portfolio
document.addEventListener('DOMContentLoaded', () => {

  /* ── PAGE TO PAGE TRANSITION ── */
  const curtain = document.getElementById('page-transition');
  if (curtain) {
    requestAnimationFrame(() => {
      setTimeout(() => curtain.classList.remove('active'), 60);
    });

    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || link.target === '_blank') return;

      link.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        curtain.classList.add('leaving');
        setTimeout(() => {
          window.location.href = href;
        }, 420);
      });
    });
  }

  /* Ensure bfcache back/forward navigation resets curtain */
  window.addEventListener('pageshow', e => {
    if (e.persisted && curtain) {
      curtain.classList.remove('active', 'leaving');
    }
  });

  /* ── NAV TOGGLE (MOBILE) ── */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', e => {
      e.stopPropagation();
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', e => {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && e.target !== navToggle) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── SMOOTH SCROLL (ANCHOR LINKS) ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (navLinks) navLinks.classList.remove('open');
        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ── HEADER SCROLL STATE ── */
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ── SCROLL PROGRESS BAR ── */
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
      progressBar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ── REVEAL ON SCROLL ── */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (revealEls.length) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(el => revealIO.observe(el));
  }

  /* ── TILT EFFECT ON PROJECT CARDS (DESKTOP) ── */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-10px) perspective(600px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ── PROJECT MODAL ── */
  const modal = document.getElementById('project-modal');
  if (modal) {
    const modalTitle   = document.getElementById('modal-title');
    const modalDesc    = document.getElementById('modal-desc');
    const modalLink    = document.getElementById('modal-link');
    const modalClose   = document.getElementById('modal-close');
    const modalOverlay = modal.querySelector('.modal-overlay');

    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => {
        modalTitle.textContent = card.dataset.title || 'Project';
        modalDesc.innerHTML    = (card.dataset.desc || '').replace(/\n/g, '<br>');
        modalLink.href         = card.dataset.link || '#';
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    if (modalClose)   modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
    });
  }

  /* ── FULL CERTIFICATE LIGHTBOX MODAL ── */
  const certModal = document.getElementById('cert-modal');
  if (certModal) {
    const certImg     = document.getElementById('cert-modal-img');
    const certTitle   = document.getElementById('cert-modal-title');
    const certIssuer  = document.getElementById('cert-modal-issuer');
    const certClose   = document.getElementById('cert-modal-close');
    const certOverlay = certModal.querySelector('.modal-overlay');

    const openCert = card => {
      certImg.src            = card.dataset.certImg || '';
      certImg.alt            = card.dataset.certTitle || 'Certificate';
      certTitle.textContent  = card.dataset.certTitle || '';
      certIssuer.textContent = card.dataset.certIssuer || '';
      certModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeCert = () => {
      certModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.cert-card').forEach(card => {
      card.addEventListener('click', () => openCert(card));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCert(card);
        }
      });
    });

    if (certClose)   certClose.addEventListener('click', closeCert);
    if (certOverlay) certOverlay.addEventListener('click', closeCert);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && certModal.getAttribute('aria-hidden') === 'false') closeCert();
    });
  }

  /* ── CONTACT FORM ── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const subject = encodeURIComponent(
        (document.getElementById('sub') ? document.getElementById('sub').value.trim() : '') || 'Contact'
      );
      const body = encodeURIComponent(
        (document.getElementById('msg') ? document.getElementById('msg').value.trim() : '') || ''
      );
      if (!body) { alert('Please write a short message before sending.'); return; }
      window.location = `mailto:shykhamosharef321@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* ── BUTTON RIPPLE EFFECT ── */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        background:rgba(255,255,255,0.28);
        width:0; height:0;
        transform:translate(-50%,-50%);
        animation: ripple-anim 0.6s ease-out forwards;
        pointer-events:none;
      `;
      const rect = this.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top  = (e.clientY - rect.top) + 'px';
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `@keyframes ripple-anim { to { width:300px; height:300px; opacity:0; } }`;
    document.head.appendChild(style);
  }

  /* ── SUBTLE PARALLAX ON HERO PHOTO (DESKTOP) ── */
  const heroPhoto = document.querySelector('.hero-img-container');
  if (heroPhoto && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 800) {
        heroPhoto.style.transform = `translateY(${y * 0.06}px)`;
      }
    }, { passive: true });
  }

  /* ── STAGGER CERT CARDS ── */
  document.querySelectorAll('.cert-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.14}s`;
  });

  /* ── CUSTOM CURSOR EFFECT (DESKTOP) ── */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      rafId = requestAnimationFrame(animateRing);
    };

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';

      if (!dot.classList.contains('visible')) {
        ringX = mouseX;
        ringY = mouseY;
        dot.classList.add('visible');
        ring.classList.add('visible');
        if (!rafId) animateRing();
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      dot.classList.remove('visible');
      ring.classList.remove('visible');
    });

    document.addEventListener('mousedown', () => ring.classList.add('clicking'));
    document.addEventListener('mouseup', () => ring.classList.remove('clicking'));

    const interactiveSelector = 'a, button, .project-card, .cert-card, .stack-pill, input, select, textarea, label';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(interactiveSelector)) {
        dot.classList.add('hover');
        ring.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(interactiveSelector)) {
        dot.classList.remove('hover');
        ring.classList.remove('hover');
      }
    });
  }

});
