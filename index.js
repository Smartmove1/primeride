/* ============================================================
   PRIMERIDE RENTALS — script.js
   Features: navbar, mobile menu, scroll reveal, filters, form validation
   ============================================================ */

'use strict';

/* ─── 1. NAVBAR – sticky scroll effect ─── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
})();


/* ─── 2. MOBILE HAMBURGER MENU ─── */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close menu on nav link click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('mobile-open');
      hamburger.classList.remove('open');
    }
  });
})();


/* ─── 3. SCROLL REVEAL ─── */
(function initScrollReveal() {
  const selectors = ['.reveal', '.reveal-left', '.reveal-right'];
  const elements  = document.querySelectorAll(selectors.join(','));
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();


/* ─── 4. BOOKING TABS ─── */
(function initBookingTabs() {
  const tabs = document.querySelectorAll('.booking-tab');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
})();


/* ─── 5. VEHICLE FILTER (shared for home fleet + vehicles page) ─── */
(function initVehicleFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns.length) return;

  // Target both grid types
  const grids = document.querySelectorAll('#fleetGrid, #vehiclesGrid, .fleet__grid, .vehicles-grid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      const parentGroup = btn.closest('.fleet__filters, .vehicles-filters');
      if (parentGroup) {
        parentGroup.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      }
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      grids.forEach(grid => {
        const cards = grid.querySelectorAll('.car-card');
        cards.forEach((card, index) => {
          const category = card.dataset.category;
          const show = (filter === 'all' || category === filter);

          if (show) {
            card.style.display = '';
            // Staggered re-appear
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0) scale(1)';
            }, index * 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px) scale(0.97)';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        });
      });
    });
  });
})();


/* ─── 6. VEHICLE SORT (vehicles page) ─── */
(function initVehicleSort() {
  const sortSelect = document.getElementById('sortSelect');
  const grid = document.getElementById('vehiclesGrid');
  if (!sortSelect || !grid) return;

  sortSelect.addEventListener('change', () => {
    const value = sortSelect.value;
    if (!value) return;

    const cards = Array.from(grid.querySelectorAll('.car-card'));
    cards.sort((a, b) => {
      const nameA = a.dataset.name || '';
      const nameB = b.dataset.name || '';
      if (value === 'name-asc')  return nameA.localeCompare(nameB);
      if (value === 'name-desc') return nameB.localeCompare(nameA);
      return 0;
    });

    // Re-append in sorted order with fade
    grid.style.opacity = '0';
    setTimeout(() => {
      cards.forEach(card => grid.appendChild(card));
      grid.style.opacity = '1';
      grid.style.transition = 'opacity 0.3s ease';
    }, 200);
  });
})();


/* ─── 7. RESERVE NOW BUTTON ─── */
(function initReserveBtn() {
  const btn = document.getElementById('reserveBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const pickup  = document.getElementById('pickup');
    const dropoff = document.getElementById('dropoff');
    const date    = document.getElementById('date');

    let valid = true;
    [pickup, dropoff, date].forEach(field => {
      if (!field) return;
      if (!field.value.trim()) {
        field.style.borderColor = '#e53e3e';
        valid = false;
        setTimeout(() => { field.style.borderColor = ''; }, 2000);
      }
    });

    if (valid) {
      btn.textContent = '✅ Booking Confirmed!';
      btn.style.background = '#065f46';
      setTimeout(() => {
        btn.textContent = 'Reserve Now';
        btn.style.background = '';
      }, 3000);
    }
  });
})();


/* ─── 8. CONTACT FORM VALIDATION ─── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const rules = {
    firstName: { el: form.querySelector('#firstName'), errEl: form.querySelector('#firstNameError'), message: 'First name is required.' },
    lastName:  { el: form.querySelector('#lastName'),  errEl: form.querySelector('#lastNameError'),  message: 'Last name is required.' },
    email:     { el: form.querySelector('#email'),     errEl: form.querySelector('#emailError'),     message: 'A valid email address is required.' },
    message:   { el: form.querySelector('#message'),   errEl: form.querySelector('#messageError'),   message: 'Please enter a message.' },
  };

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function showError(field, message) {
    if (field.el)    field.el.classList.add('error');
    if (field.errEl) field.errEl.textContent = message;
  }

  function clearError(field) {
    if (field.el)    field.el.classList.remove('error');
    if (field.errEl) field.errEl.textContent = '';
  }

  // Live validation
  Object.values(rules).forEach(rule => {
    if (!rule.el) return;
    rule.el.addEventListener('input', () => {
      if (rule.el.value.trim()) clearError(rule);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;

    // First name
    if (!rules.firstName.el || !rules.firstName.el.value.trim()) {
      showError(rules.firstName, rules.firstName.message);
      allValid = false;
    } else { clearError(rules.firstName); }

    // Last name
    if (!rules.lastName.el || !rules.lastName.el.value.trim()) {
      showError(rules.lastName, rules.lastName.message);
      allValid = false;
    } else { clearError(rules.lastName); }

    // Email
    if (!rules.email.el || !validateEmail(rules.email.el.value)) {
      showError(rules.email, rules.email.message);
      allValid = false;
    } else { clearError(rules.email); }

    // Message
    if (!rules.message.el || !rules.message.el.value.trim()) {
      showError(rules.message, rules.message.message);
      allValid = false;
    } else { clearError(rules.message); }

    if (allValid) {
      const successEl = document.getElementById('formSuccess');
      const submitBtn = form.querySelector('button[type="submit"]');

      if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        if (successEl) {
          successEl.classList.add('visible');
          successEl.style.display = 'block';
        }
        form.reset();
        if (submitBtn) {
          submitBtn.textContent = 'Send Message';
          submitBtn.disabled = false;
        }
        setTimeout(() => {
          if (successEl) successEl.classList.remove('visible');
        }, 5000);
      }, 900);
    }
  });
})();


/* ─── 9. FOOTER NEWSLETTER ─── */
(function initNewsletter() {
  document.querySelectorAll('.footer__newsletter').forEach(form => {
    const btn   = form.querySelector('button');
    const input = form.querySelector('input');
    if (!btn || !input) return;

    btn.addEventListener('click', () => {
      if (!input.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        input.style.borderColor = '#e53e3e';
        setTimeout(() => { input.style.borderColor = ''; }, 2000);
        return;
      }
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#065f46';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    });
  });
})();


/* ─── 10. BLOG PAGINATION (cosmetic) ─── */
(function initPagination() {
  document.querySelectorAll('.pagination-btn:not(.pagination-btn--next)').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pagination-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
})();