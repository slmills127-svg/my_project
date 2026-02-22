// Toggle navigation menu (hamburger)
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

function toggleMenu() {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.classList.toggle('open');
}

if (navToggle) navToggle.addEventListener('click', toggleMenu);

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile nav if open
      if (mainNav.classList.contains('open')) toggleMenu();
    }
  });
});

// Project filtering
function filterProjects(category = 'all') {
  const projects = document.querySelectorAll('.project');
  projects.forEach(p => {
    const cat = p.getAttribute('data-category') || 'all';
    if (category === 'all' || cat === category) p.classList.remove('hidden');
    else p.classList.add('hidden');
  });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed','false'));
    btn.setAttribute('aria-pressed','true');
    const filter = btn.getAttribute('data-filter');
    filterProjects(filter);
  });
});

// Lightbox modal for project images
function openLightbox(src, alt) {
  const modal = document.createElement('div');
  modal.className = 'lightbox';
  modal.innerHTML = `
    <div class="lightbox-backdrop" tabindex="-1">
      <div class="lightbox-content" role="dialog" aria-modal="true">
        <button class="lightbox-close" aria-label="Close">×</button>
        <img src="${src}" alt="${alt}" />
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  function close() { modal.remove(); }
  modal.querySelector('.lightbox-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal || e.target.classList.contains('lightbox-backdrop')) close(); });
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
}

document.querySelectorAll('.project img').forEach(img => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', () => openLightbox(img.src, img.alt || 'Project image'));
});

// Contact form validation and feedback
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

function showStatus(message, isError = false) {
  if (!status) return;
  status.textContent = message;
  status.style.color = isError ? 'crimson' : 'green';
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    let valid = true;
    if (!name.value.trim()) { valid = false; name.setAttribute('aria-invalid','true'); }
    else name.removeAttribute('aria-invalid');
    if (!validateEmail(email.value)) { valid = false; email.setAttribute('aria-invalid','true'); }
    else email.removeAttribute('aria-invalid');
    if (!message.value.trim()) { valid = false; message.setAttribute('aria-invalid','true'); }
    else message.removeAttribute('aria-invalid');

    if (!valid) { showStatus('Please complete the required fields correctly.', true); return; }

    // Simulate successful submission (replace with real handler)
    showStatus('Message sent. Thanks!', false);
    form.reset();
  });

  // Real-time feedback
  ['name','email','message'].forEach(id => {
    const el = form.querySelector('#' + id);
    if (!el) return;
    el.addEventListener('input', () => {
      if (el.id === 'email') {
        if (validateEmail(el.value)) el.removeAttribute('aria-invalid');
      } else {
        if (el.value.trim()) el.removeAttribute('aria-invalid');
      }
      status.textContent = '';
    });
  });
}

// Expose some functions for testing in console
window.toggleMenu = toggleMenu;
window.filterProjects = filterProjects;
window.openLightbox = openLightbox;
