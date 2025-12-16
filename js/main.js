import services from '../data/services.js';

document.addEventListener('DOMContentLoaded', () => {

  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

  const grid = document.getElementById('catalogGrid');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('.theme-icon');

  services.forEach(service => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <div class="card-image"></div>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <a href="#contacts" class="btn ghost small">Оставить заявку</a>
    `;

    grid.appendChild(card);
  });

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    themeIcon.textContent =
      document.body.classList.contains('light') ? '🌞' : '🌙';
  });

});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});
