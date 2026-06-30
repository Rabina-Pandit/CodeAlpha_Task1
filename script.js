(function () {
  "use strict";

  /* ═══════════════════════════════════════════════════════════════
     LAYER 3 — JAVASCRIPT LOGIC
     Central state: activeItems[], currentIndex, currentFilter
     ═══════════════════════════════════════════════════════════════ */

  const images = [
    { id: 1, title: "Forest Light", category: "nature", src: "https://picsum.photos/seed/forest1/800/1100" },
    { id: 2, title: "Glass Tower", category: "architecture", src: "https://picsum.photos/seed/arch1/900/600" },
    { id: 3, title: "Nebula Drift", category: "abstract", src: "https://picsum.photos/seed/abs1/700/800" },
    { id: 4, title: "Night Market", category: "urban", src: "https://picsum.photos/seed/urb1/800/600" },
    { id: 5, title: "Tide Pools", category: "ocean", src: "https://picsum.photos/seed/ocean1/900/700" },
    { id: 6, title: "Mountain Mist", category: "nature", src: "https://picsum.photos/seed/mist2/800/1000" },
    { id: 7, title: "Brutalist Block", category: "architecture", src: "https://picsum.photos/seed/arch2/700/950" },
    { id: 8, title: "Chromatic Burst", category: "abstract", src: "https://picsum.photos/seed/abs2/900/700" },
    { id: 9, title: "Alley Rain", category: "urban", src: "https://picsum.photos/seed/urb2/800/1100" },
    { id: 10, title: "Kelp Forest", category: "ocean", src: "https://picsum.photos/seed/ocean2/900/600" },
    { id: 11, title: "Golden Canopy", category: "nature", src: "https://picsum.photos/seed/nat3/700/900" },
    { id: 12, title: "Arch Bridge", category: "architecture", src: "https://picsum.photos/seed/arch3/900/650" },
    { id: 13, title: "Liquid Forms", category: "abstract", src: "https://picsum.photos/seed/abs3/800/800" },
    { id: 14, title: "Subway Glow", category: "urban", src: "https://picsum.photos/seed/urb3/900/700" },
    { id: 15, title: "Wave Break", category: "ocean", src: "https://picsum.photos/seed/ocean3/800/1000" },
    { id: 16, title: "Redwood Trail", category: "nature", src: "https://picsum.photos/seed/nat4/700/1050" },
    { id: 17, title: "Dome Interior", category: "architecture", src: "https://picsum.photos/seed/arch4/900/600" },
    { id: 18, title: "Fractal Edge", category: "abstract", src: "https://picsum.photos/seed/abs4/800/750" },
    { id: 19, title: "Rooftop Dusk", category: "urban", src: "https://picsum.photos/seed/urb4/800/600" },
    { id: 20, title: "Sea Horizon", category: "ocean", src: "https://picsum.photos/seed/ocean4/1000/700" },
    { id: 21, title: "Autumn Haze", category: "nature", src: "https://picsum.photos/seed/nat5/700/900" },
    { id: 22, title: "Steel Lattice", category: "architecture", src: "https://picsum.photos/seed/arch5/800/1100" },
    { id: 23, title: "Geometric Pulse", category: "abstract", src: "https://picsum.photos/seed/abs5/900/800" },
    { id: 24, title: "Neon Crossing", category: "urban", src: "https://picsum.photos/seed/urb5/800/650" },
  ];

  const state = {
    currentFilter: "all",
    activeItems: [],
    currentIndex: 0,
    imageFilterClass: "",
  };

  const galleryEl = document.getElementById("gallery");
  const visibleCountEl = document.getElementById("visibleCount");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTag = document.getElementById("lbTag");
  const lbTitle = document.getElementById("lbTitle");
  const lbCounter = document.getElementById("lbCounter");
  const lbThumbs = document.getElementById("lbThumbs");
  const kbHint = document.querySelector(".kb-hint");

  function syncActiveItems() {
    state.activeItems =
      state.currentFilter === "all"
        ? images.slice()
        : images.filter(function (img) {
            return img.category === state.currentFilter;
          });
  }

  function renderGallery(filter) {
    state.currentFilter = filter;
    syncActiveItems();
    visibleCountEl.textContent = String(state.activeItems.length);

    galleryEl.innerHTML = "";
    state.activeItems.forEach(function (img, idx) {
      const item = document.createElement("div");
      item.className = "gallery-item visible";
      item.dataset.index = String(idx);
      item.innerHTML =
        '<img src="' +
        img.src +
        '" alt="' +
        img.title +
        '" loading="lazy">' +
        '<div class="item-overlay">' +
        '<div class="item-tag">' +
        img.category +
        "</div>" +
        '<div class="item-title">' +
        img.title +
        "</div>" +
        "</div>" +
        '<div class="item-expand">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">' +
        '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>' +
        "</svg>" +
        "</div>";

      item.addEventListener("click", function () {
        openLightbox(idx);
      });

      galleryEl.appendChild(item);
    });
  }

  function setCategoryFilter(filter) {
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    renderGallery(filter);
  }

  function buildThumbs() {
    lbThumbs.innerHTML = "";
    state.activeItems.forEach(function (img, idx) {
      const thumb = document.createElement("div");
      thumb.className = "lb-thumb" + (idx === state.currentIndex ? " active" : "");
      thumb.innerHTML =
        '<img src="' + img.src + '" alt="' + img.title + '" loading="lazy">';
      thumb.addEventListener("click", function () {
        state.currentIndex = idx;
        updateLightbox();
      });
      lbThumbs.appendChild(thumb);
    });
  }

  function syncThumbs() {
    document.querySelectorAll(".lb-thumb").forEach(function (thumb, idx) {
      thumb.classList.toggle("active", idx === state.currentIndex);
    });
    const activeThumb = lbThumbs.querySelector(".lb-thumb.active");
    if (activeThumb) {
      activeThumb.scrollIntoView({ inline: "center", behavior: "smooth" });
    }
  }

  function applyImageFilter(className) {
    state.imageFilterClass = className;
    lbImg.className = className;
  }

  function updateLightbox() {
    const img = state.activeItems[state.currentIndex];
    if (!img) return;

    lbImg.style.opacity = "0";
    window.setTimeout(function () {
      lbImg.alt = img.title;
      
      // Set handlers BEFORE changing src
      lbImg.onerror = function () {
        lbImg.style.opacity = "1";
        lbTitle.textContent = "Image failed to load";
      };
      lbImg.onload = function () {
        lbImg.style.opacity = "1";
      };
      
      // Set src AFTER handlers are attached
      lbImg.src = img.src;
      lbImg.className = state.imageFilterClass;
      lbTag.textContent = img.category;
      lbTitle.textContent = img.title;
      lbCounter.textContent =
        state.currentIndex + 1 + " / " + state.activeItems.length;
      syncThumbs();
    }, 150);
  }

  function openLightbox(idx) {
    state.currentIndex = idx;
    buildThumbs();
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (kbHint) kbHint.classList.add("hidden");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (kbHint) kbHint.classList.remove("hidden");
  }

  function navigate(delta) {
    if (state.activeItems.length === 0) return;
    state.currentIndex =
      (state.currentIndex + delta + state.activeItems.length) %
      state.activeItems.length;
    updateLightbox();
  }

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setCategoryFilter(btn.dataset.filter);
    }, false);
  });

  document.getElementById("lbClose").addEventListener("click", closeLightbox, false);
  document.getElementById("lbPrev").addEventListener("click", function () {
    navigate(-1);
  }, false);
  document.getElementById("lbNext").addEventListener("click", function () {
    navigate(1);
  }, false);

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  }, false);

  document.querySelectorAll(".lb-filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".lb-filter-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      applyImageFilter(
        btn.dataset.lbfilter === "none" ? "" : btn.dataset.lbfilter
      );
    }, false);
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "ArrowLeft") navigate(-1);
    if (event.key === "ArrowRight") navigate(1);
    if (event.key === "Escape") closeLightbox();
  }, false);

  var touchStartX = 0;
  lightbox.addEventListener("touchstart", function (event) {
    touchStartX = event.touches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", function (event) {
    var dx = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      navigate(dx < 0 ? -1 : 1);
    }
  }, { passive: true });

  renderGallery("all");
})();
