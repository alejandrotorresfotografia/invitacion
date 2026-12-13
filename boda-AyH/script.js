/* ==========================================================================
   Invitación de Boda — Anahí Serna & Heriberto Pereira (23 de Enero de 2027)
   Sobre 3D, Cuenta Regresiva, Copiar Datos Bancarios, Galería & WhatsApp RSVP
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. CUENTA REGRESIVA HACIA EL SÁBADO 23 DE ENERO DE 2027 A LAS 6:00 P.M.
  const eventDate = new Date('2027-01-23T18:00:00-06:00').getTime();

  const daysEl = document.getElementById('timer-days');
  const hoursEl = document.getElementById('timer-hours');
  const minutesEl = document.getElementById('timer-minutes');
  const secondsEl = document.getElementById('timer-seconds');

  function updateCountdown() {
    const now = Date.now();
    const distance = eventDate - now;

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

  // 2. DESTELLOS DORADOS FLOTANTES
  const petalsContainer = document.querySelector('.petals-container');
  if (petalsContainer) {
    for (let i = 0; i < 16; i++) {
      const petal = document.createElement('div');
      petal.classList.add('petal');
      const size = 8 + Math.random() * 10;
      petal.style.left = `${Math.random() * 100}vw`;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.25}px`;
      petal.style.animationDuration = `${7 + Math.random() * 8}s`;
      petal.style.animationDelay = `${Math.random() * 5}s`;
      petalsContainer.appendChild(petal);

      petal.addEventListener('animationiteration', () => {
        petal.style.left = `${Math.random() * 100}vw`;
      });
    }
  }

  // 3. ANIMACIONES AL HACER SCROLL
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  // 4. SOBRE 3D DE BIENVENIDA
  const welcomeScreen = document.getElementById('welcomeScreen');
  const openInvitationBtn = document.getElementById('openInvitationBtn');
  const envelopeWrapper = document.getElementById('envelopeWrapper');
  let hasOpened = false;

  function triggerOpenSequence() {
    if (hasOpened) return;
    hasOpened = true;

    if (envelopeWrapper) {
      envelopeWrapper.classList.add('opening');
    }

    setTimeout(() => {
      if (welcomeScreen) {
        welcomeScreen.classList.add('hidden');
      }
    }, 1250);
  }

  if (openInvitationBtn) {
    openInvitationBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerOpenSequence();
    });
  }

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener('click', triggerOpenSequence);
  }

  // 5. COPIAR CLABE / TARJETA
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;

      const markCopied = () => {
        const original = btn.textContent;
        btn.textContent = '¡Copiado!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(markCopied).catch(() => {
          fallbackCopy(value);
          markCopied();
        });
      } else {
        fallbackCopy(value);
        markCopied();
      }
    });
  });

  function fallbackCopy(text) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  }

  // 6. LIGHTBOX DE GALERÍA
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxModal.classList.add('active');
      }
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  // 7. MODAL DE CONFIRMACIÓN POR WHATSAPP (+52 648 100 7857)
  const rsvpModal = document.getElementById('rsvpModal');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const rsvpForm = document.getElementById('rsvpForm');

  if (openModalBtn && rsvpModal) {
    openModalBtn.addEventListener('click', () => {
      rsvpModal.classList.add('active');
    });
  }

  if (closeModalBtn && rsvpModal) {
    closeModalBtn.addEventListener('click', () => {
      rsvpModal.classList.remove('active');
    });
  }

  if (rsvpModal) {
    rsvpModal.addEventListener('click', (e) => {
      if (e.target === rsvpModal) {
        rsvpModal.classList.remove('active');
      }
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

      const encodedUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(encodedUrl, '_blank', 'noopener');
      rsvpModal.classList.remove('active');
    });
  }
});

