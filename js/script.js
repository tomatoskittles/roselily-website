/* ==========================================================================
   Roselily Designs Inc. - Storefront Interactivity
   --------------------------------------------------------------------------
   EASY UPDATE:
   Change ORDER_EMAIL below when your contact email changes.
   ========================================================================== */

const ORDER_EMAIL = 'rrr_rosie@yahoo.ca';

/* ---------- Toast Helper ---------- */
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message, duration = 2600) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, duration);
}

/* ---------- Enhance mailto: Links for Desktop Webmail Users ---------- */
const DEFAULT_SUBJECT = encodeURIComponent('Inquiry - Roselily Designs Inc.');

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  if (!link.getAttribute('href').includes('subject=')) {
    const sep = link.getAttribute('href').includes('?') ? '&' : '?';
    link.setAttribute('href', `${link.getAttribute('href')}${sep}subject=${DEFAULT_SUBJECT}`);
  }

  link.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(ORDER_EMAIL);
      showToast(`Email copied (${ORDER_EMAIL}) - paste into your email if no app opened`, 4500);
    } catch {
      showToast(`Email us at: ${ORDER_EMAIL}`, 4500);
    }
  });
});

/* ---------- Copy Email Button in Footer ---------- */
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(ORDER_EMAIL);
      showToast('Copied ' + ORDER_EMAIL);
    } catch {
      showToast('Email: ' + ORDER_EMAIL);
    }
  });
}

/* ---------- FAQ Accordion ---------- */
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

/* ---------- Mobile Nav Toggle ---------- */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Auto-Update Copyright Year ---------- */
const yearEl = document.getElementById('currentYear');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
