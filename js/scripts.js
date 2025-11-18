const yearElement = document.querySelector('#year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const pageWrapper = document.querySelector('#page-wrapper');
const hamburgerButton = document.querySelector('#hamburgerButton');
const drawerNav = document.querySelector('#drawer-nav');
const drawerLinks = drawerNav ? drawerNav.querySelectorAll('a') : [];
const mobileQuery = window.matchMedia('(max-width: 999px)');

const closeDrawer = () => {
  if (pageWrapper) {
    pageWrapper.classList.remove('move-over');
  }
  if (hamburgerButton) {
    hamburgerButton.setAttribute('aria-expanded', 'false');
  }
};

const openDrawer = () => {
  if (pageWrapper) {
    pageWrapper.classList.add('move-over');
  }
  if (hamburgerButton) {
    hamburgerButton.setAttribute('aria-expanded', 'true');
  }
};

const isMobileView = () => mobileQuery.matches;

if (pageWrapper && hamburgerButton && drawerNav) {
  const toggleDrawer = () => {
    if (!isMobileView()) {
      return;
    }

    const isOpen = pageWrapper.classList.contains('move-over');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  hamburgerButton.addEventListener('click', toggleDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && pageWrapper.classList.contains('move-over')) {
      closeDrawer();
      hamburgerButton.focus();
    }
  });

  const handleViewportChange = () => {
    if (!isMobileView()) {
      closeDrawer();
    }
  };

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', handleViewportChange);
  } else if (typeof mobileQuery.addListener === 'function') {
    mobileQuery.addListener(handleViewportChange);
  }
}
