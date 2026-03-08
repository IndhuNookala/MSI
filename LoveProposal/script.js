/* ============================================
   LOVE PROPOSAL WEBSITE — ADVANCED SCRIPTS
   Features: Custom Trailing Cursor, Sparkle Trails,
   Aurora & 3D Tilt Glare, Starry Background,
   Typing Effects, Fireworks & Confetti
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ──────────────────────────────────────────────
  // 1. PRELOADER & INTRO
  // ──────────────────────────────────────────────
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('preloader').classList.add('hidden');
      document.querySelectorAll('.fade-slide-up').forEach((el, index) => {
        setTimeout(() => el.classList.add('visible'), 800 + (index * 200));
      });
    }, 1500);
  });

  // ──────────────────────────────────────────────
  // 2. SPARKLE TRAIL
  // ──────────────────────────────────────────────
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  // Track mouse position
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Sparkle trail generator
    if(Math.random() > 0.8) createSparkle(mouseX, mouseY);
  });

  function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.background = '#fff';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.boxShadow = '0 0 10px #00e5ff, 0 0 20px #00e5ff';
    sparkle.style.zIndex = '999998';
    
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 20 + 10;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    
    sparkle.animate([
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`, opacity: 0 }
    ], { duration: 800, easing: 'ease-out' });
    
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  }

  // ──────────────────────────────────────────────
  // 3. PARALLAX EFFECTS
  // ──────────────────────────────────────────────
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Background Image Parallax
    const bgImage = document.getElementById('bg-image');
    if (bgImage) bgImage.style.transform = `translateY(${scrollY * 0.4}px)`;
    
    // Aurora Parallax
    const aurora = document.querySelector('.aurora');
    if (aurora) aurora.style.transform = `translateY(${scrollY * 0.2}px)`;
  });

  // Mousemove Parallax on Hero section
  const hero = document.getElementById('hero');
  if(hero) {
    hero.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      const layer = hero.querySelector('.parallax-layer');
      layer.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener('mouseleave', () => {
      const layer = hero.querySelector('.parallax-layer');
      layer.style.transform = `translate(0px, 0px)`;
      layer.style.transition = 'transform 0.5s ease-out';
      setTimeout(() => layer.style.transition = 'none', 500);
    });
  }

  // ──────────────────────────────────────────────
  // 4. FLOATING ROMANTIC HEARTS
  // ──────────────────────────────────────────────
  const heartsContainer = document.getElementById('floating-hearts');
  const heartEmojis = ['❤️', '💕', '💖', '💗', '💘', '🦋', '✨'];

  function spawnHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
    const duration = Math.random() * 10 + 10;
    heart.style.animationDuration = duration + 's';
    
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }
  setInterval(spawnHeart, 600);

  // ──────────────────────────────────────────────
  // 5. 3D PHOTO TILT WITH GLARE
  // ──────────────────────────────────────────────
  const photoCard = document.getElementById('photo-card');
  const glare = document.querySelector('.photo-glare');

  if(photoCard) {
    photoCard.addEventListener('mousemove', (e) => {
      const rect = photoCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const px = x / rect.width;
      const py = y / rect.height;
      
      const rotateX = (0.5 - py) * 20; // Max rotation 20deg
      const rotateY = (px - 0.5) * 20;
      
      photoCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
      
      // Update Glare
      if(glare) {
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${px*100}% ${py*100}%, rgba(255,255,255,0.4), transparent 50%)`;
      }
    });

    photoCard.addEventListener('mouseleave', () => {
      photoCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      if(glare) glare.style.opacity = '0';
      photoCard.style.transition = 'transform 0.5s ease';
      setTimeout(() => photoCard.style.transition = 'transform 0.1s', 500);
    });
  }

  // ──────────────────────────────────────────────
  // 6. SCROLL REVEAL ANIMATIONS
  // ──────────────────────────────────────────────
  const scrollElements = document.querySelectorAll('.reveal, .reveal-card, .reveal-zoom');
  let typingStarted = false;

  function checkScroll() {
    const triggerHeight = window.innerHeight * 0.85;
    
    scrollElements.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if(top < triggerHeight) {
        el.classList.add('visible');
      }
    });

    // Trigger typing effect
    const proposalSec = document.getElementById('proposal-section');
    if(proposalSec) {
      const pTop = proposalSec.getBoundingClientRect().top;
      if(pTop < triggerHeight && !typingStarted) {
        typingStarted = true;
        setTimeout(startTyping, 500);
      }
    }
  }
  window.addEventListener('scroll', checkScroll);
  checkScroll();

  // ──────────────────────────────────────────────
  // 7. TYPING EFFECT
  // ──────────────────────────────────────────────
  const lines = [
    "My life was like an empty canvas...",
    "Until you painted it with your beautiful colors.",
    "You debugged my sadness. You compiled my joy.",
    "And now, my heart completely belongs to you."
  ];

  let lineIdx = 0;
  let charIdx = 0;
  const typedText = document.getElementById('typed-text');
  const cursorTyping = document.getElementById('typing-cursor');

  function startTyping() {
    if (lineIdx >= lines.length) {
      cursorTyping.style.display = 'none';
      revealProposal();
      return;
    }

    if (charIdx < lines[lineIdx].length) {
      typedText.innerHTML += lines[lineIdx].charAt(charIdx);
      charIdx++;
      setTimeout(startTyping, Math.random() * 50 + 30);
    } else {
      typedText.innerHTML += '<br><br>';
      lineIdx++;
      charIdx = 0;
      setTimeout(startTyping, 600);
    }
  }

  function revealProposal() {
    document.getElementById('proposal-question').classList.add('visible');
    setTimeout(() => {
      document.getElementById('proposal-buttons').classList.add('visible');
    }, 1500);
  }

  // ──────────────────────────────────────────────
  // 8. STARRY BACKGROUND CANVAS
  // ──────────────────────────────────────────────
  const starCanvas = document.getElementById('stars-canvas');
  if (starCanvas) {
    const sCtx = starCanvas.getContext('2d');
    let stars = [];

    function resizeStars() {
      starCanvas.width = window.innerWidth;
      starCanvas.height = window.innerHeight;
    }
    resizeStars();
    window.addEventListener('resize', resizeStars);

    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.5,
        alpha: Math.random(),
        speedAlpha: (Math.random() * 0.02) + 0.005
      });
    }

    function animateStars() {
      sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
      stars.forEach(s => {
        s.alpha += s.speedAlpha;
        if(s.alpha > 1 || s.alpha < 0) s.speedAlpha = -s.speedAlpha;
        sCtx.beginPath();
        sCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        sCtx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        sCtx.fill();
      });
      requestAnimationFrame(animateStars);
    }
    animateStars();
  }

  // ──────────────────────────────────────────────
  // 9. MUSIC LOGIC
  // ──────────────────────────────────────────────
  const musicToggle = document.getElementById('music-toggle');
  let isPlaying = false;
  // Audio logic (visual only if no file exists)
  musicToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if(isPlaying) {
      musicToggle.classList.add('playing');
      createRipple(musicToggle);
    } else {
      musicToggle.classList.remove('playing');
    }
  });

  function createRipple(element) {
    const circle = document.createElement('div');
    circle.style.position = 'absolute';
    circle.style.width = '100px';
    circle.style.height = '100px';
    circle.style.borderRadius = '50%';
    circle.style.background = 'rgba(0, 229, 255, 0.4)';
    circle.style.top = '50%';
    circle.style.left = '50%';
    circle.style.transform = 'translate(-50%, -50%) scale(0)';
    circle.style.zIndex = '-1';
    
    circle.animate([
      { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
      { transform: 'translate(-50%, -50%) scale(2)', opacity: 0 }
    ], { duration: 600, easing: 'ease-out' });
    
    element.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  }

});

// Global smooth scroll
window.smoothScrollTo = (id) => {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
};

// ──────────────────────────────────────────────
// 10. DODGE BUTTON LOGIC
// ──────────────────────────────────────────────
window.dodgeButton = (btn) => {
  const rect = btn.getBoundingClientRect();
  const maxX = window.innerWidth - rect.width - 50;
  const maxY = window.innerHeight - rect.height - 50;
  
  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;
  
  btn.style.position = 'fixed';
  btn.style.left = newX + 'px';
  btn.style.top = newY + 'px';
  btn.style.zIndex = '999999';
  btn.style.transform = `scale(0.8) rotate(${Math.random() * 40 - 20}deg)`;
  btn.style.boxShadow = '0 0 30px rgba(255,0,0,0.5)';
};

// ──────────────────────────────────────────────
// 11. CELEBRATION (YES BUTTON)
// ──────────────────────────────────────────────
window.sayYes = () => {
  const overlay = document.getElementById('celebration-overlay');
  overlay.classList.add('active');
  startAdvancedFireworks();
};

/* Advanced Fireworks & Confetti Implementations */
function startAdvancedFireworks() {
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let particles = [];
  
  const colors = ['#ff0055', '#00e5ff', '#ffeb3b', '#cc00ff', '#ffffff'];

  function createExplosion(x, y) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    for(let i=0; i<80; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 2;
      particles.push({
        x: x, y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: Math.random() * 3 + 1,
        color: color,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.015
      });
    }
  }

  function loop() {
    // Trail effect
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'lighter';
    
    for(let i=particles.length-1; i>=0; i--) {
      let p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15; // gravity
      p.alpha -= p.decay;
      
      if(p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();

  // Burst loop
  let burstCount = 0;
  const burstInterval = setInterval(() => {
    createExplosion(Math.random() * canvas.width, Math.random() * canvas.height * 0.5 + 100);
    burstCount++;
    if(burstCount > 30) clearInterval(burstInterval);
  }, 300);
}
