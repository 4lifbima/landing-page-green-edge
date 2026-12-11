/**
 * GREEN EDGE Phase 3 — Gorontalo Workshop
 * Interactive behaviors: sticky navbar, mobile drawer, agenda tabs,
 * animated progress bars, scroll reveal, and technical specification modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyNavbar();
  initMobileNav();
  initScrollSpy();
  initAgendaTabs();
  initScrollReveal();
  initProgressBars();
  initDetailModal();
});

/* 1. Sticky navbar elevation */
function initStickyNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* 2. Mobile drawer navigation */
function initMobileNav() {
  const toggleBtn = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const iconEl = toggleBtn ? toggleBtn.querySelector('iconify-icon') : null;
  if (!toggleBtn || !mobileNav) return;

  const setOpen = (open) => {
    mobileNav.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (iconEl) {
      iconEl.setAttribute('icon', open ? 'solar:close-linear' : 'solar:hamburger-menu-linear');
    }
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('is-open');
    setOpen(!isOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

/* 3. Scroll spy active state for navbar links */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* 4. Interactive Phase 3 Agenda Tabs */
function initAgendaTabs() {
  const tabBtns = document.querySelectorAll('[data-tab-target]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');
  if (!tabBtns.length || !tabPanels.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab-target');

      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      tabPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.getAttribute('data-tab-panel') === target);
      });
    });
  });
}

/* 5. Smooth scroll reveal */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* 6. Animated progress bars in About section */
function initProgressBars() {
  const bars = document.querySelectorAll('.progress-item__fill[data-progress]');
  if (!bars.length) return;

  const animate = (el) => {
    const value = el.getAttribute('data-progress') || '0';
    el.style.width = `${value}%`;
  };

  if (!('IntersectionObserver' in window)) {
    bars.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  bars.forEach((bar) => observer.observe(bar));
}

/* 7. Technical Detail Modal for the 3 Core Pillars */
const PILLAR_DETAILS = {
  edge: {
    icon: 'solar:cpu-bolt-linear',
    title: 'Camera Trap Infrared & Edge AI',
    lead: 'Unit perangkat tepi GREEN EDGE dirancang agar dapat mengambil gambar, menjalankan inferensi AI lokal, dan mengompresi data secara mandiri di kawasan hutan minim sinyal.',
    points: [
      'Komputasi Lokal: Raspberry Pi 3B+ memproses citra satwa liar langsung pada perangkat (edge computing).',
      'Akuisisi Citra & Deteksi Gerak: Kamera Arducam infrared dipadukan dengan sensor PIR dan catu daya lapangan.',
      'Klasifikasi AI Awal & Kompresi: Identifikasi awal satwa menggunakan kecerdasan buatan lokal beserta penyimpanan log dan gambar cadangan.',
      'Uji Validasi End-to-End: Memastikan kestabilan startup, capture, inferensi AI, kompresi, hingga pencatatan metadata di kondisi hutan representatif.'
    ]
  },
  lorawan: {
    icon: 'solar:satellite-linear',
    title: 'Komunikasi LoRa / LoRaWAN & Dashboard Monitoring',
    lead: 'Transmisi data konservasi berdaya rendah memungkinkan metadata deteksi dan informasi gambar dikirim dari titik hutan menuju sistem pemantauan terpusat.',
    points: [
      'Transceiver Jarak Jauh: Modul LoRa TTGO mengirimkan paket metadata dan hasil citra terkompresi dari camera trap ke gateway.',
      'Gateway & Backhaul Fleksibel: Verifikasi jalur komunikasi gateway menuju The Things Network (TTN) dengan opsi backhaul Starlink atau 4G.',
      'Dashboard Pemantauan: Menampilkan status perangkat, log transmisi, metadata deteksi, dan gambar terkompresi untuk pengguna lokal.',
      'Mitigasi Offline: Penyimpanan lokal otomatis sebagai cadangan apabila terjadi gangguan konektivitas LoRa di lapangan.'
    ]
  },
  cascading: {
    icon: 'solar:users-group-two-rounded-linear',
    title: 'Cascading Knowledge Transfer & Serah Terima (BAST)',
    lead: 'Phase 3 tidak mengulang pelatihan dasar dari tim Monash, melainkan menguji keberlanjutan kemampuan 3 pelatih lokal UNG untuk mengajar secara mandiri.',
    points: [
      'Tahap 1 — Train-the-Trainer (11 Des · 15.00–18.30 WITA): Transfer pengetahuan teknis, praktik operasi, dan simulasi teach-back bagi 3 calon pelatih lokal.',
      'Tahap 2 — Uji Lapangan Hutan (12–13 Des): Deployment dan troubleshooting bersama di Hutan Pendidikan Gorontalo / area Huidu Damar / Hutan Nantu.',
      'Tahap 3 — Cascading Workshop (14 Des · 09.00–12.00 WITA): Muchlis Polin, Alif Bima Pradana, dan Nur’ain Pratiwi memimpin pelatihan bagi ±20 peserta dengan supervisi Muhammad Bondan Vitto Ramadhan.',
      'Tahap 4 — Handover & Close-out: Penandatanganan BAST, verifikasi daftar inventaris 1–2 unit prototipe + gateway + handbook, dan pelaporan akhir ke APNIC Foundation.'
    ]
  }
};

function initDetailModal() {
  const modal = document.getElementById('detailModal');
  const closeBtn = document.getElementById('modalClose');
  const iconEl = document.getElementById('modalIcon');
  const titleEl = document.getElementById('modalTitle');
  const leadEl = document.getElementById('modalLead');
  const listEl = document.getElementById('modalList');

  if (!modal) return;

  const openModal = (key) => {
    const data = PILLAR_DETAILS[key];
    if (!data) return;

    iconEl.setAttribute('icon', data.icon);
    titleEl.textContent = data.title;
    leadEl.textContent = data.lead;
    listEl.innerHTML = data.points
      .map(
        (point) => `
        <li>
          <iconify-icon icon="solar:check-circle-linear"></iconify-icon>
          <span>${point}</span>
        </li>`
      )
      .join('');

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(trigger.getAttribute('data-modal-open'));
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

