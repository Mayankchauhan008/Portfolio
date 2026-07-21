document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Mobile Menu ---
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const header = document.querySelector('header');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    });

    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Header Scrolled Class ---
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // --- Global Background Mouse Spotlight ---
  document.body.addEventListener('mousemove', (e) => {
    document.body.style.setProperty('--mouse-x', e.clientX + 'px');
    document.body.style.setProperty('--mouse-y', e.clientY + 'px');
  });

  // --- Card Mouse Glow Effect ---
  const glowCards = document.querySelectorAll('.glow-card');
  glowCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--card-x', x + 'px');
      card.style.setProperty('--card-y', y + 'px');
    });
  });

  // --- Scroll Reveal Animation ---
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  revealEls.forEach(el => revealObserver.observe(el));

  // --- Corner Bracket Frames Trigger ---
  const frames = document.querySelectorAll('.bracket-frame');
  const frameObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        setTimeout(() => {
          entry.target.classList.remove('active');
        }, 1200);
        frameObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3
  });
  frames.forEach(frame => frameObserver.observe(frame));

  // --- Active Nav Link Highlighting on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta), .mobile-menu a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === '#' + id) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-20% 0px -60% 0px'
  });

  sections.forEach(section => navObserver.observe(section));

  // --- Projects Dashboard Filtering ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-grid-main .project-card');

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
          card.classList.remove('fade-in');
          card.classList.remove('hide');

          if (filterValue === 'all' || card.classList.contains(filterValue)) {
            card.classList.add('in');
            void card.offsetWidth;
            card.classList.add('fade-in');
          } else {
            card.classList.add('hide');
          }
        });
      });
    });
  }

  // --- Email Copy Handler (About section email box) ---
  const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
  emailLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const mailAddress = link.getAttribute('href').replace('mailto:', '');

      navigator.clipboard.writeText(mailAddress).then(() => {
        showToast('Email copied: ' + mailAddress);
      });

      setTimeout(() => {
        window.location.href = 'mailto:' + mailAddress;
      }, 150);
    });
  });

  // --- Email Copy Handler (Contact section - click on email text copies) ---
  const emailCopyBtn = document.getElementById('emailCopyBtn');
  if (emailCopyBtn) {
    emailCopyBtn.addEventListener('click', function () {
      const email = this.textContent.trim();
      navigator.clipboard.writeText(email).then(function () {
        showToast('Email copied: ' + email);
      });
    });
  }

  // --- Toast helper ---
  function showToast(text) {
    var toast = document.getElementById('email-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'email-toast';
      toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#161B22;color:#00E5FF;border:1px solid rgba(0,229,255,0.3);padding:12px 24px;border-radius:4px;font-family:IBM Plex Mono,monospace;font-size:13px;z-index:1000;box-shadow:0 4px 15px rgba(0,229,255,0.2);transition:opacity 0.3s,transform 0.3s;transform:translateY(20px);opacity:0;pointer-events:none;';
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
    }, 3000);
  }
});
