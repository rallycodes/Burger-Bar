document.addEventListener('DOMContentLoaded', function() {
  // Get DOM elements
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeBtn = document.querySelector('.close-btn');
  const overlay = document.createElement('div');
  const body = document.body;

  // Create overlay element
  overlay.className = 'overlay';
  document.body.appendChild(overlay);

  // Toggle mobile menu
  function toggleMobileMenu() {
    mobileNav.classList.toggle('active');
    overlay.classList.toggle('active');
    body.classList.toggle('no-scroll');
  }

  // Open mobile menu
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when clicking close button
  closeBtn.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when clicking on overlay
  overlay.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when clicking on a nav link
  const navLinks = document.querySelectorAll('.mobile-nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', toggleMobileMenu);
  });

  // Close mobile menu when window is resized to desktop
  function handleResize() {
    if (window.innerWidth > 1024) {
      mobileNav.classList.remove('active');
      overlay.classList.remove('active');
      body.classList.remove('no-scroll');
    }
  }

  // Add resize event listener
  window.addEventListener('resize', handleResize);

  // Add no-scroll class to body when menu is open
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
      toggleMobileMenu();
    }
  });
});
