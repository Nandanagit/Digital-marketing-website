/* ═══════════════════════════════════════════
   NEXTGEN DIGITAL — script.js
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── AOS Init ─────────────────────────── */
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });

  /* ── Navbar scroll effect ─────────────── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Active nav link on scroll ─────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const observer  = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach(s => observer.observe(s));

  /* ── Hamburger / Mobile menu ──────────── */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close menu on link click
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ── Smooth scroll for all anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ── Counter animation ────────────────── */
  const counters = document.querySelectorAll('.count');
  const countObs = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const target = +el.dataset.target;
        const dur    = 1800;
        const step   = dur / target;
        let current  = 0;
        const tick   = () => {
          current++;
          el.textContent = current;
          if (current < target) setTimeout(tick, step);
        };
        tick();
        countObs.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach(c => countObs.observe(c));

  /* ── Portfolio filter ─────────────────── */
  const filterBtns = document.querySelectorAll('.pf-btn');
  const pfItems    = document.querySelectorAll('.pf-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      pfItems.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        if (match) {
          item.style.opacity   = '1';
          item.style.transform = 'scale(1)';
          item.style.pointerEvents = '';
        } else {
          item.style.opacity   = '0.15';
          item.style.transform = 'scale(0.96)';
          item.style.pointerEvents = 'none';
        }
      });
    });
  });

  /* ── Form validation ──────────────────── */
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    firstName: { el: form.querySelector('#firstName'), err: form.querySelector('#firstNameErr'), msg: 'First name is required.' },
    lastName:  { el: form.querySelector('#lastName'),  err: form.querySelector('#lastNameErr'),  msg: 'Last name is required.' },
    email:     { el: form.querySelector('#email'),     err: form.querySelector('#emailErr'),     msg: 'A valid email is required.' },
    service:   { el: form.querySelector('#service'),   err: form.querySelector('#serviceErr'),   msg: 'Please select a service.' },
    message:   { el: form.querySelector('#message'),   err: form.querySelector('#messageErr'),   msg: 'Message must be at least 10 characters.' },
  };

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = (key) => {
    const { el, err, msg } = fields[key];
    let valid = true;

    if (key === 'email') {
      valid = emailRe.test(el.value.trim());
    } else if (key === 'message') {
      valid = el.value.trim().length >= 10;
    } else if (key === 'service') {
      valid = el.value !== '';
    } else {
      valid = el.value.trim().length > 0;
    }

    el.classList.toggle('error', !valid);
    err.textContent = valid ? '' : msg;
    return valid;
  };

  // Live validation on blur
  Object.keys(fields).forEach(key => {
    fields[key].el.addEventListener('blur', () => validate(key));
    fields[key].el.addEventListener('input', () => {
      if (fields[key].el.classList.contains('error')) validate(key);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const allValid = Object.keys(fields).map(k => validate(k)).every(Boolean);
    if (!allValid) return;

    const btn   = form.querySelector('.form-btn');
    const okMsg = document.getElementById('formOk');

    btn.disabled = true;
    btn.querySelector('.btn-text') && (btn.innerHTML = '<span class="btn-text">Sending…</span>');

    // Simulate send
    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.innerHTML = 'Send Message <span class="btn-arrow">→</span>';
      okMsg.classList.add('show');
      setTimeout(() => okMsg.classList.remove('show'), 5000);
    }, 1200);
  });

  /* ── Hero bar animation ───────────────── */
  const bars = document.querySelectorAll('.hv-bar');
  setInterval(() => {
    bars.forEach(b => {
      const h = Math.floor(Math.random() * 55 + 40) + '%';
      b.style.transition = 'height 0.6s ease';
      b.style.height = h;
    });
  }, 2800);

  /* ── Newsletter form ──────────────────── */
  document.querySelectorAll('.nl-form').forEach(nlf => {
    nlf.querySelector('button').addEventListener('click', () => {
      const inp = nlf.querySelector('input');
      if (emailRe.test(inp.value.trim())) {
        inp.value = '';
        inp.placeholder = 'Thanks for subscribing! ✓';
        setTimeout(() => { inp.placeholder = 'Enter your email'; }, 3000);
      } else {
        inp.style.outline = '2px solid rgba(255,100,100,0.6)';
        setTimeout(() => { inp.style.outline = ''; }, 2000);
      }
    });
  });

});
