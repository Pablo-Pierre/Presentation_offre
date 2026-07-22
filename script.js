/* =============================================
   SOLUTIONS FORMATION - JAVASCRIPT
   Interactions, Animations, Particles
   ============================================= */

// =============================================
// 1. PARTICLE BACKGROUND (Canvas)
// =============================================
class ParticleSystem {
  constructor() {
    this.canvas = document.getElementById('particleCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -1000, y: -1000 };
    this.init();
  }

  init() {
    this.resize();
    this.createParticles();
    this.animate();
    this.addEventListeners();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    const count = Math.min(80, Math.floor(window.innerWidth * 0.04));
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        hue: Math.random() > 0.5 ? 190 : 260
      });
    }
  }

  addEventListeners() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    window.addEventListener('touchmove', (e) => {
      if (e.touches[0]) {
        this.mouse.x = e.touches[0].clientX;
        this.mouse.y = e.touches[0].clientY;
      }
    });
    window.addEventListener('touchend', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    const mouseRadius = 120;
    
    this.particles.forEach((p, i) => {
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < mouseRadius) {
        const force = (mouseRadius - dist) / mouseRadius;
        p.vx -= (dx / dist) * force * 0.02;
        p.vy -= (dy / dist) * force * 0.02;
      }
      
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.99;
      p.vy *= 0.99;
      
      if (p.x < -10) p.x = this.canvas.width + 10;
      if (p.x > this.canvas.width + 10) p.x = -10;
      if (p.y < -10) p.y = this.canvas.height + 10;
      if (p.y > this.canvas.height + 10) p.y = -10;
      
      const color = `hsla(${p.hue}, 70%, 60%, ${p.opacity})`;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = color;
      this.ctx.fill();
      
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx2 = p.x - p2.x;
        const dy2 = p.y - p2.y;
        const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        
        if (dist2 < 150) {
          const opacity2 = (1 - dist2 / 150) * 0.15;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `hsla(${p.hue}, 60%, 60%, ${opacity2})`;
          this.ctx.lineWidth = 0.6;
          this.ctx.stroke();
        }
      }
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// =============================================
// 2. SCROLL ANIMATIONS (AOS-like)
// =============================================
class ScrollAnimations {
  constructor() {
    this.elements = document.querySelectorAll('[data-aos]');
    this.init();
  }

  init() {
    this.checkVisibility();
    window.addEventListener('scroll', () => this.checkVisibility());
    window.addEventListener('resize', () => this.checkVisibility());
  }

  checkVisibility() {
    this.elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      if (rect.top < windowHeight * 0.85 && rect.bottom > 0) {
        el.classList.add('aos-animate');
      }
    });
  }
}

// =============================================
// 3. NAVIGATION
// =============================================
class Navigation {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.navToggle = document.getElementById('navToggle');
    this.navLinks = document.querySelector('.nav-links');
    this.lastScroll = 0;
    this.init();
  }

  init() {
    this.handleScroll();
    this.handleToggle();
    this.handleLinks();
  }

  handleScroll() {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      
      if (scrollY > 80) {
        this.navbar.classList.add('scrolled');
      } else {
        this.navbar.classList.remove('scrolled');
      }
      
      if (scrollY > this.lastScroll && scrollY > 200) {
        this.navbar.style.transform = 'translateY(-100%)';
      } else {
        this.navbar.style.transform = 'translateY(0)';
      }
      
      this.lastScroll = scrollY;
    });
  }

  handleToggle() {
    this.navToggle.addEventListener('click', () => {
      this.navLinks.classList.toggle('active');
    });
    
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-inner')) {
        this.navLinks.classList.remove('active');
      }
    });
  }

  handleLinks() {
    document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
      link.addEventListener('click', () => {
        this.navLinks.classList.remove('active');
      });
    });
  }
}

// =============================================
// 4. SOLUTION CARDS 3D TILT
// =============================================
class CardInteractions {
  constructor() {
    this.cards = document.querySelectorAll('.solution-card');
    this.init();
  }

  init() {
    this.cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -8;
        const rotateY = (x - centerX) / centerX * 8;
        
        card.style.transform = `
          perspective(1000px) 
          rotateX(${rotateX}deg) 
          rotateY(${rotateY}deg) 
          translateY(-10px)
        `;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
}

// =============================================
// 5. MODAL
// =============================================
class ContactModal {
  constructor() {
    this.modal = document.getElementById('contactModal');
    this.init();
  }

  open() {
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  init() {
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.close();
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
  }
}

// =============================================
// 6. PARALLAX
// =============================================
class ParallaxEffect {
  constructor() {
    this.bgs = document.querySelectorAll('.section-bg');
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => {
      this.bgs.forEach(bg => {
        const rect = bg.parentElement.getBoundingClientRect();
        const scrollProgress = 1 - (rect.top / window.innerHeight);
        
        if (scrollProgress > -0.5 && scrollProgress < 1.5) {
          const translateY = (scrollProgress - 0.3) * 60;
          bg.style.transform = `translateY(${translateY}px)`;
        }
      });
    });
  }
}

// =============================================
// 7. SMOOTH SCROLL UTILITIES
// =============================================
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    const offset = 80;
    const top = section.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function scrollToSolutions() {
  scrollToSection('solutions');
}

function openContact() {
  if (window.contactModal) window.contactModal.open();
}

function closeContact() {
  if (window.contactModal) window.contactModal.close();
}

function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  btn.innerHTML = '✓ Message envoyé !';
  btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
  
  setTimeout(() => {
    closeContact();
    btn.innerHTML = originalText;
    btn.style.background = '';
    e.target.reset();
  }, 2000);
}

// =============================================
// 8. TIMELINE ANIMATION
// =============================================
class TimelineAnimation {
  constructor() {
    this.items = document.querySelectorAll('.timeline-item');
    if (this.items.length === 0) return;
    this.init();
  }

  init() {
    if (!('IntersectionObserver' in window)) {
      this.items.forEach(item => item.style.opacity = '1');
      return;
    }
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    
    this.items.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.transform = index % 2 === 0 ? 'translateX(-30px)' : 'translateX(30px)';
      item.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`;
      observer.observe(item);
    });
  }
}

// =============================================
// 9. PROGRESS INDICATOR
// =============================================
class ProgressIndicator {
  constructor() {
    this.sections = document.querySelectorAll('.solution-section');
    if (this.sections.length === 0) return;
    this.createIndicator();
    this.init();
  }

  createIndicator() {
    this.indicator = document.createElement('div');
    this.indicator.className = 'section-progress';
    this.indicator.innerHTML = `
      <div class="progress-dots">
        ${Array.from(this.sections).map((_, i) => `
          <div class="progress-dot" data-index="${i}">
            <span class="dot-tooltip">${this.sections[i].querySelector('.solution-title')?.textContent?.trim() || ''}</span>
          </div>
        `).join('')}
      </div>
    `;
    document.body.appendChild(this.indicator);
    
    const style = document.createElement('style');
    style.textContent = `
      .section-progress {
        position: fixed; right: 24px; top: 50%; transform: translateY(-50%);
        z-index: 900; display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      .progress-dot {
        width: 10px; height: 10px; border-radius: 50%;
        background: rgba(255,255,255,0.15); cursor: pointer; transition: all 0.3s; position: relative;
      }
      .progress-dot.active { background: var(--color-cyan); box-shadow: 0 0 12px rgba(0,212,255,0.4); transform: scale(1.3); }
      .progress-dot:hover { background: rgba(255,255,255,0.3); }
      .dot-tooltip {
        position: absolute; right: 20px; top: 50%; transform: translateY(-50%);
        background: rgba(10,14,39,0.9); border: 1px solid rgba(255,255,255,0.1);
        color: white; padding: 4px 12px; border-radius: 6px; font-size: 0.7rem;
        white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity 0.3s;
      }
      .progress-dot:hover .dot-tooltip { opacity: 1; }
      @media (max-width: 768px) { .section-progress { display: none; } }
    `;
    document.head.appendChild(style);
  }

  init() {
    const dots = document.querySelectorAll('.progress-dot');
    
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index);
        if (this.sections[index]) scrollToSection(this.sections[index].id);
      });
    });
    
    window.addEventListener('scroll', () => {
      dots.forEach((dot, i) => {
        const rect = this.sections[i].getBoundingClientRect();
        const isActive = rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.3;
        dot.classList.toggle('active', isActive);
      });
    });
  }
}

// =============================================
// INITIALIZE
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  const particles = new ParticleSystem();
  const scrollAnim = new ScrollAnimations();
  const nav = new Navigation();
  const cards = new CardInteractions();
  window.contactModal = new ContactModal();
  const parallax = new ParallaxEffect();
  const timeline = new TimelineAnimation();
  const progress = new ProgressIndicator();
  
  setTimeout(() => scrollAnim.checkVisibility(), 100);
});