(() => {
  const GALLERY_ITEMS = [
    {
      src: "assets/images/photobooth-kirara-ziggy.jpeg",
      caption: "Kirara ♡ + Usman ♡ — My Favorite Person"
    },
    {
      src: "assets/images/observatory.jpeg",
      caption: "Twilight Observatory — Lampu kota & kita berdua"
    },
    {
      src: "assets/images/vinewood.jpeg",
      caption: "Golden Hour Drive — Roadtrip sore penuh tawa"
    },
    {
      src: "assets/images/yacht.jpeg",
      caption: "Sunset on the Deck — Angin laut & senyum kamu"
    },
    {
      src: "assets/images/photobooth-classic.jpeg",
      caption: "Classic Studio Strip ♡"
    },
    {
      src: "assets/images/photobooth-dark.jpeg",
      caption: "You & Me Frame 🎀"
    },
    {
      src: "assets/images/strip-adventures.jpeg",
      caption: "Our Little Adventures — Pantai, Gunung, Karnaval & Halloween ✨"
    },
    {
      src: "assets/images/strip-seasons.jpeg",
      caption: "Every Season With You — Salju, Arcade, Gurun & Malam ❄️"
    }
  ];

  // Elements
  const body = document.body;
  const welcomeGate = document.getElementById("welcomeGate");
  const openStoryBtn = document.getElementById("openStoryBtn");
  const openSilentBtn = document.getElementById("openSilentBtn");

  const bgMusic = document.getElementById("bgMusic");
  const musicPlayer = document.getElementById("musicPlayer");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const muteBtn = document.getElementById("muteBtn");

  const sendLoveBtn = document.getElementById("sendLoveBtn");
  const navHugBtn = document.getElementById("navHugBtn");
  const loveCountEl = document.getElementById("loveCount");
  const navHugCountEl = document.getElementById("navHugCount");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");

  let currentIndex = 0;
  let loveCount = Number(localStorage.getItem("kirara_love_count") || 100);

  const syncLoveCount = () => {
    loveCountEl.textContent = String(loveCount);
    navHugCountEl.textContent = String(loveCount);
  };
  syncLoveCount();

  // ================= AUDIO PLAYER =================
  const updatePlayerUI = () => {
    const isPlaying = !bgMusic.paused && !bgMusic.ended;
    musicPlayer.classList.toggle("is-playing", isPlaying);
    playPauseBtn.textContent = isPlaying ? "⏸" : "▶";
    muteBtn.textContent = bgMusic.muted ? "🔇" : "🔊";
  };

  const fadeInMusic = async () => {
    try {
      bgMusic.volume = 0;
      await bgMusic.play();
      updatePlayerUI();
      let vol = 0;
      const timer = setInterval(() => {
        vol = Math.min(0.75, vol + 0.05);
        bgMusic.volume = vol;
        if (vol >= 0.75) clearInterval(timer);
      }, 60);
    } catch {
      updatePlayerUI();
    }
  };

  const enterSite = (withMusic) => {
    welcomeGate.classList.add("is-hidden");
    body.classList.remove("locked");
    burstHearts(window.innerWidth / 2, window.innerHeight / 2, 22);
    if (withMusic) {
      fadeInMusic();
    }
  };

  openStoryBtn.addEventListener("click", () => enterSite(true));
  openSilentBtn.addEventListener("click", () => enterSite(false));

  playPauseBtn.addEventListener("click", async () => {
    if (bgMusic.paused) {
      await fadeInMusic();
    } else {
      bgMusic.pause();
      updatePlayerUI();
    }
  });

  muteBtn.addEventListener("click", () => {
    bgMusic.muted = !bgMusic.muted;
    updatePlayerUI();
  });

  bgMusic.addEventListener("play", updatePlayerUI);
  bgMusic.addEventListener("pause", updatePlayerUI);

  // ================= LOVE COUNTER & BURST =================
  const triggerLove = (event) => {
    loveCount += 1;
    localStorage.setItem("kirara_love_count", String(loveCount));
    syncLoveCount();
    const rect = event.currentTarget.getBoundingClientRect();
    burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
  };

  sendLoveBtn.addEventListener("click", triggerLove);
  navHugBtn.addEventListener("click", triggerLove);

  // ================= FLIP CARDS =================
  document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });
  });

  // ================= PROMISES CHECKLIST =================
  const savedPromises = JSON.parse(localStorage.getItem("kirara_promises") || "{}");
  document.querySelectorAll(".promise-item").forEach((btn) => {
    const id = btn.dataset.id;
    const check = btn.querySelector(".promise-check");

    const applyState = (done) => {
      btn.classList.toggle("is-done", done);
      check.textContent = done ? "✓" : "♡";
    };

    applyState(Boolean(savedPromises[id]));

    btn.addEventListener("click", (e) => {
      const next = !btn.classList.contains("is-done");
      savedPromises[id] = next;
      localStorage.setItem("kirara_promises", JSON.stringify(savedPromises));
      applyState(next);
      if (next) {
        const rect = btn.getBoundingClientRect();
        burstHearts(rect.left + 32, rect.top + rect.height / 2, 8);
      }
    });
  });

  // ================= LIGHTBOX =================
  const openLightbox = (index) => {
    currentIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightbox.hidden = false;
    body.classList.add("locked");
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    if (welcomeGate.classList.contains("is-hidden")) {
      body.classList.remove("locked");
    }
  };

  document.querySelectorAll("[data-index]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(Number(el.dataset.index));
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => openLightbox(currentIndex - 1));
  lightboxNext.addEventListener("click", () => openLightbox(currentIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
  });

  // ================= SCROLL REVEAL =================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // ================= AMBIENT HEARTS CANVAS =================
  const canvas = document.getElementById("ambientCanvas");
  const ctx = canvas.getContext("2d");
  const particles = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const createParticle = (x, y, burst = false) => ({
    x: x ?? Math.random() * canvas.width,
    y: y ?? canvas.height + 20,
    size: burst ? 8 + Math.random() * 8 : 5 + Math.random() * 6,
    vx: burst ? (Math.random() - 0.5) * 4.5 : (Math.random() - 0.5) * 0.6,
    vy: burst ? -2 - Math.random() * 4.2 : -0.45 - Math.random() * 0.8,
    alpha: burst ? 0.95 : 0.28 + Math.random() * 0.25,
    decay: burst ? 0.016 : 0.0006,
    color: Math.random() > 0.35 ? "#e64980" : "#ff8fab"
  });

  function burstHearts(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      particles.push(createParticle(x, y, true));
    }
  }

  for (let i = 0; i < 16; i += 1) {
    const p = createParticle();
    p.y = Math.random() * canvas.height;
    particles.push(p);
  }

  const drawHeart = (x, y, size, color, alpha) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.beginPath();
    const s = size * 0.5;
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.8, -s * 1.4, 0, -s * 0.55);
    ctx.bezierCurveTo(s * 0.8, -s * 1.4, s * 1.4, -s * 0.2, 0, s);
    ctx.fill();
    ctx.restore();
  };

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (particles.length < 22 && Math.random() < 0.06) {
      particles.push(createParticle());
    }

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      drawHeart(p.x, p.y, p.size, p.color, p.alpha);

      if (p.alpha <= 0 || p.y < -30) {
        particles.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  };
  animate();
})();

