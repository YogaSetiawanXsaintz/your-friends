/* ============================================================
   Your Friends — script utama
   ============================================================ */

/* ---- KONFIGURASI DOWNLOAD (ubah di sini) ----
   Isi dengan link APK, contoh:
   const DOWNLOAD_URL = "http://www.mediafire.com/file/41cottzefcy3vpr/Your_Friends.apk";
   Kalau kosong (""), tombol tampil NONAKTIF dengan label "Segera hadir".
   Kalau diisi, tombol otomatis AKTIF dan mengarah ke link tersebut. */
const DOWNLOAD_URL = "https://download2285.mediafire.com/3bfgj5t7uscgDvUNH5mfkchEyyLXEgEg62T2BTQx-5Hy9gqwCMIu31p9fANmm2hHyC_c6LkKgUL0uYMR2dpRgCMzfO0x7djzAwFERvrKy-3YisC0Qz5KH5SBxvXdjbK-ohqbHkSF6G-3hCL3ZBAV3J9_fI2Bv_t4KW-xZepN4VcAxDE/41cottzefcy3vpr/Your+Friends.apk";

/* ---- KONFIGURASI AI PREMIUM (ubah di sini) ----
   Isi dengan link aktivasi/langganan AI Premium (jika ada).
   Kalau kosong (""), tombol "Aktifkan AI Premium" tampil NONAKTIF
   dengan label "Segera hadir". Kalau diisi, tombol otomatis AKTIF. */
const PREMIUM_URL = "";

/* ============================================================ */

(function () {
  "use strict";

  /* ---------- Tombol Download APK ---------- */
  const btnDownload = document.getElementById("btn-download");
  const dlStatus = document.getElementById("dl-status");

  if (btnDownload) {
    if (DOWNLOAD_URL && DOWNLOAD_URL.trim() !== "") {
      // Aktif
      btnDownload.href = DOWNLOAD_URL;
      btnDownload.classList.remove("is-disabled");
      btnDownload.setAttribute("aria-disabled", "false");
      if (dlStatus) {
        dlStatus.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> APK siap diunduh';
      }
    } else {
      // Nonaktif
      btnDownload.removeAttribute("href");
      btnDownload.classList.add("is-disabled");
      btnDownload.setAttribute("aria-disabled", "true");
      if (dlStatus) {
        dlStatus.innerHTML = '<i class="fa-solid fa-hourglass-half" aria-hidden="true"></i> Segera hadir';
      }
    }
  }

  /* ---------- Tombol AI Premium ---------- */
  const btnPremium = document.getElementById("btn-premium");
  const premiumStatus = document.getElementById("premium-status");

  if (btnPremium) {
    if (PREMIUM_URL && PREMIUM_URL.trim() !== "") {
      // Aktif
      btnPremium.href = PREMIUM_URL;
      btnPremium.classList.remove("is-disabled");
      btnPremium.setAttribute("aria-disabled", "false");
      if (premiumStatus) {
        premiumStatus.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> Aktif — lanjutkan pembayaran di aplikasi';
      }
    } else {
      // Nonaktif
      btnPremium.removeAttribute("href");
      btnPremium.classList.add("is-disabled");
      btnPremium.setAttribute("aria-disabled", "true");
      if (premiumStatus) {
        premiumStatus.innerHTML = '<i class="fa-solid fa-hourglass-half" aria-hidden="true"></i> Segera hadir';
      }
    }
  }

  /* ---------- Navbar: menu mobile + efek scroll ---------- */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  window.addEventListener("scroll", function () {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 10);
  }, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    });
    // Tutup menu setelah link diklik
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
    // Tutup menu kalau klik di luar
    document.addEventListener("click", function (e) {
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Scrollspy: menu utama ---------- */
  const mainSections = ["fitur", "premium", "galeri", "tutorial", "faq"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  const mainAnchors = navLinks
    ? Array.from(navLinks.querySelectorAll('a[href^="#"]'))
    : [];

  function docTop(el) {
    // Posisi vertikal elemen terhadap dokumen (aman untuk elemen bersarang)
    return el.getBoundingClientRect().top + window.scrollY;
  }

  function spyMain() {
    const pos = window.scrollY + window.innerHeight * 0.32;
    let current = "";
    mainSections.forEach(function (sec) {
      if (docTop(sec) <= pos) current = sec.id;
    });
    mainAnchors.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }

  /* ---------- Scrollspy: sidebar tutorial ---------- */
  const tutSteps = Array.from(document.querySelectorAll(".tut-step"));
  const tnavItems = Array.from(document.querySelectorAll(".tnav-item"));

  function spyTutorial() {
    const pos = window.scrollY + window.innerHeight * 0.38;
    let current = "";
    tutSteps.forEach(function (step) {
      if (docTop(step) <= pos) current = step.id;
    });
    tnavItems.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }

  let ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        spyMain();
        spyTutorial();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  spyMain();
  spyTutorial();

  /* ---------- Animasi reveal saat scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Carousel galeri ---------- */
  const viewport = document.getElementById("car-viewport");
  const prevBtn = document.getElementById("car-prev");
  const nextBtn = document.getElementById("car-next");
  const dotsWrap = document.getElementById("car-dots");

  if (viewport) {
    const slides = Array.from(viewport.querySelectorAll(".car-slide"));

    // Titik navigasi
    let dots = [];
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Ke screenshot " + (i + 1));
        b.addEventListener("click", function () {
          goTo(i);
        });
        dotsWrap.appendChild(b);
      });
      dots = Array.from(dotsWrap.children);
    }

    function slideStep() {
      if (slides.length < 2) return viewport.clientWidth;
      return slides[1].offsetLeft - slides[0].offsetLeft;
    }

    function goTo(i) {
      const clamped = Math.max(0, Math.min(i, slides.length - 1));
      viewport.scrollTo({ left: clamped * slideStep(), behavior: "smooth" });
    }

    function currentIndex() {
      return Math.round(viewport.scrollLeft / slideStep());
    }

    function syncDots() {
      const idx = currentIndex();
      dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); });
    }
    viewport.addEventListener("scroll", syncDots, { passive: true });
    syncDots();

    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(currentIndex() - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(currentIndex() + 1); });

    // Navigasi keyboard saat viewport fokus
    viewport.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex() - 1); }
    });

    // Drag / geser dengan mouse
    let isDown = false, startX = 0, startLeft = 0, moved = false;
    viewport.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return; // sentuhan sudah native scroll
      isDown = true; moved = false;
      startX = e.clientX;
      startLeft = viewport.scrollLeft;
      viewport.classList.add("dragging");
    });
    window.addEventListener("pointermove", function (e) {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      viewport.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!isDown) return;
      isDown = false;
      viewport.classList.remove("dragging");
      if (moved) goTo(currentIndex());
    });

    // Tap gambar tanpa drag tidak perlu dicegah; tidak ada link di slide.
  }

  /* ---------- Demo kode room: tersamar, terlihat 30 detik ---------- */
  const demoBtn = document.getElementById("code-demo-btn");
  const demoVal = document.getElementById("code-demo-value");

  if (demoBtn && demoVal) {
    const masked = "YF-&bull;&bull;&bull;&bull;-&bull;&bull;&bull;&bull;";
    const example = "YF-8RQ2-KM7X";
    let demoTimer = null;

    demoBtn.addEventListener("click", function () {
      if (demoTimer) {
        // Sembunyikan lebih awal
        clearTimeout(demoTimer);
        demoTimer = null;
        hideCode();
        return;
      }
      demoVal.innerHTML = example;
      demoVal.classList.add("revealed");
      demoBtn.innerHTML = '<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> Sembunyikan';
      let left = 30;
      demoVal.title = "Terlihat " + left + " detik lagi";
      demoTimer = setInterval(function () {
        left -= 1;
        demoVal.title = "Terlihat " + left + " detik lagi";
        if (left <= 0) {
          clearInterval(demoTimer);
          demoTimer = null;
          hideCode();
        }
      }, 1000);
      demoBtn.dataset.state = "shown";
    });

    function hideCode() {
      demoVal.innerHTML = masked;
      demoVal.classList.remove("revealed");
      demoVal.removeAttribute("title");
      demoBtn.innerHTML = '<i class="fa-solid fa-eye" aria-hidden="true"></i> Lihat kode';
      delete demoBtn.dataset.state;
    }
  }
})();
