const cursor = document.querySelector('.cursor');
const hoverTargets = document.querySelectorAll('a, button, .project-link, .role-card');

if (cursor) {
  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  function animateCursor() {
    currentX += (mouseX - currentX) * 0.18;
    currentY += (mouseY - currentY) * 0.18;
    cursor.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  hoverTargets.forEach((target) => {
    target.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
    target.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
  });
}

const revealItems = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 60, 240)}ms`;
  revealObserver.observe(item);
});

const projectLinks = document.querySelectorAll('.project-link');
projectLinks.forEach((link) => {
  link.addEventListener('mousemove', (event) => {
    const bounds = link.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    link.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,77,46,.14), rgba(255,77,46,.04) 34%, transparent 62%)`;
  });

  link.addEventListener('mouseleave', () => {
    link.style.background = '';
  });
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
