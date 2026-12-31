(() => {
  'use strict';

  // Liliana (gestión de reservas)
  const WHATSAPP_NUMBER = '5492664834966';

  // Sticky Header
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Unit Photo Sliders
  document.querySelectorAll('.unit-slider').forEach((slider) => {
    const slides = Array.from(slider.querySelectorAll('.slide'));
    const dotsWrap = slider.querySelector('.slider-dots');
    const prevBtn = slider.querySelector('.prev');
    const nextBtn = slider.querySelector('.next');
    let current = 0;

    const dots = slides.map((_, idx) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Ver foto ${idx + 1}`);
      dot.addEventListener('click', () => goTo(idx));
      dotsWrap.appendChild(dot);
      return dot;
    });

    const goTo = (index) => {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    };

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));
  });

  // Preselect unit when clicking "Consultar fechas" on a unit card
  const unitSelect = document.getElementById('unit');
  document.querySelectorAll('[data-select-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (unitSelect) {
        unitSelect.value = btn.getAttribute('data-select-unit');
      }
    });
  });

  // Gallery Filtering & Lightbox
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      galleryItems.forEach((item) => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !show);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let activeItems = [];
  let lightboxIndex = 0;

  const openLightbox = (clickedItem) => {
    activeItems = galleryItems.filter((i) => !i.classList.contains('hidden'));
    lightboxIndex = activeItems.indexOf(clickedItem);
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const renderLightbox = () => {
    const item = activeItems[lightboxIndex];
    if (!item) return;
    const img = item.querySelector('img');
    const cap = item.querySelector('figcaption');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = cap ? cap.textContent : img.alt;
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + activeItems.length) % activeItems.length;
    renderLightbox();
  });
  lightboxNext.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % activeItems.length;
    renderLightbox();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev.click();
      if (e.key === 'ArrowRight') lightboxNext.click();
    }
    if (reelModal && reelModal.classList.contains('open') && e.key === 'Escape') {
      closeReel();
    }
  });

  // Instagram Reel Video Tour Modal (Depto 35 m² · 2 personas)
  const reelModal = document.getElementById('reelModal');
  const openReelBtn = document.getElementById('openReelModal');
  const closeReelBtn = document.getElementById('closeReelModal');
  const reelFrameHost = document.getElementById('reelFrameHost');
  const REEL_EMBED_URL = 'https://www.instagram.com/reel/DEdIvYJPx-1/embed/';

  const closeReel = () => {
    if (!reelModal) return;
    reelModal.classList.remove('open');
    reelModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (reelFrameHost) reelFrameHost.innerHTML = '';
  };

  if (openReelBtn && reelModal && reelFrameHost) {
    openReelBtn.addEventListener('click', () => {
      reelFrameHost.innerHTML = `<iframe src="${REEL_EMBED_URL}" title="Recorrido Depto Serrano para 2 personas" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`;
      reelModal.classList.add('open');
      reelModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }
  if (closeReelBtn) closeReelBtn.addEventListener('click', closeReel);
  if (reelModal) {
    reelModal.addEventListener('click', (e) => {
      if (e.target === reelModal) closeReel();
    });
  }

  // Booking Form -> Prefilled WhatsApp Message
  const bookingForm = document.getElementById('bookingForm');
  const checkinInput = document.getElementById('checkin');
  const checkoutInput = document.getElementById('checkout');

  // Set default min date to today
  const todayStr = new Date().toISOString().split('T')[0];
  if (checkinInput) checkinInput.min = todayStr;
  if (checkoutInput) checkoutInput.min = todayStr;

  if (checkinInput && checkoutInput) {
    checkinInput.addEventListener('change', () => {
      checkoutInput.min = checkinInput.value || todayStr;
      if (checkoutInput.value && checkoutInput.value < checkinInput.value) {
        checkoutInput.value = checkinInput.value;
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const checkin = checkinInput.value;
      const checkout = checkoutInput.value;
      const guests = document.getElementById('guests').value;
      const unit = document.getElementById('unit').value;
      const notes = document.getElementById('notes').value.trim();

      const formatDate = (d) => {
        if (!d) return '';
        const [y, m, day] = d.split('-');
        return `${day}/${m}/${y}`;
      };

      let msg = `Hola Ibena Casas Serranas! Quisiera consultar disponibilidad y tarifas:\n`;
      msg += `• Ingreso: ${formatDate(checkin)}\n`;
      msg += `• Egreso: ${formatDate(checkout)}\n`;
      msg += `• Huéspedes: ${guests}\n`;
      msg += `• Alojamiento: ${unit}`;
      if (notes) msg += `\n• Comentario: ${notes}`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Footer dynamic year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    const y = new Date().getFullYear();
    yearEl.textContent = y >= 2026 ? y : 2026;
  }

  // Scroll Reveal Observer (also immediately reveals elements already in/above viewport on hash loads)
  const reveals = document.querySelectorAll('.reveal');
  const checkImmediateReveals = () => {
    const vh = window.innerHeight || 800;
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 60) {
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
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
    checkImmediateReveals();
    window.addEventListener('hashchange', () => setTimeout(checkImmediateReveals, 50));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();
