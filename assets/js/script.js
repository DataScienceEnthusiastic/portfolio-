'use strict';

// Project category filter
const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('.project-card[data-category]');
const filterEmpty = document.querySelector('[data-filter-empty]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    let visible = 0;
    projectCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (filterEmpty) filterEmpty.hidden = visible !== 0;
  });
});

// Footer year
const yearEl = document.querySelector('[data-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Contact form: instant AJAX submit, no redirect/captcha page
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  const statusEl = contactForm.querySelector('[data-form-status]');
  const submitBtn = contactForm.querySelector('[data-submit-btn]');
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(contactForm).entries());
    if (data._honey) return; // spam bot
    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending…';
    statusEl.textContent = '';
    statusEl.className = 'form-status';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
      const res = await fetch('https://formsubmit.co/ajax/udaydiware@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...data, _captcha: 'false' }),
        signal: controller.signal,
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || String(result.success) !== 'true') throw new Error('send failed');
      contactForm.reset();
      statusEl.textContent = '✓ Message sent. I usually reply within a day.';
      statusEl.classList.add('is-success');
    } catch {
      // FormSubmit is down/slow: fall back instantly to the visitor's mail app, prefilled.
      const subject = encodeURIComponent('Portfolio contact — ' + (data.name || ''));
      const body = encodeURIComponent((data.message || '') + '\n\n— ' + (data.name || '') + ' (' + (data.email || '') + ')');
      statusEl.innerHTML = 'Form service is slow right now — opening your mail app instead, message prefilled. Or write to <a href="mailto:udaydiware@gmail.com">udaydiware@gmail.com</a>.';
      statusEl.classList.add('is-error');
      window.location.href = 'mailto:udaydiware@gmail.com?subject=' + subject + '&body=' + body;
    } finally {
      clearTimeout(timer);
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}
