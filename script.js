/**
 * RAHIL & AIMAN WEDDING INVITATION — JAVASCRIPT
 * Strictly follows all rules from Anti-Gravity Build Guide
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. OPENING: BLOSSOM & OUD MECHANICS (Envelope + Curtains)
  // =========================================================================
  const openingOverlay = document.getElementById('opening-overlay');
  const envelopeStage = document.getElementById('envelope-stage');
  const envelopeTrigger = document.getElementById('envelope-trigger');
  const waxSeal = document.getElementById('wax-seal');
  const curtainsStage = document.getElementById('curtains-stage');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const fullscreenBtn = document.getElementById('fullscreen-btn');
  const openingCanvas = document.getElementById('opening-canvas');

  let isOpeningTriggered = false;

  // Sparkle / Dust Particle System for Opening Canvas
  let animFrameId = null;
  const particles = [];
  const ctx = openingCanvas.getContext('2d');

  function resizeOpeningCanvas() {
    openingCanvas.width = window.innerWidth;
    openingCanvas.height = window.innerHeight;
  }
  resizeOpeningCanvas();
  window.addEventListener('resize', resizeOpeningCanvas);

  function createParticles() {
    const count = 45;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * openingCanvas.width,
        y: Math.random() * openingCanvas.height,
        r: Math.random() * 2.2 + 0.8,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.7 - 0.2,
        alpha: Math.random() * 0.7 + 0.3,
        hue: Math.random() > 0.4 ? 'rgba(230, 202, 133, ' : 'rgba(255, 255, 255, '
      });
    }
  }
  createParticles();

  function drawParticles() {
    ctx.clearRect(0, 0, openingCanvas.width, openingCanvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < 0) p.y = openingCanvas.height;
      if (p.x < 0) p.x = openingCanvas.width;
      if (p.x > openingCanvas.width) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.hue + p.alpha + ')';
      ctx.shadowBlur = 6;
      ctx.shadowColor = '#d4af37';
      ctx.fill();
    });
    if (!openingOverlay.classList.contains('is-finished')) {
      animFrameId = requestAnimationFrame(drawParticles);
    }
  }
  drawParticles();

  // Fullscreen toggle handler
  fullscreenBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      fullscreenBtn.querySelector('.fs-icon-open').style.display = 'none';
      fullscreenBtn.querySelector('.fs-icon-close').style.display = 'block';
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        fullscreenBtn.querySelector('.fs-icon-open').style.display = 'block';
        fullscreenBtn.querySelector('.fs-icon-close').style.display = 'none';
      }
    }
  });

  // Tap to open envelope
  envelopeTrigger.addEventListener('click', () => {
    if (isOpeningTriggered) return;
    isOpeningTriggered = true;

    // Change 4: Start background music automatically on the open tap
    startMusic();

    // Step 2: Gold seal enlarges briefly (~0.8s) glowing softly
    waxSeal.classList.add('is-enlarged');

    // Create burst of sparkles around seal
    const sealRect = waxSeal.getBoundingClientRect();
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: sealRect.left + sealRect.width / 2,
        y: sealRect.top + sealRect.height / 2,
        r: Math.random() * 2.8 + 1.2,
        vx: (Math.random() - 0.5) * 5,
        vy: (Math.random() - 0.5) * 5,
        alpha: 1,
        hue: 'rgba(230, 202, 133, '
      });
    }

    setTimeout(() => {
      // Step 3: Curtains stage activates
      openingOverlay.classList.add('opening-triggered');
      curtainsStage.classList.add('is-active');

      setTimeout(() => {
        // Draped champagne curtains part left and right over 2.5s
        curtainsStage.classList.add('part-curtains');

        // After 2.5s curtains have smoothly parted completely
        setTimeout(() => {
          openingOverlay.classList.add('is-finished');
          document.body.classList.remove('is-locked');
          if (animFrameId) cancelAnimationFrame(animFrameId);

          // Reveal floating speaker button at bottom-right
          musicToggleBtn.classList.add('is-visible');
          if (isPlaying) {
            musicToggleBtn.classList.add('is-playing');
            musicToggleBtn.classList.remove('is-paused');
            musicToggleBtn.setAttribute('aria-label', 'Pause Background Music');
            musicToggleBtn.setAttribute('title', 'Pause Background Music');
          } else {
            musicToggleBtn.classList.add('is-paused');
            musicToggleBtn.classList.remove('is-playing');
            musicToggleBtn.setAttribute('aria-label', 'Play Background Music');
            musicToggleBtn.setAttribute('title', 'Play Background Music');
          }
        }, 2600);
      }, 150);
    }, 800);
  });


  // =========================================================================
  // 2. BACKGROUND MUSIC SYSTEM (3 Random Songs, Autoplay on Open Tap)
  // =========================================================================
  const playlist = [
    'assets/music/song-a-glimpse-piano.mp3',
    'assets/music/song-b.mp3',
    'assets/music/song-c.mp3'
  ];

  // Pick one of the 3 songs at random on each fresh load (Change 5)
  const selectedSong = playlist[Math.floor(Math.random() * playlist.length)];
  const weddingAudio = document.getElementById('wedding-audio');
  let isPlaying = false;

  if (weddingAudio) {
    weddingAudio.src = selectedSong;
    weddingAudio.volume = 0.5; // gentle background level (~half volume)
    weddingAudio.loop = true;  // loops seamlessly with no gap

    // Extra fallback for continuous loop
    weddingAudio.addEventListener('ended', () => {
      weddingAudio.currentTime = 0;
      weddingAudio.play().catch(() => {});
    });
  }

  function startMusic() {
    if (!weddingAudio || isPlaying) return;
    weddingAudio.volume = 0.5;
    weddingAudio.play().then(() => {
      isPlaying = true;
      if (musicToggleBtn) {
        musicToggleBtn.classList.remove('is-paused');
        musicToggleBtn.classList.add('is-playing');
        musicToggleBtn.setAttribute('aria-label', 'Pause Background Music');
        musicToggleBtn.setAttribute('title', 'Pause Background Music');
      }
    }).catch(err => {
      console.warn('Playback error on envelope open:', err);
    });
  }

  function toggleMusic(e) {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    if (!weddingAudio) return;

    if (isPlaying) {
      weddingAudio.pause();
      isPlaying = false;
      musicToggleBtn.classList.remove('is-playing');
      musicToggleBtn.classList.add('is-paused');
      musicToggleBtn.setAttribute('aria-label', 'Play Background Music');
      musicToggleBtn.setAttribute('title', 'Play Background Music');
    } else {
      weddingAudio.volume = 0.5;
      weddingAudio.play().then(() => {
        isPlaying = true;
        musicToggleBtn.classList.remove('is-paused');
        musicToggleBtn.classList.add('is-playing');
        musicToggleBtn.setAttribute('aria-label', 'Pause Background Music');
        musicToggleBtn.setAttribute('title', 'Pause Background Music');
      }).catch(err => {
        console.warn('Playback error:', err);
      });
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }


  // =========================================================================
  // 3. SCATTER PETALS BUTTON (Feature 7)
  // =========================================================================
  const scatterPetalsBtn = document.getElementById('scatter-petals-btn');
  const petalContainer = document.getElementById('petal-container');

  scatterPetalsBtn.addEventListener('click', () => {
    createPetalBurst();
  });

  function createPetalBurst() {
    const totalPetals = 45;
    const colors = ['petal-blush', 'petal-gold', 'petal-white'];

    for (let i = 0; i < totalPetals; i++) {
      const petal = document.createElement('div');
      petal.className = `falling-petal ${colors[Math.floor(Math.random() * colors.length)]}`;

      const startLeft = Math.random() * 100;
      const duration = (Math.random() * 2.8 + 3.2); // 3.2 to 6.0 seconds
      const delay = Math.random() * 0.8;
      const sizeScale = (Math.random() * 0.6 + 0.7);

      petal.style.left = `${startLeft}vw`;
      petal.style.animationDuration = `${duration}s`;
      petal.style.animationDelay = `${delay}s`;
      petal.style.transform = `scale(${sizeScale})`;

      petalContainer.appendChild(petal);

      // Remove after animation completes
      setTimeout(() => {
        if (petal && petal.parentNode) {
          petal.parentNode.removeChild(petal);
        }
      }, (duration + delay + 0.5) * 1000);
    }
  }


  // =========================================================================
  // 4. SCRATCH-TO-REVEAL DATE CARD (Feature 3)
  // =========================================================================
  const scratchCanvas = document.getElementById('scratch-canvas');
  const scratchInstructionPill = document.getElementById('scratch-instruction-pill');
  const scratchCtx = scratchCanvas.getContext('2d');
  let isScratching = false;
  let scratchedPixels = 0;
  let totalPixels = 0;
  let isDateRevealed = false;

  function initScratchCard() {
    const width = scratchCanvas.offsetWidth || 440;
    const height = scratchCanvas.offsetHeight || 280;
    scratchCanvas.width = width;
    scratchCanvas.height = height;
    totalPixels = width * height;

    // Paint luxurious gold-foil shimmer surface
    const goldGrad = scratchCtx.createLinearGradient(0, 0, width, height);
    goldGrad.addColorStop(0, '#E6CA85');
    goldGrad.addColorStop(0.3, '#D4AF37');
    goldGrad.addColorStop(0.6, '#B9975B');
    goldGrad.addColorStop(1, '#8A6A2D');
    scratchCtx.fillStyle = goldGrad;
    scratchCtx.fillRect(0, 0, width, height);

    // Add metallic foil speckles & decorative filigree
    scratchCtx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (let i = 0; i < 400; i++) {
      const px = Math.random() * width;
      const py = Math.random() * height;
      const pr = Math.random() * 1.5;
      scratchCtx.beginPath();
      scratchCtx.arc(px, py, pr, 0, Math.PI * 2);
      scratchCtx.fill();
    }

    // Border and engraved text on the gold foil
    scratchCtx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    scratchCtx.lineWidth = 1;
    scratchCtx.strokeRect(14, 14, width - 28, height - 28);

    scratchCtx.fillStyle = '#FFFFFF';
    scratchCtx.font = '500 19px "Cormorant Garamond", serif';
    scratchCtx.textAlign = 'center';
    scratchCtx.fillText('SCRATCH TO REVEAL', width / 2, height / 2 - 8);
    scratchCtx.font = '400 11px Jost, sans-serif';
    scratchCtx.fillText('SWIPE TO UNVEIL DATES', width / 2, height / 2 + 18);
  }

  // Check scratch percentage
  function checkScratchProgress() {
    if (isDateRevealed) return;
    try {
      const imgData = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height);
      const data = imgData.data;
      let transparentCount = 0;
      // Sample every 16th pixel for high efficiency
      const step = 16;
      for (let i = 3; i < data.length; i += 4 * step) {
        if (data[i] === 0) {
          transparentCount++;
        }
      }
      const totalSampled = data.length / (4 * step);
      const ratio = transparentCount / totalSampled;

      // ~40% cleared is enough to reveal completely
      if (ratio >= 0.38) {
        isDateRevealed = true;
        scratchCanvas.classList.add('is-cleared');
        if (scratchInstructionPill) {
          scratchInstructionPill.style.opacity = '0';
        }
      }
    } catch (e) {
      console.warn('Scratch calculation error:', e);
    }
  }

  function scratchAt(x, y) {
    if (isDateRevealed) return;
    scratchCtx.globalCompositeOperation = 'destination-out';
    scratchCtx.beginPath();
    scratchCtx.arc(x, y, 26, 0, Math.PI * 2);
    scratchCtx.fill();
  }

  function handleScratchMove(e) {
    if (!isScratching) return;
    e.preventDefault();
    const rect = scratchCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = (clientX - rect.left) * (scratchCanvas.width / rect.width);
    const y = (clientY - rect.top) * (scratchCanvas.height / rect.height);
    scratchAt(x, y);
    checkScratchProgress();
  }

  scratchCanvas.addEventListener('mousedown', (e) => {
    isScratching = true;
    handleScratchMove(e);
  });
  window.addEventListener('mouseup', () => { isScratching = false; });
  scratchCanvas.addEventListener('mousemove', handleScratchMove);

  scratchCanvas.addEventListener('touchstart', (e) => {
    isScratching = true;
    handleScratchMove(e);
  }, { passive: false });
  window.addEventListener('touchend', () => { isScratching = false; });
  scratchCanvas.addEventListener('touchmove', handleScratchMove, { passive: false });

  // Initialize once sizes are computed
  setTimeout(initScratchCard, 300);


  // =========================================================================
  // 5. COUNTDOWN: HOLD-THE-MOON REVEAL (Feature 1, Target: 2 Jan 2027, 7:00 PM IST)
  // Reversible on scroll away and back
  // =========================================================================
  const countdownSection = document.getElementById('countdown');
  const moonTouchArea = document.getElementById('moon-touch-area');
  const moonProgressCircle = document.getElementById('moon-progress-circle');
  const moonCountdownCover = document.getElementById('moon-countdown-cover');
  const countdownTicker = document.getElementById('countdown-ticker');

  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  const TARGET_DATE = new Date('2027-01-02T19:00:00+05:30').getTime();
  let countdownTimerId = null;
  let moonHoldTimer = null;
  let moonHoldStartTime = 0;
  const MOON_HOLD_DURATION = 3000; // 3 seconds hold
  const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 100; // ~628
  let isMoonRevealed = false;

  function updateCountdownClock() {
    const now = new Date().getTime();
    const distance = TARGET_DATE - now;

    if (distance <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMinutes.textContent = '00';
      cdSeconds.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    cdDays.textContent = String(days).padStart(2, '0');
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMinutes.textContent = String(minutes).padStart(2, '0');
    cdSeconds.textContent = String(seconds).padStart(2, '0');
  }

  function startMoonHold(e) {
    if (isMoonRevealed) return;
    if (e.type === 'touchstart') e.preventDefault();
    moonTouchArea.classList.add('is-holding');
    moonHoldStartTime = performance.now();

    function step(currentTime) {
      if (!moonHoldStartTime) return;
      const elapsed = currentTime - moonHoldStartTime;
      const progress = Math.min(elapsed / MOON_HOLD_DURATION, 1);
      const offset = CIRCLE_CIRCUMFERENCE * (1 - progress);
      moonProgressCircle.style.strokeDashoffset = offset;

      if (progress >= 1) {
        completeMoonReveal();
      } else {
        moonHoldTimer = requestAnimationFrame(step);
      }
    }
    moonHoldTimer = requestAnimationFrame(step);
  }

  function cancelMoonHold() {
    if (isMoonRevealed) return;
    moonTouchArea.classList.remove('is-holding');
    moonHoldStartTime = 0;
    if (moonHoldTimer) cancelAnimationFrame(moonHoldTimer);
    moonProgressCircle.style.strokeDashoffset = CIRCLE_CIRCUMFERENCE;
  }

  function completeMoonReveal() {
    isMoonRevealed = true;
    cancelMoonHold();

    // Small golden confetti burst
    createPetalBurst();

    moonCountdownCover.style.display = 'none';
    countdownTicker.style.display = 'block';

    updateCountdownClock();
    if (countdownTimerId) clearInterval(countdownTimerId);
    countdownTimerId = setInterval(updateCountdownClock, 1000);
  }

  moonTouchArea.addEventListener('mousedown', startMoonHold);
  window.addEventListener('mouseup', cancelMoonHold);
  moonTouchArea.addEventListener('mouseleave', cancelMoonHold);

  moonTouchArea.addEventListener('touchstart', startMoonHold, { passive: false });
  window.addEventListener('touchend', cancelMoonHold);
  moonTouchArea.addEventListener('touchcancel', cancelMoonHold);

  // REVERSIBLE SCROLL: Scrolling away from countdown covers it again
  const countdownObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting && isMoonRevealed) {
        // Reset to covered state
        isMoonRevealed = false;
        if (countdownTimerId) clearInterval(countdownTimerId);
        countdownTicker.style.display = 'none';
        moonCountdownCover.style.display = 'flex';
        moonProgressCircle.style.strokeDashoffset = CIRCLE_CIRCUMFERENCE;
      }
    });
  }, { threshold: 0.1 });
  countdownObserver.observe(countdownSection);


  // =========================================================================
  // 6. SHARE INVITATION BUTTON (Feature 8)
  // Opens native share sheet, or copies to clipboard and shows toast
  // =========================================================================
  const shareInvitationBtn = document.getElementById('share-invitation-btn');
  const toastMessage = document.getElementById('toast-message');

  function showToast(msg) {
    if (msg) toastMessage.textContent = msg;
    toastMessage.classList.add('is-active');
    setTimeout(() => {
      toastMessage.classList.remove('is-active');
    }, 2800);
  }

  shareInvitationBtn.addEventListener('click', () => {
    const shareData = {
      title: 'Wedding Invitation — Aiman with Rahil',
      text: 'You are cordially invited to celebrate the wedding of Aiman with Rahil on 1st & 2nd January 2027.\n\n• Rasm e Haldi (Sufi Night): Friday, 1 Jan 2027, 8:00 PM onwards\n• Nikah Ceremony: Saturday, 2 Jan 2027, 7:00 PM onwards\n\nVenues:\n• Haldi: Modern Garden Lawn, Pethasur, Gorewada\n• Nikah: Shyam Garden Lawns, Ayappa Nagar, Ring Road, Nagpur',
      url: window.location.href
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {
        copyInviteText(shareData.text);
      });
    } else {
      copyInviteText(shareData.text);
    }
  });

  function copyInviteText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Invitation copied');
      }).catch(() => {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      showToast('Invitation copied');
    } catch (e) {
      showToast('Unable to copy');
    }
    document.body.removeChild(textArea);
  }


  // =========================================================================
  // 7. SEND A MESSAGE VIA WHATSAPP (Change 5)
  // =========================================================================
  const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
  const guestNameInput = document.getElementById('guest-name');
  const guestMessageInput = document.getElementById('guest-message');
  const whatsappForm = document.getElementById('whatsapp-message-form');

  function handleSendWhatsapp() {
    const name = (guestNameInput ? guestNameInput.value.trim() : '') || 'A well-wisher';
    const message = (guestMessageInput ? guestMessageInput.value.trim() : '');

    if (!message) {
      if (guestMessageInput) {
        guestMessageInput.focus();
        showToast('Please enter your message');
      }
      return;
    }

    const text = `Assalamu Alaikum! ${name} sends duas and best wishes for Aiman with Rahil: ${message}`;
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank');
    showToast('Thank you for your duas!');
  }

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', handleSendWhatsapp);
  }
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSendWhatsapp();
    });
  }


  // =========================================================================
  // 8. SECTION 13: 3D GATE FINALE (Smooth, Reversible Opening on Scroll)
  // =========================================================================
  const finaleSection = document.getElementById('finale');
  const gateLeft = document.getElementById('gate-left');
  const gateRight = document.getElementById('gate-right');

  function updateGateAnimation() {
    if (!finaleSection || !gateLeft || !gateRight) return;

    const rect = finaleSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Calculate how far through the finale section we have scrolled
    // Start opening when section enters viewport, reaching fully open when scrolled in
    const startOffset = windowHeight * 0.85;
    const endOffset = 0;
    const currentPos = rect.top;

    let progress = 0;
    if (currentPos < startOffset) {
      progress = (startOffset - currentPos) / (startOffset - endOffset);
      progress = Math.max(0, Math.min(1, progress));
    }

    // Gate rotates from 0deg (closed) up to 88deg (fully parted)
    const angle = progress * 88;
    gateLeft.style.transform = `rotateY(-${angle}deg)`;
    gateRight.style.transform = `rotateY(${angle}deg)`;
  }

  window.addEventListener('scroll', updateGateAnimation, { passive: true });
  window.addEventListener('resize', updateGateAnimation);
  updateGateAnimation();


  // =========================================================================
  // 9. REVERSIBLE SCROLL REVEALS (Intersection Observer)
  // Fully reversible: scrolling away and back restores initial state
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal-item, .reveal-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        // Reversible rule: remove class when scrolled out of view
        entry.target.classList.remove('is-visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
});
