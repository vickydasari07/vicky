/**
 * DASARI VIVEK — MAIN CONTROLLER & MICRO-INTERACTIONS
 * Cybersecurity Developer Portfolio Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initCyberTextScramble();
  initScrollReveal();
  initNavScrollSpy();
  initMobileMenu();
});

/* ==========================================================================
   1. CUSTOM CYBER CURSOR & AMBIENT SPOTLIGHT
   ========================================================================== */
function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const glow = document.getElementById('cursorGlow');
  if (!dot || !glow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  // Smooth lerp for outer ambient glow
  function renderGlow() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;
    requestAnimationFrame(renderGlow);
  }
  requestAnimationFrame(renderGlow);

  // Hover expansion on interactive elements
  const hoverables = document.querySelectorAll('a, button, input, textarea, .tech-pill, .strength-card, .project-card');
  hoverables.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform = 'translate(-50%, -50%) scale(1.6)';
      dot.style.boxShadow = '0 0 16px #0FF6EC';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
      dot.style.boxShadow = '0 0 10px #0FF6EC';
    });
  });
}

/* ==========================================================================
   2. CYBER TEXT SCRAMBLE / DECRYPT ANIMATION
   ========================================================================== */
function initCyberTextScramble() {
  const letters = '01#%&*+=-_~<>[]{}ABCDEF0123456789';
  const heroName = document.querySelector('.hero-name');
  if (!heroName) return;

  function runScramble(element) {
    let iterations = 0;
    const targetText = element.dataset.value || element.innerText;
    clearInterval(element.scrambleInterval);

    element.scrambleInterval = setInterval(() => {
      element.innerText = targetText
        .split('')
        .map((letter, index) => {
          if (index < iterations) {
            return targetText[index];
          }
          return letters[Math.floor(Math.random() * letters.length)];
        })
        .join('');

      if (iterations >= targetText.length) {
        clearInterval(element.scrambleInterval);
      }
      iterations += 1 / 3;
    }, 30);
  }

  // Trigger initial decrypt on load
  setTimeout(() => runScramble(heroName), 300);

  // Re-scramble on hover for subtle cyber terminal effect
  heroName.addEventListener('mouseenter', () => {
    runScramble(heroName);
  });
}

/* ==========================================================================
   3. SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-fade, .reveal-left, .reveal-right');
  
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   4. NAVIGATION SCROLL SPY & HEADER SHADOW
   ========================================================================== */
function initNavScrollSpy() {
  const header = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Header blur state
    if (scrollY > 50) {
      header.style.boxShadow = '0 10px 30px rgba(2, 9, 17, 0.95)';
    } else {
      header.style.boxShadow = 'none';
    }

    // Scroll Spy active state
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   5. MOBILE NAVIGATION MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    toggleBtn.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      toggleBtn.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target) && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      toggleBtn.classList.remove('active');
    }
  });
}

/* ==========================================================================
   6. COPY TO CLIPBOARD HELPER
   ========================================================================== */
window.copyToClipboard = function (text, btnElement) {
  if (!navigator.clipboard) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    triggerCopiedFeedback(btnElement);
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    triggerCopiedFeedback(btnElement);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
};

function triggerCopiedFeedback(btnElement) {
  const originalHtml = btnElement.innerHTML;
  btnElement.innerHTML = '<span class="copy-text" style="color: #00FF9D;">COPIED!</span>';
  btnElement.style.borderColor = '#00FF9D';
  setTimeout(() => {
    btnElement.innerHTML = originalHtml;
    btnElement.style.borderColor = '';
  }, 2000);
}

/* ==========================================================================
   7. PROJECT CONCEPT SPECIFICATION MODALS
   ========================================================================== */
const projectBriefs = {
  forensics: {
    title: 'PROJECT 01: Digital Forensics & Evidence Analysis Tool',
    body: `
      <h4>Architectural Overview</h4>
      <p>A specialized cybersecurity project concept engineered around methodical digital forensics protocols, preserving evidence integrity, and accelerating incident triage workflows.</p>

      <h4>Core Conceptual Objectives</h4>
      <ul>
        <li><strong>Chain of Custody Preservation:</strong> Automated hashing (SHA-256 / MD5) to verify raw forensic disk image integrity before processing.</li>
        <li><strong>Artifact Extraction &amp; Timeline Parsing:</strong> Systematic extraction of system logs, registry entries, file system metadata, and volatile memory artifacts.</li>
        <li><strong>Structured Evidence Review:</strong> Organizing disparate digital artifacts into an indexed timeline for rapid investigation and anomaly identification.</li>
      </ul>

      <h4>Verification &amp; Alignment</h4>
      <p>This initiative represents an academic architecture design focused on mastering forensic standards (ISO/IEC 27037) and legal defensibility in cyber investigations.</p>
    `
  },
  webapp: {
    title: 'PROJECT 02: Web Application Security Assessment Tool',
    body: `
      <h4>Architectural Overview</h4>
      <p>A project concept designed to systematically audit modern web applications, examine common vulnerability surfaces, and generate structured vulnerability reports.</p>

      <h4>Core Conceptual Objectives</h4>
      <ul>
        <li><strong>Header &amp; Configuration Inspection:</strong> Automated inspection of critical security headers (Content-Security-Policy, HSTS, CORS origins, X-Frame-Options).</li>
        <li><strong>Vulnerability Surface Mapping:</strong> Discovering exposed endpoints, outdated parameter patterns, and authorization check boundaries.</li>
        <li><strong>Actionable Risk Categorization:</strong> Structuring discovered flaws by severity levels (Critical, High, Medium, Low) paired with specific remediation steps for software engineers.</li>
      </ul>

      <h4>Verification &amp; Alignment</h4>
      <p>Conceptualized from practical hands-on study of OWASP Top 10 vulnerabilities, web protocols, and defensive software engineering.</p>
    `
  }
};

window.openConceptModal = function (type) {
  const modal = document.getElementById('conceptModal');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');

  if (!modal || !projectBriefs[type]) return;

  titleEl.innerText = projectBriefs[type].title;
  bodyEl.innerHTML = projectBriefs[type].body;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

window.closeConceptModal = function () {
  const modal = document.getElementById('conceptModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

// Close modal on Escape key or backdrop click
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeConceptModal();
});

document.addEventListener('click', (e) => {
  const modal = document.getElementById('conceptModal');
  if (modal && e.target === modal) {
    closeConceptModal();
  }
});

/* ==========================================================================
   8. CONTACT FORM HANDLER
   ========================================================================== */
window.handleContactSubmit = function (e) {
  e.preventDefault();

  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const subject = document.getElementById('senderSubject').value.trim();
  const message = document.getElementById('senderMessage').value.trim();
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (!name || !email || !subject || !message) {
    feedback.className = 'form-feedback error';
    feedback.innerText = '[!] ERROR: All parameters required for encrypted dispatch.';
    return;
  }

  // Visual simulation of transmission encryption and dispatch
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="btn-text">ENCRYPTING &amp; SENDING...</span>';
  feedback.className = 'form-feedback';
  feedback.innerText = '[~] Securing TLS channel...';

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `
      <span class="btn-text">DISPATCH MESSAGE</span>
      <svg class="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
    `;

    feedback.className = 'form-feedback success';
    feedback.innerText = '[✓] TRANSMISSION PREPARED. Launching native client link...';

    // Open direct mail client with pre-filled content
    const mailtoUrl = `mailto:vickydasari076@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `From: ${name} (${email})\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoUrl;

    // Reset form after short delay
    setTimeout(() => {
      document.getElementById('contactForm').reset();
    }, 1500);
  }, 900);
};
