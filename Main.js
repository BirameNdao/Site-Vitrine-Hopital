/* ════════════════════════════════════════
   HÔPITAL AL-NOUR — JAVASCRIPT PRINCIPAL
   ════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────
     1. NAVIGATION — SCROLL EFFECT
  ───────────────────────────── */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ─────────────────────────────
     2. ACTIVE LINK HIGHLIGHT
  ───────────────────────────── */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const highlightNav = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navAnchors.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ─────────────────────────────
     3. HAMBURGER MENU MOBILE
  ───────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  const toggleMenu = (open) => {
    hamburger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    toggleMenu(!isOpen);
  });

  // Fermer le menu en cliquant sur un lien
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Fermer en cliquant en dehors
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
      toggleMenu(false);
    }
  });

  /* ─────────────────────────────
     4. SCROLL REVEAL (IntersectionObserver)
  ───────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay) || 0;
      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.12 });

  // Cartes services — décalage en cascade
  document.querySelectorAll('.service-card').forEach((el, i) => {
    el.dataset.delay = i * 75;
    revealObserver.observe(el);
  });

  // Cartes médecins — décalage en cascade
  document.querySelectorAll('.doctor-card').forEach((el, i) => {
    el.dataset.delay = i * 90;
    revealObserver.observe(el);
  });

  // Liste des avantages — décalage en cascade
  document.querySelectorAll('.features-list li').forEach((el, i) => {
    el.dataset.delay = i * 110;
    revealObserver.observe(el);
  });

  /* ─────────────────────────────
     5. FORMULAIRE DE RENDEZ-VOUS
  ───────────────────────────── */
  const form       = document.getElementById('rdvForm');
  const toast      = document.getElementById('toast');

  const showToast = (message, success = true) => {
    toast.textContent = message;
    toast.style.background = success
      ? 'linear-gradient(135deg, #0fa3b1, #72d5b4)'
      : 'linear-gradient(135deg, #e55, #f88)';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3800);
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validation simple
      const prenom  = form.querySelector('#prenom').value.trim();
      const nom     = form.querySelector('#nom').value.trim();
      const tel     = form.querySelector('#tel').value.trim();
      const service = form.querySelector('#service').value;

      if (!prenom || !nom) {
        showToast('⚠️ Veuillez entrer votre prénom et nom.', false);
        return;
      }
      if (!tel) {
        showToast('⚠️ Veuillez entrer votre numéro de téléphone.', false);
        return;
      }
      if (!service) {
        showToast('⚠️ Veuillez choisir un service médical.', false);
        return;
      }

      // Simulation d'envoi
      const btn = form.querySelector('.btn-submit');
      btn.textContent = '⏳ Envoi en cours...';
      btn.disabled = true;

      setTimeout(() => {
        form.reset();
        btn.textContent = '✉️ Envoyer la demande de rendez-vous';
        btn.disabled = false;
        showToast('✅ Demande envoyée ! Nous vous contacterons très vite.');
      }, 1500);
    });
  }

  /* ─────────────────────────────
     6. SMOOTH SCROLL — ancres
  ───────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });

  /* ─────────────────────────────
     7. COMPTEUR ANIMÉ (stats hero)
  ───────────────────────────── */
  const animateCount = (el, target, suffix = '') => {
    let count = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      count += step;
      if (count >= target) { count = target; clearInterval(interval); }
      el.textContent = count + suffix;
    }, 25);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const stats = entry.target.querySelectorAll('.stat');
      stats.forEach(stat => {
        const numEl = stat.querySelector('.num');
        const raw   = numEl.dataset.value;
        const num   = parseInt(raw);
        const suf   = raw.replace(num.toString(), '');
        animateCount(numEl, num, suf);
      });
      statsObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

});