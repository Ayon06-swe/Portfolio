// Portfolio interactions

document.addEventListener('DOMContentLoaded', () => {
  // Reveal sections as they enter the viewport.
  const sections = document.querySelectorAll('section.fade');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach((section) => observer.observe(section));
  } else {
    sections.forEach((section) => section.classList.add('in'));
  }

  // Toggle the contact menu from the profile/avatar button.
  const avatarButton = document.getElementById('avatarBtn');
  const contactPopup = document.getElementById('contactPop');

  if (avatarButton && contactPopup) {
    const closeContactMenu = () => {
      contactPopup.classList.remove('open');
      avatarButton.setAttribute('aria-expanded', 'false');
    };

    avatarButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = contactPopup.classList.toggle('open');
      avatarButton.setAttribute('aria-expanded', String(isOpen));
    });

    contactPopup.addEventListener('click', (event) => event.stopPropagation());

    document.addEventListener('click', closeContactMenu);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeContactMenu();
    });
  }

  // Highlight the navigation item for the section currently in view.
  const navLinks = document.querySelectorAll('.tabnav[href^="#"]');
  const navTargets = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && navTargets.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px' });

    navTargets.forEach((target) => navObserver.observe(target));
  }
});
