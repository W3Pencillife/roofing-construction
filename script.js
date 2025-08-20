// script.js

// Navbar scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('mainNavbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile navbar always has background
function checkMobileNavbar() {
  const navbar = document.getElementById('mainNavbar');
  if (window.innerWidth <= 768) {
    navbar.classList.add('scrolled');
  } else {
    if (window.scrollY <= 50) {
      navbar.classList.remove('scrolled');
    }
  }
}

// Check on load and resize
window.addEventListener('load', checkMobileNavbar);
window.addEventListener('resize', checkMobileNavbar);

// About section animation
document.addEventListener('DOMContentLoaded', function () {
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animate title
        const title = entry.target.querySelector('.about-title');
        if (title) title.classList.add('animate-slide-up');

        // Animate description
        const desc = entry.target.querySelector('#about-text');
        if (desc && !desc.dataset.animated) {
          const text = desc.innerText.trim();
          desc.innerHTML = text.split(" ").map(word => `<span>${word}&nbsp;</span>`).join("");
          desc.querySelectorAll("span").forEach((span, i) => {
            setTimeout(() => span.classList.add("visible"), i * 120);
          });
          desc.dataset.animated = "true";
        }
      }
    });
  }, { threshold: 0.3 });

  const aboutSection = document.querySelector('.compact-about');
  if (aboutSection) aboutObserver.observe(aboutSection);
});

// Discover section animation
document.addEventListener('DOMContentLoaded', function () {
  const discoverObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animate title
        const title = entry.target.querySelector('.discover-title');
        if (title) title.classList.add('animate-slide-up');

        // Animate description
        const desc = entry.target.querySelector('#discover-text');
        if (desc && !desc.dataset.animated) {
          const text = desc.innerText.trim();
          desc.innerHTML = text.split(" ").map(word => `<span>${word}&nbsp;</span>`).join("");
          desc.querySelectorAll("span").forEach((span, i) => {
            setTimeout(() => span.classList.add("visible"), i * 120);
          });
          desc.dataset.animated = "true";
        }
      }
    });
  }, { threshold: 0.3 });

  const discoverSection = document.querySelector('.compact-discover');
  if (discoverSection) discoverObserver.observe(discoverSection);
});

// Commercial projects animation
document.addEventListener('DOMContentLoaded', function() {
  const commercialSection = document.getElementById('commercialProjects');
  
  if (commercialSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { 
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    });

    observer.observe(commercialSection);

    // Check if already in view on load
    window.addEventListener('load', function() {
      const rect = commercialSection.getBoundingClientRect();
      const isVisible = (rect.top <= window.innerHeight * 0.8) && 
                       (rect.bottom >= window.innerHeight * 0.2);
      if (isVisible) {
        commercialSection.classList.add('in-view');
      }
    });
  }
});

// Residential projects animation
document.addEventListener('DOMContentLoaded', function() {
  const projectSection = document.getElementById('residentialProjects');
  
  if (projectSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { 
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    });

    observer.observe(projectSection);

    // Check if already in view on load
    window.addEventListener('load', function() {
      const rect = projectSection.getBoundingClientRect();
      const isVisible = (rect.top <= window.innerHeight * 0.8) && 
                       (rect.bottom >= window.innerHeight * 0.2);
      if (isVisible) {
        projectSection.classList.add('in-view');
      }
    });
  }
});

// Partners section animation
document.addEventListener('DOMContentLoaded', function() {
  const section = document.querySelector('.partners-section');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  if (section) observer.observe(section);
});

// Quote form animation
document.addEventListener('DOMContentLoaded', function() {
  const formSection = document.querySelector('.elegant-form');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  if (formSection) observer.observe(formSection);
});