/**
 * BOOKVERSE — Grand Book Exhibition Interactions
 * Handles:
 *  - Featured Books Collection rendering & category filtering
 *  - Bookstore Directory & Events category filtering
 *  - Interactive Book Detail Modal
 *  - Responsive Fullscreen Mobile Menu
 *  - Sticky Header, Hero Counters & Scroll Reveal animations
 */

(function () {
  "use strict";

  const BOOKS_CATALOG = [
    // Shop 01: The Literary Lounge
    {
      id: "ll-1",
      title: "The Velvet Crown",
      author: "Eleanor Vance",
      category: "Historical Fiction",
      filterKey: "fiction",
      badge: "Bestseller",
      shopName: "The Literary Lounge",
      stall: "Stall S-01",
      shopHref: "#shop-01",
      price: "[Sample: $28 · 15% Exhibition Offer]",
      cover: "assets/images/covers/ll-velvet-crown.svg",
      synopsis:
        "Set inside a winter conservatory in 1920s Europe, a forgotten archivist uncovers a gilded ledger linking three rival literary salons."
    },
    {
      id: "ll-2",
      title: "Midnight at the Salon",
      author: "Julian Mercer",
      category: "Contemporary Novel",
      filterKey: "fiction",
      badge: "Signed Edition",
      shopName: "The Literary Lounge",
      stall: "Stall S-01",
      shopHref: "#shop-01",
      price: "[Sample: $24 · Hardcover]",
      cover: "assets/images/covers/ll-midnight-salon.svg",
      synopsis:
        "Over one snowbound evening, seven strangers shelter inside an independent bookshop and trade the stories that reshaped their lives."
    },
    {
      id: "ll-3",
      title: "Letters from Vienna",
      author: "Clara Moretti",
      category: "Translated Literature",
      filterKey: "fiction",
      badge: "Curator Choice",
      shopName: "The Literary Lounge",
      stall: "Stall S-01",
      shopHref: "#shop-01",
      price: "[Sample: $22 · Gift Slipcase]",
      cover: "assets/images/covers/ll-letters-vienna.svg",
      synopsis:
        "An epistolary masterpiece following two correspondents across four decades of European music, cafés, and quiet resilience."
    },

    // Shop 02: Paper & Poetry
    {
      id: "pp-1",
      title: "Quiet Margins",
      author: "Nadia Solis",
      category: "Lyric Poetry",
      filterKey: "poetry",
      badge: "Chapbook",
      shopName: "Paper & Poetry",
      stall: "Stall S-02",
      shopHref: "#shop-02",
      price: "[Sample: $16 · Letterpress Wrap]",
      cover: "assets/images/covers/pp-quiet-margins.svg",
      synopsis:
        "Hand-stitched lyric poems meditating on coastal mornings, handmade paper, and the silences between spoken sentences."
    },
    {
      id: "pp-2",
      title: "Salt & Syllables",
      author: "Arjun Sen",
      category: "Indie Anthology",
      filterKey: "poetry",
      badge: "Fair Special",
      shopName: "Paper & Poetry",
      stall: "Stall S-02",
      shopHref: "#shop-02",
      price: "[Sample: $18 · Bilingual Edition]",
      cover: "assets/images/covers/pp-salt-syllables.svg",
      synopsis:
        "A bilingual anthology gathering verse and short lyric essays from twelve independent poets writing along maritime towns."
    },
    {
      id: "pp-3",
      title: "Notes for Rain",
      author: "Maren Lind",
      category: "Creative Writing",
      filterKey: "poetry",
      badge: "Signed Copy",
      shopName: "Paper & Poetry",
      stall: "Stall S-02",
      shopHref: "#shop-02",
      price: "[Sample: $15 · Cotton Stock]",
      cover: "assets/images/covers/pp-paper-lanterns.svg",
      synopsis:
        "Prose poems paired with open marginalia prompts designed to inspire daily notebook reflection and slow writing."
    },

    // Shop 03: Future Minds
    {
      id: "fm-1",
      title: "Neural Horizons",
      author: "Dr. K. Tanaka",
      category: "AI & Cognition",
      filterKey: "tech",
      badge: "Featured",
      shopName: "Future Minds",
      stall: "Stall S-03",
      shopHref: "#shop-03",
      price: "[Sample: $38 · Lab Guide Included]",
      cover: "assets/images/covers/fm-neural-horizons.svg",
      synopsis:
        "A clear, visual exploration of modern foundation models, mechanistic interpretability, and collaborative intelligence."
    },
    {
      id: "fm-2",
      title: "Quantum Patterns",
      author: "S. Alvarez",
      category: "Systems & Computing",
      filterKey: "tech",
      badge: "Tech Pick",
      shopName: "Future Minds",
      stall: "Stall S-03",
      shopHref: "#shop-03",
      price: "[Sample: $42 · Hardcover]",
      cover: "assets/images/covers/fm-quantum-patterns.svg",
      synopsis:
        "Bridging algorithmic thinking and quantum circuits with step-by-step diagrams for software engineers and university researchers."
    },
    {
      id: "fm-3",
      title: "Synthetic Dawn",
      author: "Elena Rostova",
      category: "Future Science",
      filterKey: "tech",
      badge: "Launch Title",
      shopName: "Future Minds",
      stall: "Stall S-03",
      shopHref: "#shop-03",
      price: "[Sample: $30 · Exhibition Bundle]",
      cover: "assets/images/covers/fm-synthetic-dawn.svg",
      synopsis:
        "Field dispatches on clean robotics, bio-inspired materials, and the ethical frameworks guiding next-decade innovation."
    },

    // Shop 04: Little Readers
    {
      id: "lr-1",
      title: "The Cloud Express",
      author: "Maya Lin",
      category: "Picture Book · Ages 4–7",
      filterKey: "kids",
      badge: "Family Pick",
      shopName: "Little Readers",
      stall: "Stall S-04",
      shopHref: "#shop-04",
      price: "[Sample: $14 · Pop-Up Spread]",
      cover: "assets/images/covers/lr-cloud-express.svg",
      synopsis:
        "A sky-high bedtime railway adventure where friendly cumulonimbus conductors deliver dreams across sleepy rooftops."
    },
    {
      id: "lr-2",
      title: "Barnaby the Fox",
      author: "Samir Patel",
      category: "Early Comic · Ages 6–9",
      filterKey: "kids",
      badge: "2-for-1 Offer",
      shopName: "Little Readers",
      stall: "Stall S-04",
      shopHref: "#shop-04",
      price: "[Sample: $12 · Paperback Comic]",
      cover: "assets/images/covers/lr-mango-fox.svg",
      synopsis:
        "Barnaby opens a woodland bakery and solves neighborhood mysteries with kindness, humor, and clever comic panels."
    },
    {
      id: "lr-3",
      title: "Treehouse Galaxy",
      author: "Pippa Brooks",
      category: "STEM Adventure · Ages 8–12",
      filterKey: "kids",
      badge: "Activity Kit",
      shopName: "Little Readers",
      stall: "Stall S-04",
      shopHref: "#shop-04",
      price: "[Sample: $16 · Includes Star Map]",
      cover: "assets/images/covers/lr-starlight-tree.svg",
      synopsis:
        "Three young backyard astronomers turn an oak treehouse into an observatory and chart constellations across the seasons."
    },

    // Shop 05: The Vintage Chapter
    {
      id: "vc-1",
      title: "Atlas of Lost Empires",
      author: "H. Blackwood",
      category: "Historical Cartography",
      filterKey: "vintage",
      badge: "Collector Folio",
      shopName: "The Vintage Chapter",
      stall: "Stall S-05",
      shopHref: "#shop-05",
      price: "[Sample: $54 · Linen Hardcover]",
      cover: "assets/images/covers/vc-atlas-empires.svg",
      synopsis:
        "Restored plate reproductions of classical trade routes, maritime compass charts, and historical architectural engravings."
    },
    {
      id: "vc-2",
      title: "The Herbalist Folio",
      author: "E. Ashford",
      category: "Facsimile Edition",
      filterKey: "vintage",
      badge: "Numbered",
      shopName: "The Vintage Chapter",
      stall: "Stall S-05",
      shopHref: "#shop-05",
      price: "[Sample: $46 · Archival Sleeve]",
      cover: "assets/images/covers/vc-botanical-folio.svg",
      synopsis:
        "A museum-grade facsimile of nineteenth-century botanical woodcuts paired with modern historical provenance notes."
    },
    {
      id: "vc-3",
      title: "Chronicles in Sepia",
      author: "T. Hargreaves",
      category: "Classic Literature",
      filterKey: "vintage",
      badge: "Heritage Set",
      shopName: "The Vintage Chapter",
      stall: "Stall S-05",
      shopHref: "#shop-05",
      price: "[Sample: $39 · Slipcase Edition]",
      cover: "assets/images/covers/vc-chronicles-ink.svg",
      synopsis:
        "Annotated classic essays on civic libraries, typography, and early printmakers bound in gold-stamped olive cloth."
    },

    // Shop 06: Creative Canvas
    {
      id: "cc-1",
      title: "Form & Ratio",
      author: "Dieter Krause",
      category: "Architecture Monograph",
      filterKey: "art",
      badge: "Gallery Pick",
      shopName: "Creative Canvas",
      stall: "Stall S-06",
      shopHref: "#shop-06",
      price: "[Sample: $52 · Oversized Hardcover]",
      cover: "assets/images/covers/cc-bauhaus-form.svg",
      synopsis:
        "A visual study of modernist concrete pavilions, daylight geometry, and modular exhibition proportions."
    },
    {
      id: "cc-2",
      title: "Cobalt Spaces",
      author: "Sofia Rossi",
      category: "Fine Art Photography",
      filterKey: "art",
      badge: "Signed Print",
      shopName: "Creative Canvas",
      stall: "Stall S-06",
      shopHref: "#shop-06",
      price: "[Sample: $48 · Exhibition Edition]",
      cover: "assets/images/covers/cc-cobalt-monograph.svg",
      synopsis:
        "Large-format twilight architectural photography examining ultramarine facades, shadow geometry, and urban stillness."
    },
    {
      id: "cc-3",
      title: "Kinetic Grid",
      author: "Kenji Sato",
      category: "Graphic Design",
      filterKey: "art",
      badge: "Bestseller",
      shopName: "Creative Canvas",
      stall: "Stall S-06",
      shopHref: "#shop-06",
      price: "[Sample: $44 · Swiss Binding]",
      cover: "assets/images/covers/cc-type-kinetic.svg",
      synopsis:
        "Contemporary poster design, kinetic letterforms, and asymmetric Swiss editorial layouts with lay-flat exposed spine binding."
    }
  ];

  const bookMap = new Map(BOOKS_CATALOG.map((book) => [book.id, book]));

  /* 1. Sticky Header State */
  const header = document.getElementById("site-header");
  const heroImage = document.querySelector(".hero-bg-img");
  const backToTop = document.getElementById("back-to-top");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let scrollFrame = null;
  const updateScrollEffects = () => {
    if (scrollFrame !== null) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = null;
      const scrollY = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", scrollY > 36);
      if (backToTop) {
        const isVisible = scrollY > 640;
        backToTop.classList.toggle("is-visible", isVisible);
        backToTop.setAttribute("aria-hidden", String(!isVisible));
        backToTop.tabIndex = isVisible ? 0 : -1;
      }
      if (heroImage && !prefersReducedMotion) {
        heroImage.style.setProperty("--hero-parallax-y", `${Math.min(scrollY * 0.12, 72)}px`);
      }
    });
  };
  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  updateScrollEffects();

  /* 2. Fullscreen Mobile Menu */
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileMenu = document.getElementById("mobile-menu");

  const setMenuState = (open) => {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && menuClose) {
      menuClose.focus();
    } else if (!open) {
      menuToggle.focus();
    }
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => setMenuState(true));
  }
  if (menuClose) {
    menuClose.addEventListener("click", () => setMenuState(false));
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });
  }

  /* 3. Bookstore Directory Filter */
  const shopFilterBtns = document.querySelectorAll("[data-shop-filter]");
  const directoryCards = document.querySelectorAll("#directory-grid .dir-card");

  shopFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-shop-filter");
      shopFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      directoryCards.forEach((card) => {
        const match = target === "all" || card.getAttribute("data-category") === target;
        card.classList.remove("is-visible");
        card.classList.toggle("is-hidden", !match);
        if (match) window.requestAnimationFrame(() => card.classList.add("is-visible"));
      });
    });
  });

  /* 4. Render & Filter Featured Books Collection */
  const featuredGrid = document.getElementById("featured-books-grid");
  const bookFilterBtns = document.querySelectorAll("[data-book-filter]");
  let revealObserver = null;

  const renderFeaturedBooks = (filterKey) => {
    if (!featuredGrid) return;
    const filtered =
      filterKey === "all"
        ? BOOKS_CATALOG.filter((_, idx) => idx % 3 !== 2) // 12 curated highlights across all 6 shops
        : BOOKS_CATALOG.filter((b) => b.filterKey === filterKey);

    featuredGrid.innerHTML = filtered
    .map(
      (book, index) => `
      <article class="collection-card reveal" style="--reveal-delay: ${Math.min(index, 5) * 70}ms">
          <div class="collection-cover">
            <img src="${book.cover}" alt="Book cover of ${book.title} by ${book.author}" loading="lazy">
            <span class="collection-tag">${book.badge}</span>
          </div>
          <span class="collection-shop-pill">${book.stall} · ${book.shopName}</span>
          <h3>${book.title}</h3>
          <p class="collection-author">${book.author} &middot; ${book.category}</p>
          <div class="collection-foot">
            <span>${book.price}</span>
            <button type="button" class="book-detail-trigger" data-book-id="${book.id}">Details</button>
          </div>
        </article>`
      )
      .join("");
    if (revealObserver) {
      featuredGrid.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    } else {
      featuredGrid.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  };

  renderFeaturedBooks("all");

  bookFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterKey = btn.getAttribute("data-book-filter");
      bookFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderFeaturedBooks(filterKey);
    });
  });

  /* 5. Events Filter */
  const eventFilterBtns = document.querySelectorAll("[data-event-filter]");
  const eventCards = document.querySelectorAll("#events-grid .event-glass-card");

  eventFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-event-filter");
      eventFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      eventCards.forEach((card) => {
        const match = target === "all" || card.getAttribute("data-event-type") === target;
        card.classList.remove("is-visible");
        card.classList.toggle("is-hidden", !match);
        if (match) window.requestAnimationFrame(() => card.classList.add("is-visible"));
      });
    });
  });

  /* 6. Interactive Book Detail Modal */
  const modal = document.getElementById("book-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalCover = document.getElementById("modal-book-cover");
  const modalShopBadge = document.getElementById("modal-shop-badge");
  const modalTitle = document.getElementById("modal-book-title");
  const modalAuthor = document.getElementById("modal-book-author");
  const modalCategory = document.getElementById("modal-book-category");
  const modalSynopsis = document.getElementById("modal-book-synopsis");
  const modalPrice = document.getElementById("modal-book-price");
  const modalVisitShop = document.getElementById("modal-visit-shop");
  let lastTrigger = null;

  const openBookModal = (bookId, triggerEl) => {
    const book = bookMap.get(bookId);
    if (!book || !modal) return;
    lastTrigger = triggerEl || null;

    modalCover.src = book.cover;
    modalCover.alt = `Book cover of ${book.title}`;
    modalShopBadge.textContent = `${book.stall} · ${book.shopName}`;
    modalTitle.textContent = book.title;
    modalAuthor.textContent = `By ${book.author}`;
    modalCategory.textContent = `${book.category} · ${book.badge}`;
    modalSynopsis.textContent = book.synopsis;
    modalPrice.textContent = book.price;
    modalVisitShop.setAttribute("href", book.shopHref);
    modalVisitShop.textContent = `Visit ${book.shopName} (${book.stall}) →`;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  };

  const closeBookModal = () => {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target instanceof Element
      ? event.target.closest(".book-detail-trigger")
      : null;
    if (trigger) {
      const id = trigger.getAttribute("data-book-id");
      openBookModal(id, trigger);
    }
  });

  if (modalClose) modalClose.addEventListener("click", closeBookModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeBookModal);
  if (modalVisitShop) modalVisitShop.addEventListener("click", closeBookModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && modal.classList.contains("is-open")) {
        closeBookModal();
      } else if (mobileMenu && mobileMenu.classList.contains("is-open")) {
        setMenuState(false);
      }
    }
    if (event.key === "Tab") {
      const activeDialog = modal && modal.classList.contains("is-open")
        ? modal.querySelector(".book-modal-dialog")
        : mobileMenu && mobileMenu.classList.contains("is-open")
          ? mobileMenu
          : null;
      if (!activeDialog) return;
      const focusable = Array.from(
        activeDialog.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])")
      ).filter((el) => el.getClientRects().length > 0);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !activeDialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !activeDialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* 7. Scroll Reveal & Hero Counter Animations */
  const revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* 8. Fine-pointer depth interaction for pavilion and book cards */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const tiltCards = document.querySelectorAll(
      ".dir-card, .lounge-book-card, .poetry-book-item, .future-book-card, .kids-book-card, .vintage-plate-card, .canvas-work-card, .collection-card"
    );
    tiltCards.forEach((card) => {
      let tiltFrame = null;
      card.addEventListener("pointermove", (event) => {
        if (tiltFrame !== null) return;
        tiltFrame = window.requestAnimationFrame(() => {
          tiltFrame = null;
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          card.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
          card.style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`);
        });
      });
      card.addEventListener("pointerleave", () => {
        if (tiltFrame !== null) {
          window.cancelAnimationFrame(tiltFrame);
          tiltFrame = null;
        }
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  const statNumbers = document.querySelectorAll(".stat-number");
  const animateCounter = (el) => {
    const target = Number(el.getAttribute("data-target")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    if (prefersReducedMotion) {
      el.textContent = `${target.toLocaleString()}${suffix}`;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      el.textContent = `${val.toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNumbers.forEach((el) => statsObserver.observe(el));
  } else {
    statNumbers.forEach((el) => animateCounter(el));
  }
})();
