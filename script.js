document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Top scroll progress bar
  const scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const height = doc.scrollHeight - doc.clientHeight;
      const pct = height > 0 ? Math.min(100, (scrollTop / height) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // Project category filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const compactGrid = document.querySelector('.projects-compact-grid');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      let visibleCompact = 0;
      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-categories') || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !show);
        if (show && card.classList.contains('project-compact')) {
          visibleCompact += 1;
        }
      });

      if (compactGrid) {
        compactGrid.style.display = visibleCompact === 0 ? 'none' : '';
      }
    });
  });

  // Lightbox gallery preview
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const triggers = Array.from(document.querySelectorAll('.gallery-trigger'));
  let activeIndex = -1;

  const showSlide = (idx) => {
    if (!triggers.length || !lightbox || !lightboxImg || !lightboxCaption) return;
    activeIndex = (idx + triggers.length) % triggers.length;
    const item = triggers[activeIndex];
    const src = item.getAttribute('data-full') || '';
    const caption = item.getAttribute('data-caption') || '';
    const alt = item.querySelector('img')?.getAttribute('alt') || caption;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  };

  triggers.forEach((btn, index) => {
    btn.addEventListener('click', () => showSlide(index));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showSlide(activeIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showSlide(activeIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showSlide(activeIndex - 1);
    if (e.key === 'ArrowRight') showSlide(activeIndex + 1);
  });

  // Copy email button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || '';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Reveal-on-scroll animation (also reveals items scrolled past on fast jumps)
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const revealInOrAboveView = () => {
    const triggerBottom = window.innerHeight * 0.96;
    revealEls.forEach((el) => {
      if (!el.classList.contains('visible') && el.getBoundingClientRect().top <= triggerBottom) {
        el.classList.add('visible');
      }
    });
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    revealEls.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', revealInOrAboveView, { passive: true });
    revealInOrAboveView();
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
});
