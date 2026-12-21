/* Portfolio interactions for Mahtab Hassan Ayon */

document.addEventListener('DOMContentLoaded', () => {
  // Reveal sections as they enter the viewport.
  const sections = document.querySelectorAll('section.fade');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    sections.forEach((section) => revealObserver.observe(section));
  } else {
    sections.forEach((section) => section.classList.add('in'));
  }

  // Highlight the navigation item for the section currently in view.
  const navLinks = [...document.querySelectorAll('.tabbar a[href^="#"]')];
  const sectionById = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sectionById.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', isActive);
          if (isActive) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

    sectionById.forEach((section) => navObserver.observe(section));
  }

  // Toggle the contact menu when the profile photo is clicked.
  const avatarButton = document.getElementById('avatarBtn');
  const contactPopup = document.getElementById('contactPop');

  if (avatarButton && contactPopup) {
    const closeContactMenu = () => {
      contactPopup.classList.remove('open');
      avatarButton.setAttribute('aria-expanded', 'false');
    };

    avatarButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !contactPopup.classList.contains('open');
      contactPopup.classList.toggle('open', willOpen);
      avatarButton.setAttribute('aria-expanded', String(willOpen));
    });

    contactPopup.addEventListener('click', (event) => event.stopPropagation());
    document.addEventListener('click', closeContactMenu);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeContactMenu();
        avatarButton.focus();
      }
    });
  }

  // Use smooth scrolling for in-page navigation.
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  });
});
