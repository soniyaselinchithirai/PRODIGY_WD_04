document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. PRELOADER
     ========================================================================== */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 600); // matches style.css transition-slow
    });
    // Fail-safe in case load event already fired
    if (document.readyState === 'complete') {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 600);
    }
  }

  /* ==========================================================================
     2. MOBILE NAVBAR & SCROLL BEHAVIOR
     ========================================================================== */
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('scroll-top');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const menuLinks = document.querySelectorAll('.nav-link');

  // Sticky header & Scroll to top visibility
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  // Scroll to top execution
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Mobile Menu Toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when link is clicked
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  /* ==========================================================================
     3. THEME TOGGLE (LIGHT / DARK MODE)
     ========================================================================== */
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Retrieve saved preference or default to dark
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  } else {
    htmlElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }

  // Handle theme switch
  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  /* ==========================================================================
     4. TYPING EFFECT
     ========================================================================== */
  const typedSpan = document.getElementById('typed');
  const roles = ["Web Developer", "UI/UX Designer", "Graphic Designer", "AIML Enthusiast"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Erasing characters
      typedSpan.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // faster erasing
    } else {
      // Typing characters
      typedSpan.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // normal typing speed
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Finished typing full role, pause before erasing
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Finished erasing, switch to next role
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // short pause before typing next
    }

    setTimeout(typeEffect, typingSpeed);
  }

  if (typedSpan) {
    setTimeout(typeEffect, 1000);
  }

  /* ==========================================================================
     5. REVEAL ANIMATIONS ON SCROLL (INTERSECTION OBSERVER)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .scale-up');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // trigger animation only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================================================
     6. ACTIVE SECTION NAV HIGHLIGHTING
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  
  const activeLinkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        menuLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-20% 0px -60% 0px'
  });

  sections.forEach(section => activeLinkObserver.observe(section));

  /* ==========================================================================
     7. SKILLS PROGRESS ANIMATION
     ========================================================================== */
  const skillsSection = document.getElementById('skills');
  const radialGauges = document.querySelectorAll('.radial-progress');
  const barFills = document.querySelectorAll('.progress-fill');
  let skillsAnimated = false;

  function animateSkills() {
    // 1. Animate radial progress circles
    radialGauges.forEach(gauge => {
      const targetPercent = parseInt(gauge.getAttribute('data-value'), 10);
      const circleProgress = gauge.querySelector('.progress');
      const valueSpan = gauge.querySelector('.circle-value');
      
      // Arc length for r=45 circle is 2 * Math.PI * 45 = 283
      const maxOffset = 283;
      const offset = maxOffset - (targetPercent / 100) * maxOffset;
      
      // Animate progress circle stroke
      circleProgress.style.strokeDashoffset = offset;
      
      // Count-up value number
      let currentPercent = 0;
      const counterInterval = setInterval(() => {
        if (currentPercent >= targetPercent) {
          clearInterval(counterInterval);
        } else {
          currentPercent++;
          valueSpan.textContent = `${currentPercent}%`;
        }
      }, 15);
    });

    // 2. Animate skill bars
    barFills.forEach(fill => {
      const targetWidth = fill.getAttribute('data-width');
      fill.style.width = targetWidth;
    });
  }

  // Listen for skills entering the viewport
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
          animateSkills();
          skillsAnimated = true;
          skillsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    skillsObserver.observe(skillsSection);
  }

  /* ==========================================================================
     8. PROJECTS FILTERING
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Active state button update
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Add a smooth fade & scale effect
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8) translateY(20px)';
        
        setTimeout(() => {
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'flex';
            // Trigger reflow to restart CSS transitions
            void card.offsetWidth;
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  /* ==========================================================================
     9. STATISTICS COUNT-UP COUNTER
     ========================================================================== */
  const statsSection = document.getElementById('statistics');
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  function animateStats() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds total animation time
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Ease out quadratic
        const easeProgress = progress * (2 - progress);
        const currentValue = Math.floor(easeProgress * target);
        
        stat.textContent = currentValue;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          stat.textContent = target; // Ensure exact final value is set
        }
      }
      requestAnimationFrame(updateCounter);
    });
  }

  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          animateStats();
          statsAnimated = true;
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    statsObserver.observe(statsSection);
  }

  /* ==========================================================================
     10. TESTIMONIALS SLIDER
     ========================================================================== */
  const track = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('testimonials-dots');
  const cards = document.querySelectorAll('.testimonial-card');
  let currentIndex = 0;
  
  if (track && cards.length > 0) {
    // Determine total slides based on layout size
    function getSlidesCount() {
      return window.innerWidth > 768 ? Math.ceil(cards.length / 2) : cards.length;
    }
    
    let totalSlides = getSlidesCount();
    
    // Create navigation dots dynamically
    function setupDots() {
      dotsContainer.innerHTML = '';
      totalSlides = getSlidesCount();
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
          goToSlide(i);
        });
        dotsContainer.appendChild(dot);
      }
    }

    function goToSlide(index) {
      currentIndex = index;
      const slidePercent = window.innerWidth > 768 ? 100 : 100;
      
      // Move track
      track.style.transform = `translateX(-${currentIndex * slidePercent}%)`;
      
      // Update dot active state
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, idx) => {
        if (idx === currentIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    // Initialize dots setup
    setupDots();
    
    // Redraw dots on resize if layout breakpoints trigger
    window.addEventListener('resize', () => {
      setupDots();
      goToSlide(Math.min(currentIndex, totalSlides - 1));
    });

    // Auto sliding interval
    let autoSlide = setInterval(() => {
      let nextIndex = (currentIndex + 1) % totalSlides;
      goToSlide(nextIndex);
    }, 5000);

    // Pause autoslide on mouse hover
    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => {
        let nextIndex = (currentIndex + 1) % totalSlides;
        goToSlide(nextIndex);
      }, 5000);
    });
  }

  /* ==========================================================================
     11. CONTACT FORM HANDLER & VALIDATION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !subject || !message) {
        alert("Please fill out all the input fields before sending.");
        return;
      }

      // Visual success confirmation animation
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
      submitBtn.style.background = 'linear-gradient(135deg, #10B981, #059669)'; // Green success tone

      setTimeout(() => {
        submitBtn.innerHTML = 'Sent Successfully! <i class="fa-solid fa-check"></i>';
        contactForm.reset();
        
        // Revert back button state after 3 seconds
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
          submitBtn.style.background = '';
        }, 3000);

      }, 1500);
    });
  }

});
