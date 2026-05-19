// ============================================
// BALAJI BODY TEMPLE - Premium Gym Website JS
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Navbar Scroll Effect ---
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // --- Mobile Menu ---
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // --- Scroll Reveal ---
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => revealObserver.observe(el));

  // --- Animated Counters ---
  const counters = document.querySelectorAll('[data-count]');
  let counterDone = false;
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counterDone) {
        counterDone = true;
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-count'));
          const isDecimal = counter.getAttribute('data-decimal') === 'true';
          let current = 0;
          const increment = target / 60;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            counter.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
          }, 25);
        });
      }
    });
  }, { threshold: 0.5 });
  if (counters.length > 0) counterObserver.observe(counters[0]);

  // --- Testimonial Slider ---
  const track = document.querySelector('.test-track');
  const prevBtn = document.querySelector('.test-prev');
  const nextBtn = document.querySelector('.test-next');
  let testIndex = 0;
  function getVisibleCards() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }
  function updateSlider() {
    if (!track) return;
    const cards = track.querySelectorAll('.test-card');
    const maxIndex = cards.length - getVisibleCards();
    if (testIndex > maxIndex) testIndex = maxIndex;
    if (testIndex < 0) testIndex = 0;
    const pct = (100 / cards.length) * testIndex;
    track.style.transform = `translateX(-${pct}%)`;
  }
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => { testIndex--; updateSlider(); });
    nextBtn.addEventListener('click', () => { testIndex++; updateSlider(); });
  }
  window.addEventListener('resize', updateSlider);

  // Auto-slide testimonials
  setInterval(() => {
    if (!track) return;
    const cards = track.querySelectorAll('.test-card');
    const maxIndex = cards.length - getVisibleCards();
    testIndex = testIndex >= maxIndex ? 0 : testIndex + 1;
    updateSlider();
  }, 5000);

  // --- BMI Calculator ---
  const bmiForm = document.getElementById('bmiForm');
  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const height = parseFloat(document.getElementById('bmiHeight').value) / 100;
      const weight = parseFloat(document.getElementById('bmiWeight').value);
      if (!height || !weight || height <= 0 || weight <= 0) return;
      const bmi = (weight / (height * height)).toFixed(1);
      let category = '', color = '', msg = '';
      if (bmi < 18.5) { category = 'Underweight'; color = '#3498db'; msg = 'Consider a muscle gain program to build healthy mass.'; }
      else if (bmi < 25) { category = 'Normal'; color = '#25D366'; msg = 'Great shape! Maintain it with regular training.'; }
      else if (bmi < 30) { category = 'Overweight'; color = '#f39c12'; msg = 'Our fat loss programs can help you reach your goals!'; }
      else { category = 'Obese'; color = '#E63946'; msg = 'Start your transformation journey with our expert trainers.'; }
      document.getElementById('bmiValue').textContent = bmi;
      document.getElementById('bmiCategory').textContent = category;
      document.getElementById('bmiCategory').style.background = color;
      document.getElementById('bmiCategory').style.color = '#fff';
      document.getElementById('bmiMsg').textContent = msg;
      document.getElementById('bmiResult').style.display = 'flex';
    });
  }

  // --- FAQ Accordion ---
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  // --- Membership Popup ---
  const popupOverlay = document.querySelector('.popup-overlay');
  const popupClose = document.querySelector('.popup-close');
  document.querySelectorAll('[data-popup]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (popupOverlay) popupOverlay.classList.add('active');
    });
  });
  if (popupClose) {
    popupClose.addEventListener('click', () => popupOverlay.classList.remove('active'));
  }
  if (popupOverlay) {
    popupOverlay.addEventListener('click', (e) => {
      if (e.target === popupOverlay) popupOverlay.classList.remove('active');
    });
  }

  // Show popup after 15 seconds
  setTimeout(() => {
    if (popupOverlay && !popupOverlay.classList.contains('active')) {
      popupOverlay.classList.add('active');
    }
  }, 15000);

  // --- Contact Form ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your inquiry! We will get back to you soon.');
      contactForm.reset();
    });
  }

  // --- Popup Form ---
  const popupForm = document.getElementById('popupForm');
  if (popupForm) {
    popupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Our team will contact you shortly about membership.');
      popupForm.reset();
      if (popupOverlay) popupOverlay.classList.remove('active');
    });
  }

  // --- Hero Particles ---
  const particleContainer = document.querySelector('.hero-particles');
  if (particleContainer) {
    for (let i = 0; i < 20; i++) {
      const span = document.createElement('span');
      span.style.left = Math.random() * 100 + '%';
      span.style.animationDelay = Math.random() * 8 + 's';
      span.style.animationDuration = (5 + Math.random() * 8) + 's';
      span.style.width = span.style.height = (2 + Math.random() * 4) + 'px';
      particleContainer.appendChild(span);
    }
  }

  // --- Gallery Lightbox ---
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const lb = document.createElement('div');
      lb.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:3000;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:20px;animation:popup-in .3s';
      const lbImg = document.createElement('img');
      lbImg.src = img.src;
      lbImg.style.cssText = 'max-width:90%;max-height:90vh;border-radius:12px;object-fit:contain';
      lb.appendChild(lbImg);
      document.body.appendChild(lb);
      lb.addEventListener('click', () => lb.remove());
    });
  });

});
