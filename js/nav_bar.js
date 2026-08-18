document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('#nav .nav-item');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  navItems.forEach((item) => {
    const trigger = item.querySelector('a');
    if (!trigger) return;

    trigger.addEventListener('click', (event) => {
      if (window.innerWidth <= 700) {
        event.preventDefault();
        item.classList.toggle('open');
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (window.innerWidth > 700) return;

    const nav = document.getElementById('nav');
    if (!nav) return;

    if (!nav.contains(event.target)) {
      navLinks?.classList.remove('open');
      navItems.forEach((item) => item.classList.remove('open'));
    }
  });
});
