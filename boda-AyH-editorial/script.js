/* ==========================================================================
   Invitación Editorial — Anahí & Heriberto (23 de Enero de 2027)
   Cuenta Regresiva, Copiar Datos Bancarios, Galería & Confirmación WhatsApp
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. CUENTA REGRESIVA HACIA EL SÁBADO 23 DE ENERO DE 2027 A LAS 6:00 P.M.
  const eventDate = new Date('2027-01-23T18:00:00-06:00').getTime();
  const daysEl = document.getElementById('timer-days');
  const hoursEl = document.getElementById('timer-hours');
  const minutesEl = document.getElementById('timer-minutes');
  const secondsEl = document.getElementById('timer-seconds');

  function updateCountdown() {
    const distance = eventDate - Date.now();
    if (distance <= 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minutesEl) minutesEl.textContent = '00';
      if (secondsEl) secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 1B. REPRODUCTOR DE MÚSICA CONTINUO (REGALO DE DIOS - JULIÓN ÁLVAREZ)
  const bgAudio = document.getElementById('bgAudio');
  const musicToggle = document.getElementById('musicToggle');
  const inlineSongBtn = document.getElementById('inlineSongBtn');
  const inlineSongIcon = document.getElementById('inlineSongIcon');
  let isPlaying = false;

  function syncMusicUI(playing) {
    isPlaying = playing;
    if (musicToggle) musicToggle.classList.toggle('playing', playing);
    if (inlineSongBtn) inlineSongBtn.classList.toggle('playing', playing);
    if (inlineSongIcon) inlineSongIcon.textContent = playing ? '❚❚' : '▶';
  }

  function playMusic() {
    if (!bgAudio) return;
    bgAudio
      .play()
      .then(() => {
        syncMusicUI(true);
      })
      .catch(() => {
        // Navegadores móviles requieren interacción explícita del usuario
      });
  }

  function pauseMusic() {
    if (!bgAudio) return;
    bgAudio.pause();
    syncMusicUI(false);
  }

  function toggleMusic() {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }

  if (musicToggle) musicToggle.addEventListener('click', toggleMusic);
  if (inlineSongBtn) inlineSongBtn.addEventListener('click', toggleMusic);

  // 1C. ANIMACIÓN DEL SOBRE 3D AL INICIO Y ARRANQUE AUTOMÁTICO DE CANCIÓN
  const envelopeIntro = document.getElementById('envelopeIntro');
  const envelopeBox = document.getElementById('envelopeBox');
  let envelopeOpened = false;

  function openEnvelopeAndStartMusic() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    // El clic en el sobre desbloquea el audio en iOS/Android/Safari automáticamente
    playMusic();

    if (envelopeBox) {
      envelopeBox.classList.remove('new');
      envelopeBox.classList.add('open');
    }

    setTimeout(() => {
      if (envelopeIntro) envelopeIntro.classList.add('is-done');
      document.body.classList.remove('intro-locked');
    }, 3150);
  }

  if (envelopeBox) {
    envelopeBox.addEventListener('click', openEnvelopeAndStartMusic);
    envelopeBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelopeAndStartMusic();
      }
    });
  } else {
    document.body.classList.remove('intro-locked');
  }

  // 2. REVEAL SUAVE AL HACER SCROLL
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );
  reveals.forEach((el) => observer.observe(el));

  // 3. COPIAR CLABE / TARJETA
  document.querySelectorAll('.ledger-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;

      const showCopied = () => {
        const prev = btn.textContent;
        btn.textContent = '¡Copiado!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = prev;
          btn.classList.remove('copied');
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(showCopied).catch(() => {
          fallbackCopy(value);
          showCopied();
        });
      } else {
        fallbackCopy(value);
        showCopied();
      }
    });
  });

  function fallbackCopy(text) {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    document.body.removeChild(tmp);
  }

  // 4. LIGHTBOX DE GALERÍA
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.eg-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxModal.classList.add('active');
      }
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => lightboxModal.classList.remove('active'));
  }
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) lightboxModal.classList.remove('active');
    });
  }

  // 5. CONFIRMACIÓN POR WHATSAPP (+52 648 100 7857)
  const rsvpModal = document.getElementById('rsvpModal');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const rsvpForm = document.getElementById('rsvpForm');

  if (openModalBtn && rsvpModal) {
    openModalBtn.addEventListener('click', () => rsvpModal.classList.add('active'));
  }
  if (closeModalBtn && rsvpModal) {
    closeModalBtn.addEventListener('click', () => rsvpModal.classList.remove('active'));
  }
  if (rsvpModal) {
    rsvpModal.addEventListener('click', (e) => {
      if (e.target === rsvpModal) rsvpModal.classList.remove('active');
    });
  }

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const guestName = document.getElementById('guestName').value.trim();
      const attendance = document.getElementById('guestAttendance').value;
      const guestCount = document.getElementById('guestCount').value;
      const guestNote = document.getElementById('guestNote').value.trim();

      const phoneNumber = '526481007857';

      let message = '¡Hola, Anahí y Heriberto!\n\n';
      if (attendance === 'Sí, asistiré') {
        message += 'Con mucha alegría, confirmo mi asistencia a su boda este 23 de enero de 2027.\n\n';
        message += `• *Nombre completo:* ${guestName}\n`;
        message += `• *Número de asistentes:* ${guestCount}\n`;
      } else {
        message += 'Les agradezco mucho la invitación a su boda este 23 de enero de 2027, lamentablemente no podré asistir.\n\n';
        message += `• *Nombre completo:* ${guestName}\n`;
      }
      if (guestNote) {
        message += `• *Mensaje:* ${guestNote}\n`;
      }
      message += '\n¡Qué emoción poder acompañarlos en un día tan especial!';

      window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      rsvpModal.classList.remove('active');
    });
  }
});

