// Advanced Visual Enhancements

document.addEventListener('DOMContentLoaded', function () {

  // 1. Animated Particles Background
  function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    document.body.appendChild(particlesContainer);

    const particleCount = window.innerWidth < 768 ? 20 : 40;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // Random position
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      
      // Random size
      const size = Math.random() * 4 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      
      // Random animation duration
      particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 5) + 's';
      
      particlesContainer.appendChild(particle);
    }
  }

  // 2. Reading Progress Bar (for blog posts)
  function createReadingProgress() {
    const blogPost = document.querySelector('.blog-post-content');
    if (!blogPost) return;

    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = (window.scrollY / documentHeight) * 100;
      progressBar.style.width = scrolled + '%';
    });
  }

  // 3. Back to Top Button
  function createBackToTop() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
    button.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        button.classList.add('visible');
      } else {
        button.classList.remove('visible');
      }
    });

    button.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 4. Magnetic Button Effect
  function addMagneticEffect() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-outline');
    
    buttons.forEach(button => {
      button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) translateY(-3px)`;
      });
      
      button.addEventListener('mouseleave', () => {
        button.style.transform = '';
      });
    });
  }

  // 5. Card Tilt Effect
  function addCardTiltEffect() {
    const cards = document.querySelectorAll('.project-card, .blog-card, .blog-post-card, .skill-category');
    
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 6. Scroll Progress Indicator
  function createScrollProgress() {
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.appendChild(progress);

    window.addEventListener('scroll', () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = (window.scrollY / documentHeight) * 100;
      progress.style.width = scrolled + '%';
    });
  }

  // 7. Typewriter Effect for Hero
  function typewriterEffect() {
    const heroTitle = document.querySelector('.hero-content h1');
    if (!heroTitle) return;

    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.opacity = '1';
    let i = 0;

    function type() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(type, 50);
      }
    }

    // Start after a short delay
    setTimeout(type, 500);
  }

  // 8. Smooth Page Load Animation
  function pageLoadAnimation() {
    document.body.classList.add('page-loaded');
  }

  // 9. Enhanced Reveal Animations with Stagger
  function enhancedRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    revealElements.forEach((element, index) => {
      element.style.transitionDelay = (index * 0.1) + 's';
    });
  }

  // 10. Interactive Skill Bars (if skill percentages are added)
  function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const percentage = bar.getAttribute('data-percentage');
          bar.style.width = percentage + '%';
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));
  }

  // 11. Cursor Glow Effect
  function createCursorGlow() {
    if (window.innerWidth < 768) return; // Skip on mobile

    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateGlow() {
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;
      
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
      
      requestAnimationFrame(animateGlow);
    }

    animateGlow();

    // Hide cursor glow when not moving
    let timeout;
    document.addEventListener('mousemove', () => {
      cursorGlow.style.opacity = '1';
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        cursorGlow.style.opacity = '0';
      }, 2000);
    });
  }

  // 12. Image Lazy Load with Fade In
  function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }

  // Initialize all enhancements
  createParticles();
  createReadingProgress();
  createBackToTop();
  createScrollProgress();
  
  // Delay some effects for better performance
  setTimeout(() => {
    addMagneticEffect();
    addCardTiltEffect();
    createCursorGlow();
    enhancedRevealAnimations();
    animateSkillBars();
    lazyLoadImages();
    pageLoadAnimation();
  }, 100);

  // Optional: Typewriter effect (can be resource intensive)
  // typewriterEffect();
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  
  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
  }
});
