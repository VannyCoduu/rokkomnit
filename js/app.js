(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "className") node.className = v;
      else if (k === "textContent") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (v !== undefined && v !== null) node.setAttribute(k, v);
    });
    children.forEach((child) => {
      if (child) node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  };

  // Toast feedback
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`បានចម្លង ${label}៖ ${text}`);
    } catch {
      showToast(`${label}៖ ${text}`);
    }
  }

  // Render topic chips from config
  function renderTopics() {
    const strip = $("#topicStrip");
    if (!strip) return;
    SITE_CONFIG.topics.forEach((topic) => {
      strip.appendChild(el("span", { className: "topic-chip", textContent: topic }));
    });
  }

  // Row of 45° tilted 3D book-cubes (infinite smooth gliding marquee)
  const MARQUEE_SPEED_PX_PER_SEC = 38;
  let scrollX = 0; // positive advances row leftward
  let targetScrollX = null;
  let halfTrackWidth = 0;
  let activeBookIndex = 0;
  let hoveredBookIdx = -1;
  let isUserPaused = prefersReducedMotion;
  let isHoverPaused = false;
  let isInfoHoverPaused = false;
  let isDragging = false;
  let dragMoved = false;
  let lastFrameTs = 0;
  let cubeSlots = [];
  let activeBookFilter = "all";

  function buildMetaLabel(book) {
    const parts = [];
    if (book.duration) parts.push(`⏱ ${book.duration}`);
    if (book.price) parts.push(`💰 ${book.price}`);
    return parts.join(" • ");
  }

  function wrapBookIdx(i) {
    return ((i % BOOKS.length) + BOOKS.length) % BOOKS.length;
  }

  function measureTrack() {
    const track = $("#cubeRowTrack");
    if (!track) return;
    halfTrackWidth = track.scrollWidth / 2;
  }

  function getStepPx() {
    if (!halfTrackWidth) return 212;
    return halfTrackWidth / BOOKS.length;
  }

  function normalizeScrollX(x) {
    if (!halfTrackWidth) return x;
    let nx = x % halfTrackWidth;
    if (nx < 0) nx += halfTrackWidth;
    return nx;
  }

  function applyTrackTransform() {
    const track = $("#cubeRowTrack");
    if (!track) return;
    const norm = normalizeScrollX(scrollX);
    scrollX = norm;
    track.style.transform = `translate3d(-${norm.toFixed(2)}px, 0, 0)`;

    const idx = wrapBookIdx(Math.round(norm / getStepPx()));
    if (idx !== activeBookIndex) {
      activeBookIndex = idx;
      updateSliderUI();
    }
  }

  function showCubeInfo(bookIdx, activeSlot) {
    const book = BOOKS[bookIdx];
    const panel = $("#ringInfoPanel");
    const idle = $(".ring-info-idle");
    const content = $("#ringInfoContent");
    if (!book || !panel || !content) return;

    $("#ringInfoCat").textContent = book.categoryLabel;
    $("#ringInfoSeries").textContent = book.badge;
    const metaNode = $("#ringInfoMeta");
    const metaLabel = buildMetaLabel(book);
    if (metaLabel) {
      metaNode.textContent = metaLabel;
      metaNode.hidden = false;
    } else {
      metaNode.hidden = true;
    }
    $("#ringInfoTitleKm").textContent = book.titleKm;
    $("#ringInfoTitleEn").textContent = book.titleEn;
    $("#ringInfoSummary").textContent = book.summary;

    const ptsList = $("#ringInfoPoints");
    ptsList.innerHTML = "";
    book.highlights.forEach((pt) => ptsList.appendChild(el("li", { textContent: pt })));

    const openBtn = $("#ringInfoOpenModal");
    openBtn.onclick = () => openBookModal(book);

    if (idle) idle.hidden = true;
    content.hidden = false;
    panel.classList.add("is-active");
    cubeSlots.forEach((slot) => slot.classList.toggle("is-hovered", slot === activeSlot));
    updateSliderUI();
  }

  function hideCubeInfo() {
    const panel = $("#ringInfoPanel");
    const idle = $(".ring-info-idle");
    const content = $("#ringInfoContent");
    hoveredBookIdx = -1;
    cubeSlots.forEach((slot) => slot.classList.remove("is-hovered"));
    if (content) content.hidden = true;
    if (idle) idle.hidden = false;
    if (panel) panel.classList.remove("is-active");
    updateSliderUI();
  }

  function buildIsoCubeButton(book, bookIdx, isClone) {
    const slot = el("button", {
      className: "iso-slot",
      type: "button",
      tabIndex: isClone ? "-1" : "0",
      "aria-hidden": isClone ? "true" : null,
      "aria-label": `${book.titleKm} (${book.titleEn}) — ដាក់ mouse ដើម្បីមើលសង្ខេប ឬចុចដើម្បីបើក`,
      onClick: (e) => {
        if (dragMoved) {
          e.preventDefault();
          return;
        }
        openBookModal(book);
      }
    }, [
      el("span", { className: "iso-shadow", "aria-hidden": "true" }),
      el("span", { className: "iso-cube" }, [
        el("span", { className: "iso-front" }, [
          el("img", {
            src: book.image,
            width: "900",
            height: "1200",
            alt: isClone ? "" : `${book.titleKm} (${book.titleEn})`,
            loading: "eager",
            decoding: "async"
          })
        ])
      ])
    ]);

    slot.addEventListener("mouseenter", () => {
      if (isDragging) return;
      hoveredBookIdx = bookIdx;
      isHoverPaused = true;
      showCubeInfo(bookIdx, slot);
    });
    slot.addEventListener("mouseleave", () => {
      isHoverPaused = false;
      setTimeout(() => {
        if (!isHoverPaused && !isInfoHoverPaused) hideCubeInfo();
      }, 80);
    });
    slot.addEventListener("focus", () => {
      if (!slot.matches(":focus-visible")) return;
      hoveredBookIdx = bookIdx;
      isHoverPaused = true;
      showCubeInfo(bookIdx, slot);
    });
    slot.addEventListener("blur", () => {
      isHoverPaused = false;
      setTimeout(() => {
        if (!isHoverPaused && !isInfoHoverPaused) hideCubeInfo();
      }, 80);
    });

    return slot;
  }

  function renderHeroSlider() {
    const track = $("#cubeRowTrack");
    const dots = $("#sliderDots");
    if (!track || !dots) return;

    // Build two identical passes for seamless infinite horizontal scrolling
    [false, true].forEach((isClone) => {
      BOOKS.forEach((book, idx) => {
        const slot = buildIsoCubeButton(book, idx, isClone);
        track.appendChild(slot);
        cubeSlots.push(slot);
      });
    });

    BOOKS.forEach((book, idx) => {
      const dot = el("button", {
        className: `slider-dot${idx === 0 ? " is-active" : ""}`,
        type: "button",
        "aria-label": `រំកិលទៅសៀវភៅទី ${idx + 1}: ${book.titleKm}`,
        onClick: () => goToBook(idx)
      });
      dots.appendChild(dot);
    });

    measureTrack();
    updateSliderUI();
    window.addEventListener("resize", () => {
      measureTrack();
      applyTrackTransform();
    });
    requestAnimationFrame(tickMarquee);
  }

  function updateSliderUI() {
    const counter = $("#sliderCounter");
    const dots = document.querySelectorAll(".slider-dot");
    const shownIdx = hoveredBookIdx >= 0 ? hoveredBookIdx : activeBookIndex;
    if (counter) counter.textContent = `${shownIdx + 1} / ${BOOKS.length}`;
    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === shownIdx));
  }

  function stepRow(dir) {
    const step = getStepPx();
    const base = targetScrollX !== null ? targetScrollX : scrollX;
    targetScrollX = base + dir * step;
  }

  function goToBook(bookIdx) {
    const target = wrapBookIdx(bookIdx);
    targetScrollX = target * getStepPx();
    activeBookIndex = target;
    updateSliderUI();
  }

  function tickMarquee(ts) {
    if (!lastFrameTs) lastFrameTs = ts;
    const dt = Math.min(0.05, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;

    const modal = $("#bookModal");
    const modalOpen = modal && modal.classList.contains("is-open");
    const paused = isUserPaused || isHoverPaused || isInfoHoverPaused || isDragging || modalOpen || document.hidden;

    if (targetScrollX !== null && !isDragging) {
      const diff = targetScrollX - scrollX;
      if (Math.abs(diff) < 0.8) {
        scrollX = targetScrollX;
        targetScrollX = null;
      } else {
        scrollX += diff * Math.min(1, dt * 8.5);
      }
      applyTrackTransform();
    } else if (!paused) {
      scrollX += MARQUEE_SPEED_PX_PER_SEC * dt;
      applyTrackTransform();
    }

    requestAnimationFrame(tickMarquee);
  }

  function bindSliderControls() {
    const prevBtn = $("#btnPrevSlide");
    const nextBtn = $("#btnNextSlide");
    const toggleBtn = $("#btnToggleAuto");
    const viewport = $("#cubeRowViewport");
    const infoPanel = $("#ringInfoPanel");

    if (prevBtn) prevBtn.addEventListener("click", () => stepRow(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepRow(1));

    if (infoPanel) {
      infoPanel.addEventListener("mouseenter", () => {
        if (hoveredBookIdx >= 0) isInfoHoverPaused = true;
      });
      infoPanel.addEventListener("mouseleave", () => {
        isInfoHoverPaused = false;
        setTimeout(() => {
          if (!isHoverPaused && !isInfoHoverPaused) hideCubeInfo();
        }, 80);
      });
    }

    if (toggleBtn) {
      const syncToggleLabel = () => {
        toggleBtn.textContent = isUserPaused ? "▶" : "❚❚";
        toggleBtn.setAttribute("aria-label", isUserPaused ? "បន្តការរំកិល" : "ផ្អាកការរំកិល");
        toggleBtn.title = isUserPaused ? "បន្តការរំកិល" : "ផ្អាកការរំកិល";
      };
      syncToggleLabel();
      toggleBtn.addEventListener("click", () => {
        isUserPaused = !isUserPaused;
        syncToggleLabel();
      });
    }

    // Pointer drag / swipe horizontally
    if (viewport) {
      let startX = 0;
      let startScroll = 0;
      viewport.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        isDragging = true;
        dragMoved = false;
        targetScrollX = null;
        startX = e.clientX;
        startScroll = scrollX;
        viewport.classList.add("is-dragging");
      });
      window.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 6) dragMoved = true;
        scrollX = startScroll - dx;
        applyTrackTransform();
      });
      window.addEventListener("pointerup", () => {
        if (!isDragging) return;
        isDragging = false;
        viewport.classList.remove("is-dragging");
        setTimeout(() => { dragMoved = false; }, 40);
      });
    }

    // Keyboard arrow support when modal is closed
    document.addEventListener("keydown", (e) => {
      const modal = $("#bookModal");
      if (modal && modal.classList.contains("is-open")) {
        if (e.key === "Escape") closeBookModal();
        return;
      }
      if (e.key === "ArrowRight") stepRow(1);
      else if (e.key === "ArrowLeft") stepRow(-1);
    });
  }

  // Render Telegram & Channels Section
  function renderConnectSection() {
    const tg = SITE_CONFIG.telegram;
    const tgFeatures = $("#tgFeatures");
    if (tgFeatures) {
      tg.features.forEach((feat) => {
        tgFeatures.appendChild(el("span", { className: "tg-chip", textContent: `✓ ${feat}` }));
      });
    }

    const btnCopyTg = $("#btnCopyTg");
    if (btnCopyTg) {
      btnCopyTg.addEventListener("click", () => copyText(tg.username, "Telegram Bot"));
    }

    const channelsGrid = $("#channelsGrid");
    if (!channelsGrid) return;

    SITE_CONFIG.channels.forEach((ch) => {
      const isReady = Boolean(ch.url);
      let actionNode;
      if (isReady) {
        actionNode = el("a", {
          className: "btn btn-primary",
          href: ch.url,
          target: "_blank",
          rel: "noopener noreferrer",
          textContent: ch.cta
        });
      } else {
        actionNode = el("button", {
          className: "btn btn-muted",
          type: "button",
          textContent: ch.status === "coming_soon" ? "ឆាប់ៗនេះ (Coming Soon)" : "រង់ចាំបញ្ចូល Link",
          onClick: () => {
            const msg = ch.status === "coming_soon"
              ? "ឆានែល Audiobook កំពុងរៀបចំ — អាចបញ្ចូល URL ក្នុង js/data.js ពេលរួចរាល់"
              : "សូមបញ្ចូល URL Facebook Page ពិតរបស់ ROKKOMNIT ក្នុង js/data.js";
            showToast(msg);
          }
        });
      }

      const card = el("div", { className: "cover-frame cover-frame--subtle" }, [
        el("article", { className: "channel-card" }, [
          el("div", { className: "channel-head" }, [
            el("img", {
              className: "channel-logo",
              src: ch.logo,
              width: "56",
              height: "56",
              alt: `Logo ${ch.name}`,
              loading: "lazy"
            }),
            el("div", {}, [
              el("div", { className: "channel-platform", textContent: ch.platform }),
              el("h3", { className: "channel-name", textContent: ch.name }),
              el("div", { className: "channel-handle", textContent: ch.handle })
            ])
          ]),
          el("p", { className: "channel-desc", textContent: ch.description }),
          el("div", { className: "channel-footer" }, [
            actionNode,
            !isReady ? el("span", {
              className: "status-tag status-tag--soon",
              textContent: ch.status === "coming_soon" ? "New" : "Config"
            }) : null
          ])
        ])
      ]);

      channelsGrid.appendChild(card);
    });
  }

  // Render Filter Tabs & Full Books Grid
  function renderFilters() {
    const bar = $("#filterTabs");
    if (!bar) return;
    CATEGORIES.forEach((cat) => {
      const btn = el("button", {
        className: `filter-tab${cat.id === activeBookFilter ? " is-active" : ""}`,
        type: "button",
        textContent: cat.label,
        onClick: () => {
          activeBookFilter = cat.id;
          bar.querySelectorAll(".filter-tab").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          renderBooksGrid();
        }
      });
      bar.appendChild(btn);
    });
  }

  function renderBooksGrid() {
    const grid = $("#booksGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const filtered = activeBookFilter === "all"
      ? BOOKS
      : BOOKS.filter((b) => b.category === activeBookFilter);

    filtered.forEach((book) => {
      const metaParts = [];
      if (book.duration) metaParts.push(book.duration);
      if (book.price) metaParts.push(book.price);

      const card = el("button", {
        className: "book-card",
        type: "button",
        onClick: () => openBookModal(book)
      }, [
        el("div", { className: "book-card-media" }, [
          el("img", {
            src: book.image,
            width: "900",
            height: "1200",
            alt: `${book.titleKm} (${book.titleEn})`,
            loading: "lazy",
            decoding: "async"
          })
        ]),
        el("div", { className: "book-card-body" }, [
          el("span", { className: "book-card-cat", textContent: book.categoryLabel }),
          el("h3", { className: "book-card-title", textContent: book.titleKm }),
          el("div", { className: "book-card-meta" }, [
            el("span", { textContent: metaParts.length ? metaParts.join(" · ") : "សង្ខេបខ្លី" }),
            el("span", { textContent: "មើល →" })
          ])
        ])
      ]);

      grid.appendChild(card);
    });
  }

  // Book Detail Modal
  let lastFocusedEl = null;

  function openBookModal(book) {
    const modal = $("#bookModal");
    if (!modal) return;
    lastFocusedEl = document.activeElement;

    $("#modalImg").src = book.image;
    $("#modalImg").alt = `${book.titleKm} (${book.titleEn})`;
    $("#modalCategory").textContent = book.categoryLabel;
    $("#modalSeries").textContent = book.badge;

    const metaNode = $("#modalMeta");
    const metaLabel = buildMetaLabel(book);
    if (metaLabel) {
      metaNode.textContent = metaLabel;
      metaNode.hidden = false;
    } else {
      metaNode.hidden = true;
    }

    $("#modalTitleKm").textContent = book.titleKm;
    $("#modalTitleEn").textContent = book.titleEn;
    $("#modalSummary").textContent = book.summary;

    const list = $("#modalPoints");
    list.innerHTML = "";
    book.highlights.forEach((pt) => list.appendChild(el("li", { textContent: pt })));

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalClose").focus();
  }

  function closeBookModal() {
    const modal = $("#bookModal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  function bindModal() {
    const modal = $("#bookModal");
    const closeBtn = $("#modalClose");
    if (closeBtn) closeBtn.addEventListener("click", closeBookModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeBookModal();
      });
    }
  }

  // Footer Share button
  function bindFooter() {
    const shareBtn = $("#btnShareSite");
    if (shareBtn) {
      shareBtn.addEventListener("click", () =>
        copyText(SITE_CONFIG.siteUrl || window.location.href, "Link Website")
      );
    }
  }

  // Init
  renderTopics();
  renderHeroSlider();
  bindSliderControls();
  renderConnectSection();
  renderFilters();
  renderBooksGrid();
  bindModal();
  bindFooter();
})();
