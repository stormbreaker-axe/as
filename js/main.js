/* =========================================================
   A THOUSAND LITTLE MOMENTS — behaviour
   ========================================================= */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  const PH_ICON =
    '<svg class="ph-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/>' +
    '<path d="M21 16l-5-5-6 6"/></svg>';

  /* ---------------------------------------------------------
     PHOTOS
     --------------------------------------------------------- */
  function placeholder(figure, src) {
    figure.classList.add("missing");
    figure.innerHTML =
      PH_ICON +
      '<span class="ph-file">' + (src || "image not set") + "</span>" +
      '<span class="ph-note">Add this photograph</span>';
  }

  function fillPhoto(figure, data) {
    const src = data && data.src;
    const caption = (data && data.caption) || figure.dataset.caption || "";
    if (!src) {
      placeholder(figure, figure.dataset.asset ? "images/" + figure.dataset.asset + ".jpg" : null);
      return;
    }
    const img = new Image();
    img.alt = (data && data.alt) || caption || "A photograph of us";
    img.decoding = "async";

    figure.classList.remove("missing");
    figure.innerHTML = "";
    figure.appendChild(img);
    if (caption) {
      const cap = document.createElement("figcaption");
      cap.textContent = caption;
      figure.appendChild(cap);
    }
    img.addEventListener("load", () => img.classList.add("loaded"));
    img.addEventListener("error", () => placeholder(figure, src));
    img.src = src;
  }

  function loadStaticPhotos() {
    $$("[data-asset]").forEach((figure) => {
      fillPhoto(figure, CONFIG.images[figure.dataset.asset]);
    });
  }

  /* ---------------------------------------------------------
     MEETING GALLERY
     --------------------------------------------------------- */
  function buildMeetings() {
    const host = $("#meetingGallery");
    if (!host) return;
    (CONFIG.meetings || []).forEach((item) => {
      const card = document.createElement("div");
      card.className = "meeting-card";
      const figure = document.createElement("figure");
      figure.className = "photo";
      card.appendChild(figure);
      host.appendChild(card);
      fillPhoto(figure, item);
    });
  }

  /* ---------------------------------------------------------
     GALLERY + LIGHTBOX
     --------------------------------------------------------- */
  const shots = [];

  function buildGallery() {
    const host = $("#galleryGrid");
    if (!host) return;

    (CONFIG.gallery || []).forEach((item, index) => {
      const wrap = document.createElement("div");
      wrap.className = "g-item";
      if (item.shape === "wide") wrap.classList.add("g-wide");
      if (item.shape === "tall") wrap.classList.add("g-tall");

      const button = document.createElement("button");
      button.type = "button";
      button.className = "g-shot";
      button.setAttribute("aria-label", "Open photograph: " + (item.caption || "our photograph"));

      const figure = document.createElement("figure");
      figure.className = "photo";
      button.appendChild(figure);
      wrap.appendChild(button);
      host.appendChild(wrap);

      const cap = document.createElement("span");
      cap.className = "g-cap";
      cap.textContent = item.caption || "";
      button.appendChild(cap);

      fillPhoto(figure, item);

      const entry = { src: item.src, alt: item.alt || "", caption: item.caption || "" };
      shots.push(entry);
      button.addEventListener("click", () => openLightbox(index));
    });
  }

  const lightbox = $("#lightbox");
  const lbImage = $("#lbImage");
  const lbCaption = $("#lbCaption");
  let lbIndex = 0;

  function showShot(index) {
    if (!shots.length) return;
    lbIndex = (index + shots.length) % shots.length;
    const shot = shots[lbIndex];
    if (shot.src) {
      lbImage.src = shot.src;
      lbImage.alt = shot.alt || shot.caption || "";
      lbImage.style.display = "";
    } else {
      lbImage.removeAttribute("src");
      lbImage.style.display = "none";
    }
    lbCaption.textContent = shot.caption || "";
  }

  function openLightbox(index) {
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    showShot(index);
    $("#lbClose").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  if (lightbox) {
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", () => showShot(lbIndex - 1));
    $("#lbNext").addEventListener("click", () => showShot(lbIndex + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ---------------------------------------------------------
     TIMELINE
     --------------------------------------------------------- */
  const TIMELINE = [
    {
      date: "Childhood · 5th to 7th standard",
      title: "The first attraction",
      key: false,
      body: "We were just children. I did not know the word for what I felt. I only knew that you were beautiful, and that something about you always caught my attention. Looking back, I call it what it was — an innocent childhood crush."
    },
    {
      date: "Tenth standard · school tour",
      title: "The zoo and the beach",
      key: false,
      body: "Thiruvananthapuram. Holding hands around the zoo, your leg cramping and me helping you, then running around at the beach like little kids. Nobody in the class thought anything of it. We knew."
    },
    {
      date: "07 March 2022",
      title: "You told me you liked me",
      key: true,
      body: "Pre-examination days, ninth standard. You said it first. I said I would think about it. Then I spent the whole night thinking about you, and about a future I had never pictured before."
    },
    {
      date: "08 March 2022",
      title: "Our relationship begins",
      key: true,
      body: "The next day I told you I liked you too. That is where our story starts — the date I still keep in my head without needing to check."
    },
    {
      date: "The pause",
      title: "The separation",
      key: false,
      body: "A misunderstanding. Then about ten months of silence. It was hard. But that time also kept us away from trouble at home, and looking back, I understand why it had to happen."
    },
    {
      date: "Plus One · after the letter",
      title: "Finding each other again",
      key: true,
      body: "I wrote you a letter. I accepted my part of the misunderstanding and apologised, and I asked you to message me if you still wanted to. You did. I still remember how happy that one message made me."
    },
    {
      date: "Plus One and Plus Two Science",
      title: "Our secret school world",
      key: false,
      body: "The same classroom every day. Small smiles. Quick conversations near the bathroom corridor. Letters we passed and hid. In the corridors we acted like strangers, and in class we were everything to each other."
    },
    {
      date: "After Plus Two",
      title: "The send-off",
      key: false,
      body: "The last day of school. We spoke there, properly, and we have a photograph from that day. It is one of the few pictures I have of us."
    },
    {
      date: "After school",
      title: "Two colleges",
      key: false,
      body: "I went to College of Engineering Chengannur for BTech, Computer Science Engineering. You went to St. Mary's College of Nursing, Thangassery. Different towns, different timetables, same relationship."
    },
    {
      date: "Every evening",
      title: "5 PM calls",
      key: true,
      body: "Your hostel gave you a small phone window, roughly five to a quarter to six. I climbed to the top of my hostel terrace and called you. You said, “let me tell you something,” and then told me everything."
    },
    {
      date: "The days we met",
      title: "Our meeting memories",
      key: false,
      body: "Long journeys, and then finally some time together. We never had many photographs together, because we kept us private. The few we have mean more than most pictures ever will."
    },
    {
      date: "Nursing college",
      title: "The difficult chapter",
      key: false,
      body: "The affiliation problem with the Indian Nursing Council put your course in doubt, and you had to leave that college. With everything already going on at home, that year was heavy. I want you to know you did not carry it alone."
    },
    {
      date: "Today and ahead",
      title: "Still here, still choosing us",
      key: true,
      body: "Eight March 2022 started this. We are still writing it. Not perfectly, not every day easily, but together — and that is the part I care about most."
    }
  ];

  function buildTimeline() {
    const host = $("#timelineList");
    if (!host) return;

    TIMELINE.forEach((item, i) => {
      const article = document.createElement("article");
      article.className = "tl-item reveal" + (item.key ? " key" : "");

      const dot = document.createElement("span");
      dot.className = "tl-dot";
      dot.setAttribute("aria-hidden", "true");
      dot.innerHTML = "<i></i>";

      const col = document.createElement("div");
      col.className = "tl-col";

      const head = document.createElement("button");
      head.type = "button";
      head.className = "tl-head";
      head.setAttribute("aria-expanded", "false");
      head.setAttribute("aria-controls", "tl-body-" + i);
      head.innerHTML =
        '<span class="tl-date">' + item.date + "</span>" +
        '<span class="tl-title">' + item.title + "</span>";

      const body = document.createElement("div");
      body.className = "tl-body";
      body.id = "tl-body-" + i;
      const p = document.createElement("p");
      p.textContent = item.body;
      body.appendChild(p);

      const rule = document.createElement("span");
      rule.className = "tl-rule";

      col.appendChild(head);
      col.appendChild(body);
      col.appendChild(rule);
      article.appendChild(dot);
      article.appendChild(col);
      host.appendChild(article);

      head.addEventListener("click", () => {
        const isOpen = article.classList.toggle("open");
        head.setAttribute("aria-expanded", String(isOpen));
      });
    });

    // open the first and the beginning date by default
    const items = $$(".tl-item", host);
    if (items[2]) items[2].classList.add("open");
  }

  /* ---------------------------------------------------------
     CALENDAR — March 2022
     --------------------------------------------------------- */
  const DAY_NOTES = {
    7: { label: "07 March 2022", text: "You told me you liked me. I said I would think about it." },
    8: { label: "08 March 2022", text: "I told you I liked you too. This is where we begin." }
  };

  function buildCalendar() {
    const host = $("#calendar");
    const note = $("#calendarNote");
    if (!host) return;

    const year = 2022;
    const month = 2; // March
    const first = new Date(year, month, 1);
    const days = new Date(year, month + 1, 0).getDate();
    const offset = (first.getDay() + 6) % 7; // Monday first

    let html = '<div class="cal-head"><span class="cal-month">March</span><span class="cal-year">2022</span></div>';
    html += '<div class="cal-days">';
    ["M", "T", "W", "T", "F", "S", "S"].forEach((d) => {
      html += '<span class="cal-dow">' + d + "</span>";
    });
    for (let i = 0; i < offset; i++) html += '<span class="cal-cell empty"></span>';

    for (let d = 1; d <= days; d++) {
      const isMarked = !!DAY_NOTES[d];
      const cls = "cal-cell" + (isMarked ? " marked" : "") + (d === 8 ? " main" : "");
      if (isMarked) {
        html += '<button type="button" class="' + cls + '" data-day="' + d + '" aria-label="' + DAY_NOTES[d].label + '">' + d + "</button>";
      } else {
        html += '<span class="' + cls + '">' + d + "</span>";
      }
    }
    html += "</div>";
    host.innerHTML = html;

    $$(".cal-cell.marked", host).forEach((cell) => {
      cell.addEventListener("click", () => {
        const data = DAY_NOTES[cell.dataset.day];
        note.innerHTML =
          '<p class="note-day">' + data.label + '</p><p class="note-text">' + data.text + "</p>";
      });
    });
  }

  /* ---------------------------------------------------------
     MENU
     --------------------------------------------------------- */
  const SECTIONS = [
    { id: "opening", label: "The opening" },
    { id: "beginning", label: "The beginning" },
    { id: "timeline", label: "The timeline" },
    { id: "school", label: "Our secret school world" },
    { id: "tour", label: "The zoo and the beach" },
    { id: "routine", label: "5 PM — our little routine" },
    { id: "distance", label: "Miles between us" },
    { id: "meetings", label: "Our meeting memories" },
    { id: "letter", label: "A letter for difficult days" },
    { id: "gallery", label: "Little fragments of forever" },
    { id: "love", label: "Things I love about you" },
    { id: "final", label: "The final letter" }
  ];

  function buildMenu() {
    const list = $("#menuList");
    if (!list) return;
    SECTIONS.forEach((sec, i) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = '<span class="n">' + String(i + 1).padStart(2, "0") + "</span><span>" + sec.label + "</span>";
      btn.addEventListener("click", () => {
        closeMenu();
        scrollToId(sec.id);
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  const menu = $("#menu");
  const menuBtn = $("#menuBtn");

  function openMenu() {
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
  }
  function closeMenu() {
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", () => (menu.hidden ? openMenu() : closeMenu()));
  $("#menuClose").addEventListener("click", closeMenu);

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  $$("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => scrollToId(btn.dataset.scroll.replace("#", "")));
  });

  /* ---------------------------------------------------------
     REVEAL ON SCROLL
     --------------------------------------------------------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const siblings = Array.prototype.slice
            .call(el.parentElement.children)
            .filter((c) => c.classList.contains("reveal"));
          const idx = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = Math.min(idx, 6) * 70 + "ms";
          el.classList.add("in");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------
     TOPBAR + PROGRESS + SOFT PARALLAX
     --------------------------------------------------------- */
  function initScrollChrome() {
    const bar = $("#progressBar");
    const topbar = $("#topbar");
    const parallax = $$(".sunwash, .glow");
    let ticking = false;

    function update() {
      const y = window.scrollY || window.pageYOffset;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
      if (topbar) topbar.classList.toggle("solid", y > 60);
      if (!reduceMotion) {
        parallax.forEach((el, i) => {
          el.style.transform = "translate3d(0," + (y * (i % 2 ? -0.04 : 0.05)).toFixed(1) + "px,0)";
        });
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  /* ---------------------------------------------------------
     5 PM ROUTINE
     --------------------------------------------------------- */
  function initRoutine() {
    const clock = $("#callClock");
    const status = $("#callStatus");
    const phone = $("#phone");
    const lines = $$("#callLines li");
    if (!clock) return;

    const DURATION = 11000; // 11 seconds for 5:00 -> 5:45
    let started = false;

    function run() {
      if (started) return;
      started = true;
      const start = performance.now();
      if (phone) phone.classList.add("live");
      if (status) status.textContent = "On call";

      function frame(now) {
        const p = Math.min(1, (now - start) / DURATION);
        const minutes = Math.round(p * 45);
        const mm = String(minutes).padStart(2, "0");
        clock.textContent = "5:" + mm + " PM";
        lines.forEach((li) => {
          if (Number(li.dataset.at) <= minutes) li.classList.add("shown");
        });
        if (p < 1) {
          window.requestAnimationFrame(frame);
        } else if (status) {
          status.textContent = "Call ended at six";
        }
      }
      window.requestAnimationFrame(frame);
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      clock.textContent = "5:45 PM";
      lines.forEach((li) => li.classList.add("shown"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            io.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    io.observe($("#routine"));
  }

  /* ---------------------------------------------------------
     ENVELOPE
     --------------------------------------------------------- */
  function initEnvelope() {
    const envelope = $("#envelope");
    const openBtn = $("#envOpen");
    const closeBtn = $("#envClose");
    const stage = $("#envelopeStage");
    if (!envelope || !openBtn) return;

    openBtn.addEventListener("click", () => {
      envelope.classList.add("open");
      stage.classList.add("opened");
      closeBtn.hidden = false;
      window.setTimeout(() => {
        envelope.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }, 260);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        envelope.classList.remove("open");
        stage.classList.remove("opened");
        closeBtn.hidden = true;
        openBtn.focus();
        envelope.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      });
    }
  }

  /* ---------------------------------------------------------
     REUNION LETTER (small envelope)
     --------------------------------------------------------- */
  function initReunion() {
    const btn = $(".envelope-mini");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const open = btn.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------------------------------------------------------
     TOGETHER COUNTER — days, hours, minutes, seconds
     --------------------------------------------------------- */
  function initTogether() {
    const nums = $$("[data-tc]");
    if (!nums.length) return;

    const start = new Date(CONFIG.startDate || "2022-03-08T00:00:00+05:30").getTime();
    const pad = (n) => String(n).padStart(2, "0");
    const set = (key, value) => {
      const el = nums.filter((n) => n.dataset.tc === key)[0];
      if (el && el.textContent !== value) el.textContent = value;
    };

    function tick() {
      const total = Math.max(0, Math.floor((Date.now() - start) / 1000));
      set("days", String(Math.floor(total / 86400)).padStart(4, "0"));
      set("hours", pad(Math.floor((total % 86400) / 3600)));
      set("minutes", pad(Math.floor((total % 3600) / 60)));
      set("seconds", pad(total % 60));
    }

    tick();
    window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
  }

  /* ---------------------------------------------------------
     MUSIC
     --------------------------------------------------------- */
  function initMusic() {
    const btn = $("#musicBtn");
    const audio = $("#audio");
    if (!btn || !audio) return;
    const label = $(".music-label", btn);
    const src = CONFIG.music && CONFIG.music.src;

    let flashTimer;
    function flashLabel(text) {
      if (!label) return;
      if (!label.dataset.label) label.dataset.label = label.textContent.trim();
      label.textContent = text;
      window.clearTimeout(flashTimer);
      flashTimer = window.setTimeout(() => {
        label.textContent = label.dataset.label;
      }, 2400);
    }

    function setPlaying(on) {
      btn.classList.toggle("playing", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? "Pause our song" : "Play our song");
    }

    if (!src) {
      btn.classList.add("unavailable");
      btn.addEventListener("click", () => flashLabel("Add a song first"));
      return;
    }

    audio.src = src;
    audio.loop = true;

    audio.addEventListener("playing", () => setPlaying(true));
    audio.addEventListener("pause", () => setPlaying(false));
    audio.addEventListener("error", () => {
      btn.classList.add("unavailable");
      flashLabel("Add audio/our-song.mp3");
    });

    /* The song starts by itself. Most browsers block sound before the first
       tap, so in that case it starts silent and turns the sound on at the
       first tap, key press or touch. */
    const unmute = () => {
      if (!audio.muted) return;
      audio.muted = false;
      if (audio.paused) audio.play().catch(() => {});
    };

    const listenForFirstTouch = () => {
      ["pointerdown", "keydown", "touchstart"].forEach((evt) =>
        window.addEventListener(evt, unmute, { once: true })
      );
    };

    const start = audio.play();
    if (start && start.catch) {
      start.catch(() => {
        audio.muted = true;
        const quiet = audio.play();
        if (quiet && quiet.catch) quiet.catch(() => setPlaying(false));
        listenForFirstTouch();
      });
    }

    btn.addEventListener("click", () => {
      if (audio.paused) {
        audio.muted = false;
        audio.play().then(
          () => setPlaying(true),
          () => flashLabel("Could not play")
        );
      } else if (audio.muted) {
        audio.muted = false;
        setPlaying(true);
      } else {
        audio.pause();
      }
    });
  }

  /* ---------------------------------------------------------
     KEYBOARD
     --------------------------------------------------------- */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (menu && !menu.hidden) closeMenu();
    }
    if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowRight") showShot(lbIndex + 1);
      if (e.key === "ArrowLeft") showShot(lbIndex - 1);
    }
  });

  /* ---------------------------------------------------------
     START
     --------------------------------------------------------- */
  loadStaticPhotos();
  buildMeetings();
  buildGallery();
  buildTimeline();
  buildCalendar();
  buildMenu();
  initReveal();
  initScrollChrome();
  initRoutine();
  initEnvelope();
  initReunion();
  initTogether();
  initMusic();
})();
