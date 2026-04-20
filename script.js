document.addEventListener('DOMContentLoaded', () => {
  // Custom Cursor Logic
  const cursorDot = document.getElementById('cursor-dot');
  const cursorOutline = document.getElementById('cursor-outline');
  
  if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', (e) => {
      const posX = e.clientX;
      const posY = e.clientY;
      
      // Update dot position instantly
      cursorDot.style.left = `${posX}px`;
      cursorDot.style.top = `${posY}px`;
      
      // Update outline position with slight delay for trailing effect
      cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
      }, { duration: 500, fill: "forwards" });
    });

    // Add hover effect to clickable elements
    const clickables = document.querySelectorAll('a, button, input');
    clickables.forEach(elem => {
      elem.addEventListener('mouseenter', () => {
        document.body.classList.add('hovering');
      });
      elem.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering');
      });
    });
  }

  // Smooth Scrolling & Active Link Update Logic
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.page');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Allow default anchor behavior for smooth scroll via CSS
      const targetId = link.getAttribute('data-target');
      
      navLinks.forEach(n => n.classList.remove('active'));
      const correspondingLinks = document.querySelectorAll(`.nav-link[data-target="${targetId}"]`);
      correspondingLinks.forEach(n => n.classList.add('active'));
    });
  });

  // Update nav link active state on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - 250)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-target') === current && link.parentElement.tagName === 'LI') {
        link.classList.add('active');
      }
    });
  });
});
