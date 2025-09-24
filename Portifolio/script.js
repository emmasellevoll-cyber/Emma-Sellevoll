/* ===========================
   Små hjelpefunksjoner i UI
   =========================== */

/**
 * Setter dynamisk årstall i footer.
 * (Gjør at du slipper å endre hvert år.)
 */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/**
 * Modal for “Programmering”-kortet:
 * - Åpnes når brukeren klikker på kortet med .js-open-stack
 * - Lukkes via ✕, ESC (native), eller klikk utenfor kortet
 */
const stackBtn = document.querySelector('.js-open-stack');
const modal = document.getElementById('stackModal');
const closeBtn = modal?.querySelector('.modal-close');

stackBtn?.addEventListener('click', () => modal.showModal());
closeBtn?.addEventListener('click', () => modal.close());

// Lukk ved klikk på backdrop (område utenfor modal-kortet)
modal?.addEventListener('click', (e) => {
  const card = modal.querySelector('.modal-card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  const clickInside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  if (!clickInside) modal.close();
});

/**
 * (Valgfritt) Scroll-reveal med IntersectionObserver
 * Får elementer til å "fade inn" når de kommer i view.
 * Krever at CSS har initial opacity/transform (lagt inn over).
 */
if ('IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll('.hero .card, .project, .t-item .t-content, .tag, .star');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealTargets.forEach(el => io.observe(el));
}

// Flytter første .item til slutten ved Next, og siste til starten ved Prev
document.addEventListener('DOMContentLoaded', () => {
  const slide = document.querySelector('.slide');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  if (!slide || !nextBtn || !prevBtn) return;

  nextBtn.addEventListener('click', () => {
    const items = slide.querySelectorAll('.item');
    if (items.length) slide.appendChild(items[0]);
  });

  prevBtn.addEventListener('click', () => {
    const items = slide.querySelectorAll('.item');
    if (items.length) slide.prepend(items[items.length - 1]);
  });
});
