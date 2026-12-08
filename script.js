(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const STORAGE_WISHES_KEY = "voile_wedding_wishes_v1";
  const STORAGE_RSVP_KEY = "voile_wedding_rsvp_v1";

  /* ============================================================
     1. TOAST HELPER
     ============================================================ */
  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ============================================================
     2. CÁ NHÂN HÓA TÊN KHÁCH MỜI TỪ URL (?guest=... | ?to=...)
     ============================================================ */
  function getGuestNameFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("guest") || params.get("to") || params.get("khach") || "";
    const cleaned = raw.trim();
    return cleaned || "Quý Khách & Gia Đình";
  }

  /* ============================================================
     3. ĐỔ DỮ LIỆU TỪ CONFIG.JS VÀO GIAO DIỆN
     ============================================================ */
  function hydrateContent() {
    document.title = cfg.pageTitle;

    const guestName = getGuestNameFromUrl();
    const isCustomGuest = guestName !== "Quý Khách & Gia Đình";

    // Intro & Hero
    const introAvatarEl = $("#intro-avatar-img");
    if (introAvatarEl && cfg.images.introAvatar) {
      introAvatarEl.src = cfg.images.introAvatar;
    }
    $("#intro-groom").textContent = cfg.couple.groom.shortName;
    $("#intro-bride").textContent = cfg.couple.bride.shortName;
    $("#intro-date").textContent = cfg.wedding.displayDate;
    $("#intro-guest-name").textContent = guestName;

    $("#hero-subtitle").textContent = cfg.quotes.heroSubtitle;
    $("#hero-guest-pill").textContent = `Kính mời: ${guestName}`;
    $("#hero-groom").textContent = cfg.couple.groom.shortName;
    $("#hero-bride").textContent = cfg.couple.bride.shortName;
    $("#hero-date").textContent = cfg.wedding.displayDate;
    $("#hero-cover-note").textContent = cfg.quotes.coverNote;

    // Auto-fill guest name in RSVP & Wish forms if personalized
    if (isCustomGuest) {
      const rsvpName = $("#rsvp-name");
      const wishName = $("#wish-name");
      if (rsvpName) rsvpName.value = guestName;
      if (wishName) wishName.value = guestName;
    }

    // Opening & Families
    $("#opening-quote").textContent = cfg.quotes.openingQuote;
    const setOptionalText = (selector, value) => {
      const el = $(selector);
      if (!el) return;
      if (value && value.trim()) {
        el.textContent = value;
        el.style.display = "";
      } else {
        el.textContent = "";
        el.style.display = "none";
      }
    };

    setOptionalText("#groom-father", cfg.couple.groom.father);
    setOptionalText("#groom-mother", cfg.couple.groom.mother);
    $("#groom-address").textContent = cfg.couple.groom.address;
    $("#groom-order").textContent = cfg.couple.groom.orderLabel;
    $("#groom-fullname").textContent = cfg.couple.groom.fullName;

    setOptionalText("#bride-father", cfg.couple.bride.father);
    setOptionalText("#bride-mother", cfg.couple.bride.mother);
    $("#bride-address").textContent = cfg.couple.bride.address;
    $("#bride-order").textContent = cfg.couple.bride.orderLabel;
    $("#bride-fullname").textContent = cfg.couple.bride.fullName;

    // Calendar labels
    $("#calendar-month-label").textContent = cfg.wedding.monthLabel;
    $("#wedding-lunar-date").textContent = cfg.wedding.lunarDate;

    // Events
    const eventsList = $("#events-list");
    eventsList.innerHTML = cfg.events
      .map(
        (ev) => `
      <article class="voile-card event-card">
        <span class="event-badge">${escapeHtml(ev.badge)}</span>
        <h3 class="event-title">${escapeHtml(ev.title)}</h3>
        <p class="event-time">${escapeHtml(ev.time)}</p>
        <p class="event-date">${escapeHtml(ev.date)}</p>
        <p class="event-venue">${escapeHtml(ev.venue)}</p>
        <p class="event-address">${escapeHtml(ev.address)}</p>
        ${ev.note ? `<p class="event-note">${escapeHtml(ev.note)}</p>` : ""}
        <div class="event-actions">
          <a class="btn-outline" href="${escapeAttr(ev.mapUrl)}" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/>
              <circle cx="12" cy="9.5" r="2.2"/>
            </svg>
            <span>Xem chỉ đường Google Maps</span>
          </a>
        </div>
      </article>
    `
      )
      .join("");

    // Dress code
    $("#dresscode-swatches").innerHTML = cfg.wedding.dressCode
      .map(
        (item) => `
      <div class="swatch-item">
        <span class="swatch-dot" style="background-color: ${escapeAttr(item.hex)}"></span>
        <span class="swatch-label">${escapeHtml(item.name)}</span>
      </div>
    `
      )
      .join("");

    // Story timeline
    $("#story-timeline").innerHTML = cfg.story
      .map(
        (item) => `
      <article class="voile-card story-item">
        <span class="story-date">${escapeHtml(item.date)}</span>
        <h3 class="story-title">${escapeHtml(item.title)}</h3>
        <p class="story-desc">${escapeHtml(item.description)}</p>
      </article>
    `
      )
      .join("");

    // Footer
    $("#footer-initial-groom").textContent = cfg.couple.groom.initial;
    $("#footer-initial-bride").textContent = cfg.couple.bride.initial;
    $("#footer-thankyou-text").textContent = cfg.quotes.footerThankYou;
    $("#footer-date").textContent = cfg.wedding.displayDate;
  }

  /* ============================================================
     3B. SLIDE ẢNH BÌA HERO (CROSSFADE + KEN BURNS + VUỐT CHUYỂN)
     ============================================================ */
  function setupHeroSlideshow() {
    const container = $("#hero-slides");
    const dotsWrap = $("#hero-slide-dots");
    const heroSection = $("#hero");
    if (!container) return;

    const slidesData =
      Array.isArray(cfg.images.heroSlides) && cfg.images.heroSlides.length
        ? cfg.images.heroSlides
        : [cfg.images.hero];

    container.innerHTML = slidesData
      .map(
        (src, i) => `
      <div class="hero-slide ${i === 0 ? "is-active" : ""}">
        <img src="${escapeAttr(src)}" alt="Ảnh cưới ${escapeAttr(cfg.couple.groom.shortName)} &amp; ${escapeAttr(cfg.couple.bride.shortName)} (${i + 1})" />
      </div>
    `
      )
      .join("");

    if (slidesData.length <= 1) {
      if (dotsWrap) dotsWrap.style.display = "none";
      return;
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = slidesData
        .map(
          (_, i) =>
            `<button type="button" class="hero-dot ${i === 0 ? "is-active" : ""}" data-slide="${i}" aria-label="Ảnh bìa ${i + 1}"></button>`
        )
        .join("");
    }

    const slideEls = $$("#hero-slides .hero-slide");
    const dotEls = $$("#hero-slide-dots .hero-dot");
    let current = 0;
    let timer = null;

    function goTo(idx) {
      const next = (idx + slideEls.length) % slideEls.length;
      if (next === current) return;

      slideEls[current].classList.remove("is-active");
      dotEls[current]?.classList.remove("is-active");

      // Reset Ken Burns animation cleanly on incoming slide
      const nextImg = slideEls[next].querySelector("img");
      if (nextImg) {
        nextImg.style.animation = "none";
        void nextImg.offsetWidth;
        nextImg.style.animation = "";
      }

      slideEls[next].classList.add("is-active");
      dotEls[next]?.classList.add("is-active");
      current = next;
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), 4600);
    }

    dotsWrap?.addEventListener("click", (e) => {
      const btn = e.target.closest(".hero-dot");
      if (!btn) return;
      goTo(Number(btn.dataset.slide));
      resetTimer();
    });

    // Hỗ trợ vuốt trái / phải trên điện thoại
    let touchStartX = 0;
    heroSection?.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    heroSection?.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          goTo(dx < 0 ? current + 1 : current - 1);
          resetTimer();
        }
      },
      { passive: true }
    );

    resetTimer();
  }

  /* ============================================================
     4. TỰ ĐỘNG TẠO LỊCH THÁNG VỚI TRÁI TIM ĐÁNH DẤU NGÀY CƯỚI
     ============================================================ */
  function renderCalendar() {
    const container = $("#calendar-days");
    const weddingDate = new Date(cfg.wedding.isoDate);
    const year = weddingDate.getFullYear();
    const month = weddingDate.getMonth();
    const targetDay = weddingDate.getDate();

    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // Monday = 0 ... Sunday = 6
    const startOffset = (firstDay.getDay() + 6) % 7;

    let html = "";
    for (let i = 0; i < startOffset; i++) {
      html += `<span class="cal-day is-empty"></span>`;
    }

    const heartSvg = `
      <svg class="heart-ring" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M20 34.5C18 32.8 6 24.4 6 14.8C6 9.8 9.8 6.5 14.2 6.5C17 6.5 19.1 8 20 9.8C20.9 8 23 6.5 25.8 6.5C30.2 6.5 34 9.8 34 14.8C34 24.4 22 32.8 20 34.5Z"/>
      </svg>
    `;

    for (let d = 1; d <= daysInMonth; d++) {
      const isWedding = d === targetDay;
      html += `
        <span class="cal-day ${isWedding ? "is-wedding-day" : ""}">
          ${isWedding ? heartSvg : ""}
          <span>${d}</span>
        </span>
      `;
    }

    container.innerHTML = html;
  }

  /* ============================================================
     5. ĐẾM NGƯỢC NGÀY CƯỚI
     ============================================================ */
  function startCountdown() {
    const target = new Date(cfg.wedding.isoDate).getTime();

    function setTickingText(el, val) {
      if (!el || el.textContent === val) return;
      el.textContent = val;
      el.classList.remove("tick");
      void el.offsetWidth;
      el.classList.add("tick");
    }

    function update() {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTickingText($("#cd-days"), String(days).padStart(2, "0"));
      setTickingText($("#cd-hours"), String(hours).padStart(2, "0"));
      setTickingText($("#cd-minutes"), String(minutes).padStart(2, "0"));
      setTickingText($("#cd-seconds"), String(seconds).padStart(2, "0"));
    }

    update();
    setInterval(update, 1000);
  }

  /* ============================================================
     6. ALBUM ẢNH & LIGHTBOX
     ============================================================ */
  let currentPhotoIdx = 0;

  function setupGallery() {
    const grid = $("#gallery-grid");
    const items = cfg.images.gallery || [];

    grid.innerHTML = items
      .map((img, idx) => {
        const cls =
          img.layout === "tall" ? "is-tall" : img.layout === "wide" ? "is-wide" : "";
        return `
        <figure class="gallery-item ${cls}" data-idx="${idx}" tabindex="0" role="button" aria-label="Xem ảnh: ${escapeAttr(img.caption)}">
          <img src="${escapeAttr(img.src)}" alt="${escapeAttr(img.caption)}" loading="lazy" />
          <figcaption class="gallery-caption-bar">${escapeHtml(img.caption)}</figcaption>
        </figure>
      `;
      })
      .join("");

    const lightbox = $("#lightbox");
    const lbImg = $("#lightbox-img");
    const lbCap = $("#lightbox-caption");

    function openLightbox(idx) {
      if (!items.length) return;
      currentPhotoIdx = (idx + items.length) % items.length;
      lbImg.classList.remove("is-switching");
      void lbImg.offsetWidth;
      lbImg.src = items[currentPhotoIdx].src;
      lbImg.alt = items[currentPhotoIdx].caption;
      lbImg.classList.add("is-switching");
      lbCap.textContent = items[currentPhotoIdx].caption;
      lightbox.hidden = false;
      document.body.classList.add("no-scroll");
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove("no-scroll");
    }

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".gallery-item");
      if (card) openLightbox(Number(card.dataset.idx));
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".gallery-item");
        if (card) {
          e.preventDefault();
          openLightbox(Number(card.dataset.idx));
        }
      }
    });

    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("#lightbox-prev").addEventListener("click", () => openLightbox(currentPhotoIdx - 1));
    $("#lightbox-next").addEventListener("click", () => openLightbox(currentPhotoIdx + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(currentPhotoIdx - 1);
      if (e.key === "ArrowRight") openLightbox(currentPhotoIdx + 1);
    });
  }

  /* ============================================================
     7. RSVP & SỔ LƯU BÚT (ĐỒNG BỘ GOOGLE SHEETS + LOCALSTORAGE)
     ============================================================ */
  function getSheetApiUrl() {
    return (cfg.api?.googleScriptUrl || "").trim();
  }

  async function postToGoogleSheet(payload) {
    const url = getSheetApiUrl();
    if (!url) return { ok: false, skipped: true };
    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        redirect: "follow",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      return { ok: true };
    } catch (_) {
      return { ok: false };
    }
  }

  function setupRsvp() {
    const form = $("#rsvp-form");
    const feedback = $("#rsvp-feedback");
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#rsvp-name").value.trim();
      if (!name) {
        feedback.textContent = "Vui lòng nhập họ và tên của bạn.";
        $("#rsvp-name").focus();
        return;
      }

      const attendance = form.querySelector('input[name="attendance"]:checked')?.value || "yes";
      const guests = $("#rsvp-guests").value;
      const side = $("#rsvp-side").value;
      const note = $("#rsvp-note").value.trim();

      const entry = {
        type: "rsvp",
        name,
        attendance: attendance === "yes" ? "Chắc chắn tham dự" : "Rất tiếc không thể đến",
        guests,
        side,
        note,
        submittedAt: new Date().toLocaleString("vi-VN"),
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Đang gửi xác nhận...";
      }

      try {
        const list = JSON.parse(localStorage.getItem(STORAGE_RSVP_KEY) || "[]");
        list.unshift(entry);
        localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(list));
      } catch (_) {}

      await postToGoogleSheet(entry);

      form.reset();

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Gửi Xác Nhận Tham Dự";
      }

      feedback.textContent =
        attendance === "yes"
          ? `Cảm ơn ${name}! Gia đình rất hân hạnh được đón tiếp bạn.`
          : `Cảm ơn ${name} đã gửi phản hồi. Rất tiếc vì bạn không thể tham dự!`;
      showToast("Đã gửi xác nhận tham dự!");
    });
  }

  function loadLocalWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {}
    return [...(cfg.initialWishes || [])];
  }

  function renderWishes(wishes, highlightFirst = false) {
    const list = $("#wishes-list");
    if (!list) return;
    list.innerHTML = wishes
      .map(
        (w, i) => `
      <article class="wish-card ${highlightFirst && i === 0 ? "is-new" : ""}">
        <div class="wish-head">
          <span class="wish-author">${escapeHtml(w.name)}</span>
          <span class="wish-badge">${escapeHtml(w.side || "Khách mời")}</span>
        </div>
        <p class="wish-body">${escapeHtml(w.message)}</p>
      </article>
    `
      )
      .join("");
  }

  function setupWishes() {
    let wishes = loadLocalWishes();
    renderWishes(wishes);

    // Tải toàn bộ lời chúc thực từ Google Sheets (nếu đã cấu hình URL)
    const apiUrl = getSheetApiUrl();
    if (apiUrl) {
      fetch(`${apiUrl}${apiUrl.includes("?") ? "&" : "?"}action=wishes`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.wishes) && data.wishes.length) {
            wishes = data.wishes;
            try {
              localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(wishes));
            } catch (_) {}
            renderWishes(wishes);
          }
        })
        .catch(() => {});
    }

    const form = $("#wish-form");
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameEl = $("#wish-name");
      const msgEl = $("#wish-message");
      const sideEl = $("#wish-side");

      const name = nameEl.value.trim();
      const message = msgEl.value.trim();
      if (!name || !message) {
        showToast("Vui lòng nhập tên và lời chúc của bạn.");
        return;
      }

      const newWish = {
        type: "wish",
        name,
        side: sideEl.value,
        message,
        time: new Date().toLocaleString("vi-VN"),
      };

      wishes.unshift(newWish);
      try {
        localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(wishes));
      } catch (_) {}

      // Hiển thị ngay lập tức lời chúc vừa gửi và cuộn nhẹ tới đầu danh sách
      renderWishes(wishes, true);
      const listEl = $("#wishes-list");
      if (listEl) {
        listEl.scrollTop = 0;
        listEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Đang gửi lời chúc...";
      }

      await postToGoogleSheet(newWish);

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Gửi Lời Chúc";
      }

      showToast("Cảm ơn lời chúc ngọt ngào của bạn!");
    });
  }

  /* ============================================================
     8. HỘP MỪNG CƯỚI (VIETQR + FALLBACK SVG + COPY STK)
     ============================================================ */
  function buildFallbackQrSvg(accountNumber, holder) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
      <rect width="220" height="220" fill="#ffffff"/>
      <rect x="14" y="14" width="192" height="192" rx="14" fill="#faf7f2" stroke="#d5c7b8" stroke-width="2"/>
      <text x="110" y="96" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#3b342f">QR Mừng Cưới</text>
      <text x="110" y="122" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#8b735b">${escapeHtml(accountNumber)}</text>
      <text x="110" y="144" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#6e635a">${escapeHtml(holder)}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function setupGiftModal() {
    const modal = $("#gift-modal");
    const qrImg = $("#gift-qr-img");
    const bankEl = $("#gift-bank-name");
    const holderEl = $("#gift-account-holder");
    const numEl = $("#gift-account-number");
    const tabs = $$("[data-gift-tab]");

    let activeKey = "groom";

    function renderGift(key) {
      activeKey = key;
      const info = cfg.gifts[key];
      if (!info) return;

      tabs.forEach((btn) => {
        const isAct = btn.dataset.giftTab === key;
        btn.classList.toggle("active", isAct);
        btn.setAttribute("aria-selected", String(isAct));
      });

      bankEl.textContent = info.bankName;
      holderEl.textContent = info.accountHolder;

      const accountRow = numEl.closest(".gift-account-row");
      if (info.accountNumber && info.accountNumber.trim()) {
        numEl.textContent = info.accountNumber;
        if (accountRow) accountRow.style.display = "flex";
      } else {
        numEl.textContent = "";
        if (accountRow) accountRow.style.display = "none";
      }

      const vietQrUrl =
        info.customQrImage ||
        `https://img.vietqr.io/image/${encodeURIComponent(info.bankId)}-${encodeURIComponent(
          info.accountNumber
        )}-compact2.png?addInfo=${encodeURIComponent(info.transferNote)}&accountName=${encodeURIComponent(
          info.accountHolder
        )}`;

      qrImg.onerror = () => {
        qrImg.onerror = null;
        qrImg.src = buildFallbackQrSvg(info.accountNumber, info.accountHolder);
      };
      qrImg.classList.remove("qr-fade");
      void qrImg.offsetWidth;
      qrImg.src = vietQrUrl;
      qrImg.classList.add("qr-fade");
    }

    tabs.forEach((btn) => btn.addEventListener("click", () => renderGift(btn.dataset.giftTab)));

    const openModal = () => {
      renderGift(activeKey);
      modal.hidden = false;
      document.body.classList.add("no-scroll");
    };

    $("#open-gift-btn").addEventListener("click", openModal);
    $("#fab-gift-btn").addEventListener("click", openModal);

    $("#copy-account-btn").addEventListener("click", async () => {
      const acc = cfg.gifts[activeKey]?.accountNumber || "";
      await copyText(acc);
      showToast("Đã sao chép số tài khoản!");
    });
  }

  /* ============================================================
     9. TẠO LINK MỜI CÁ NHÂN HÓA & TẢI FILE LỊCH .ICS
     ============================================================ */
  function setupShareAndIcs() {
    const modal = $("#share-modal");
    const input = $("#share-guest-input");
    const output = $("#share-link-output");

    function updateLink() {
      const base = `${window.location.origin}${window.location.pathname}`;
      const name = input.value.trim();
      output.value = name ? `${base}?guest=${encodeURIComponent(name)}` : base;
    }

    $("#open-share-btn").addEventListener("click", () => {
      updateLink();
      modal.hidden = false;
      document.body.classList.add("no-scroll");
      input.focus();
    });

    input.addEventListener("input", updateLink);

    $("#copy-share-link-btn").addEventListener("click", async () => {
      await copyText(output.value);
      showToast("Đã sao chép link mời riêng!");
    });

    // Close modals
    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.closeModal);
        if (target) {
          target.hidden = true;
          document.body.classList.remove("no-scroll");
        }
      });
    });

    $$(".modal-overlay").forEach((ov) => {
      ov.addEventListener("click", (e) => {
        if (e.target === ov) {
          ov.hidden = true;
          document.body.classList.remove("no-scroll");
        }
      });
    });

    // Download .ics calendar file
    $("#download-ics-btn").addEventListener("click", () => {
      const start = new Date(cfg.wedding.isoDate);
      const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
      const fmt = (d) =>
        d
          .toISOString()
          .replace(/[-:]/g, "")
          .replace(/\.\d{3}Z$/, "Z");

      const mainEvent = cfg.events[cfg.events.length - 1] || cfg.events[0];
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Trang Voan Wedding//VI",
        "BEGIN:VEVENT",
        `DTSTART:${fmt(start)}`,
        `DTEND:${fmt(end)}`,
        `SUMMARY:Lễ Thành Hôn ${cfg.couple.groom.shortName} & ${cfg.couple.bride.shortName}`,
        `LOCATION:${mainEvent ? `${mainEvent.venue}, ${mainEvent.address}` : ""}`,
        `DESCRIPTION:${cfg.quotes.coverNote}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Lich-Dam-Cuoi.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Đã tải file lịch ngày cưới (.ics)");
    });
  }

  /* ============================================================
     10. NHẠC NỀN (MP3 TÙY CHỌN HOẶC HÒA TẤU CANON IN D PIANO & STRINGS)
     ============================================================ */
  const MusicPlayer = (() => {
    const audioEl = $("#bg-audio");
    const btn = $("#music-toggle-btn");
    let isPlaying = false;
    let audioCtx = null;
    let masterGain = null;
    let reverbNode = null;
    let stepTimer = null;
    let stepIndex = 0;

    // Tần số các nốt nhạc chuẩn (Hz) cho Canon in D (Rê trưởng)
    const N = {
      D2: 73.42, A2: 110.0, B2: 123.47, Fs2: 92.5, G2: 98.0,
      D3: 146.83, E3: 164.81, Fs3: 185.0, G3: 196.0, A3: 220.0, B3: 246.94, Cs4: 277.18,
      D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88, Cs5: 554.37,
      D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99, A5: 880.0, B5: 987.77,
    };

    // 8 ô nhịp hòa âm kinh điển của Canon in D: D - A - Bm - F#m - G - D - G - A
    const progression = [
      { bass: N.D3, chord: [N.D4, N.Fs4, N.A4], arp: [N.D4, N.A4, N.D5, N.Fs5] },
      { bass: N.A2, chord: [N.Cs4, N.E4, N.A4], arp: [N.A3, N.E4, N.A4, N.Cs5] },
      { bass: N.B2, chord: [N.D4, N.Fs4, N.B4], arp: [N.B3, N.Fs4, N.B4, N.D5] },
      { bass: N.Fs2, chord: [N.Cs4, N.Fs4, N.A4], arp: [N.Fs3, N.Cs4, N.Fs4, N.A4] },
      { bass: N.G2, chord: [N.D4, N.G4, N.B4], arp: [N.G3, N.D4, N.G4, N.B4] },
      { bass: N.D3, chord: [N.D4, N.Fs4, N.A4], arp: [N.D4, N.A4, N.D5, N.Fs5] },
      { bass: N.G2, chord: [N.D4, N.G4, N.B4], arp: [N.G3, N.D4, N.G4, N.B4] },
      { bass: N.A2, chord: [N.Cs4, N.E4, N.A4], arp: [N.A3, N.E4, N.A4, N.Cs5] },
    ];

    // Giai điệu 2 vòng (mỗi ô nhịp 4 phách eighth-note = 32 bước / vòng)
    const melodyCycleA = [
      N.Fs5, null, N.A5, null,  N.E5, null, N.A5, null,
      N.D5, null, N.Fs5, null,  N.Cs5, null, N.A4, null,
      N.B4, null, N.D5, null,   N.A4, null, N.Fs5, null,
      N.B4, null, N.G5, null,   N.Cs5, null, N.E5, null,
    ];

    const melodyCycleB = [
      N.Fs5, N.E5, N.Fs5, N.A5,  N.E5, N.Cs5, N.E5, N.A5,
      N.D5, N.B4, N.D5, N.Fs5,   N.Cs5, N.A4, N.Cs5, N.E5,
      N.B4, N.G4, N.B4, N.D5,    N.A4, N.Fs4, N.A4, N.D5,
      N.B4, N.D5, N.G5, N.Fs5,   N.E5, N.D5, N.Cs5, N.E5,
    ];

    function createSoftReverb(ctx) {
      const length = ctx.sampleRate * 2.2;
      const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.8);
        }
      }
      const convolver = ctx.createConvolver();
      convolver.buffer = impulse;
      return convolver;
    }

    function initAudioGraph() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return false;
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.42;

        const warmthFilter = audioCtx.createBiquadFilter();
        warmthFilter.type = "lowpass";
        warmthFilter.frequency.value = 3200;

        reverbNode = createSoftReverb(audioCtx);
        const reverbGain = audioCtx.createGain();
        reverbGain.gain.value = 0.34;

        masterGain.connect(warmthFilter);
        warmthFilter.connect(audioCtx.destination);
        warmthFilter.connect(reverbNode);
        reverbNode.connect(reverbGain);
        reverbGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return true;
    }

    // Tiếng Felt Piano ấm (kết hợp fundamental + harmonic nhẹ)
    function playPianoNote(freq, volume = 0.16, duration = 2.1, delay = 0) {
      if (!audioCtx || !masterGain || !freq) return;
      const t = audioCtx.currentTime + delay;

      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const noteFilter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      osc1.type = "triangle";
      osc1.frequency.setValueAtTime(freq, t);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, t);

      const h2Gain = audioCtx.createGain();
      h2Gain.gain.value = 0.22;

      noteFilter.type = "lowpass";
      noteFilter.frequency.setValueAtTime(Math.min(2600, freq * 5), t);
      noteFilter.frequency.exponentialRampToValueAtTime(Math.max(450, freq * 1.6), t + duration);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.022);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      osc1.connect(noteFilter);
      osc2.connect(h2Gain);
      h2Gain.connect(noteFilter);
      noteFilter.connect(gain);
      gain.connect(masterGain);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + duration + 0.05);
      osc2.stop(t + duration + 0.05);
    }

    // Dàn dây (Strings pad) êm dịu đệm dưới nền
    function playStringsChord(notes, duration = 2.0) {
      if (!audioCtx || !masterGain) return;
      const t = audioCtx.currentTime;
      const padFilter = audioCtx.createBiquadFilter();
      padFilter.type = "lowpass";
      padFilter.frequency.value = 720;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.06, t + 0.65);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + duration + 0.35);

      padFilter.connect(gain);
      gain.connect(masterGain);

      notes.forEach((freq) => {
        [-4, 4].forEach((detune) => {
          const osc = audioCtx.createOscillator();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(freq, t);
          osc.detune.setValueAtTime(detune, t);
          osc.connect(padFilter);
          osc.start(t);
          osc.stop(t + duration + 0.4);
        });
      });
    }

    function playStep() {
      const cycle = Math.floor(stepIndex / 32) % 2;
      const posInCycle = stepIndex % 32;
      const barIdx = Math.floor(posInCycle / 4);
      const beatInBar = posInCycle % 4;
      const bar = progression[barIdx];

      // Đầu mỗi ô nhịp: đánh nốt trầm Piano + đệm dàn dây Strings
      if (beatInBar === 0) {
        playPianoNote(bar.bass, 0.19, 2.6);
        playStringsChord(bar.chord, 2.05);
      }

      // Rải hợp âm Piano dịu dàng theo từng phách
      const arpNote = bar.arp[beatInBar];
      playPianoNote(arpNote, 0.095, 1.75, 0.01);

      // Giai điệu chính Canon in D
      const mel = cycle === 0 ? melodyCycleA[posInCycle] : melodyCycleB[posInCycle];
      if (mel) {
        playPianoNote(mel, 0.16, 2.15, 0.02);
      }

      stepIndex++;
    }

    function updateUi() {
      btn.classList.toggle("is-playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
    }

    function startSynth() {
      if (!initAudioGraph()) return;
      isPlaying = true;
      updateUi();
      playStep();
      stepTimer = setInterval(playStep, 520);
    }

    function start() {
      if (isPlaying) return;

      if (cfg.music?.audioUrl) {
        if (audioEl.src !== cfg.music.audioUrl) {
          audioEl.src = cfg.music.audioUrl;
        }
        audioEl
          .play()
          .then(() => {
            isPlaying = true;
            updateUi();
          })
          .catch(() => startSynth());
        return;
      }

      startSynth();
    }

    function stop() {
      isPlaying = false;
      updateUi();
      if (cfg.music?.audioUrl) {
        audioEl.pause();
      }
      if (stepTimer) {
        clearInterval(stepTimer);
        stepTimer = null;
      }
    }

    function toggle() {
      if (isPlaying) stop();
      else start();
    }

    if (cfg.music?.audioUrl && audioEl) {
      audioEl.src = cfg.music.audioUrl;
    }

    btn.addEventListener("click", toggle);
    return { start, stop, toggle };
  })();

  /* ============================================================
     11. MÀN MỞ ĐẦU TÁCH RÈM VOAN TRẮNG
     ============================================================ */
  function setupIntro() {
    const intro = $("#voile-intro");
    const openBtn = $("#open-invite-btn");
    document.body.classList.add("no-scroll");

    openBtn.addEventListener("click", () => {
      intro.classList.add("opening");
      document.body.classList.add("invite-opened");
      MusicPlayer.start();

      setTimeout(() => {
        intro.classList.add("hidden");
        document.body.classList.remove("no-scroll");
      }, 1150);
    });
  }

  /* ============================================================
     12. SCROLL REVEAL & CÁNH HOA TRẮNG BAY NHẸ
     ============================================================ */
  function setupScrollReveal() {
    const targets = $$(".reveal");
    const photoTargets = $$(".gallery-item");

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      photoTargets.forEach((el) => el.classList.add("is-photo-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));

    // Quan sát riêng từng ảnh trong album 37 ảnh để mỗi ảnh mở rèm mượt đúng lúc cuộn tới
    const photoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-photo-visible");
            photoObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    photoTargets.forEach((el) => photoObserver.observe(el));
  }

  function setupScrollEffects() {
    const heroMedia = $(".hero-media");
    const progressBar = $("#scroll-progress");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

        if (progressBar) {
          progressBar.style.transform = `scaleX(${Math.min(1, scrollY / maxScroll)})`;
        }

        if (!reduced) {
          if (heroMedia) {
            const y = Math.min(scrollY, 700);
            heroMedia.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
          }

          // Subtle editorial parallax inside visible gallery photo frames
          const vh = window.innerHeight;
          $$(".gallery-item.is-photo-visible").forEach((item) => {
            const img = item.querySelector("img");
            if (!img || item.matches(":hover")) return;
            const rect = item.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > vh) return;
            const ratio = (rect.top + rect.height / 2 - vh / 2) / vh;
            const offset = Math.max(-12, Math.min(12, ratio * 18));
            img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
          });
        }

        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setupPetals() {
    const canvas = $("#petals-canvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const petalCount = Math.min(20, Math.floor(w / 55) + 8);
    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 4.5 + Math.random() * 5.5,
      vy: 0.32 + Math.random() * 0.55,
      vx: -0.22 + Math.random() * 0.44,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.016,
      flutter: Math.random() * Math.PI * 2,
      flutterSpeed: 0.015 + Math.random() * 0.02,
      alpha: 0.28 + Math.random() * 0.42,
    }));

    const sparkleCount = Math.min(18, Math.floor(w / 65) + 6);
    const sparkles = Array.from({ length: sparkleCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2.1,
      vy: -0.14 - Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
      speed: 0.018 + Math.random() * 0.02,
    }));

    function drawPetal(p) {
      const s = p.size;
      const scaleX = 0.55 + Math.abs(Math.cos(p.flutter)) * 0.45;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(scaleX, 1);

      const grad = ctx.createRadialGradient(0, -s * 0.2, 0.5, 0, 0, s);
      grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
      grad.addColorStop(1, `rgba(244, 236, 226, ${p.alpha * 0.45})`);

      ctx.fillStyle = grad;
      ctx.shadowColor = "rgba(184, 159, 130, 0.24)";
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.85, -s * 0.55, s * 0.75, s * 0.65, 0, s);
      ctx.bezierCurveTo(-s * 0.75, s * 0.65, -s * 0.85, -s * 0.55, 0, -s);
      ctx.fill();
      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      for (const sp of sparkles) {
        sp.y += sp.vy;
        sp.phase += sp.speed;
        if (sp.y < -10) {
          sp.y = h + 10;
          sp.x = Math.random() * w;
        }
        const a = 0.14 + (Math.sin(sp.phase) + 1) * 0.2;
        ctx.beginPath();
        ctx.fillStyle = `rgba(210, 188, 160, ${a})`;
        ctx.arc(sp.x + Math.sin(sp.phase) * 6, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of petals) {
        p.y += p.vy;
        p.flutter += p.flutterSpeed;
        p.x += p.vx + Math.sin(p.flutter) * 0.45;
        p.angle += p.spin;

        if (p.y > h + 16) {
          p.y = -16;
          p.x = Math.random() * w;
        }
        if (p.x > w + 16) p.x = -16;
        if (p.x < -16) p.x = w + 16;

        drawPetal(p);
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  /* ============================================================
     UTILITIES
     ============================================================ */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
  }

  /* ============================================================
     INIT
     ============================================================ */
  hydrateContent();
  setupHeroSlideshow();
  renderCalendar();
  startCountdown();
  setupGallery();
  setupRsvp();
  setupWishes();
  setupGiftModal();
  setupShareAndIcs();
  setupIntro();
  setupScrollReveal();
  setupScrollEffects();
  setupPetals();
})();
