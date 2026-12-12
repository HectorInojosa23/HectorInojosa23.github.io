/* ==========================================================================
   HÉCTOR INOJOSA - PORTAFOLIO FULLSTACK
   Modern Interactive Logic & Animation Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. THEME TOGGLE (DARK / LIGHT MODE)
  // ------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const htmlElement = document.documentElement;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('hector_portfolio_theme') || 
                     (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  function setTheme(theme) {
    if (theme === 'light') {
      htmlElement.setAttribute('data-theme', 'light');
      if (themeIcon) themeIcon.className = 'fas fa-moon';
      localStorage.setItem('hector_portfolio_theme', 'light');
    } else {
      htmlElement.removeAttribute('data-theme');
      if (themeIcon) themeIcon.className = 'fas fa-sun';
      localStorage.setItem('hector_portfolio_theme', 'dark');
    }
  }

  // ------------------------------------------------------------------------
  // 2. HERO CONSTELLATION CANVAS ANIMATION
  // ------------------------------------------------------------------------
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let animationFrameId;

    function resizeCanvas() {
      canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
      initParticles();
    }

    const mouse = {
      x: null,
      y: null,
      radius: 120
    };

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 1;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.baseColor = Math.random() > 0.4 ? 'rgba(249, 115, 22, ' : 'rgba(6, 182, 212, ';
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `${this.baseColor}${this.alpha})`;
        ctx.fill();
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

        // Mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= (dx / distance) * force * 3;
            this.y -= (dy / distance) * force * 3;
          }
        }
      }
    }

    function initParticles() {
      particlesArray = [];
      const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 75);
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }

    function connectParticles() {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a + 1; b < particlesArray.length; b++) {
          let dx = particlesArray[a].x - particlesArray[b].x;
          let dy = particlesArray[a].y - particlesArray[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            let opacityValue = 1 - (distance / 110);
            ctx.strokeStyle = `rgba(249, 115, 22, ${opacityValue * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animateCanvas() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      connectParticles();
      animationFrameId = requestAnimationFrame(animateCanvas);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animateCanvas();
  }

  // ------------------------------------------------------------------------
  // 3. DYNAMIC TYPEWRITER EFFECT
  // ------------------------------------------------------------------------
  const typewriterElement = document.getElementById('typewriter-text');
  if (typewriterElement) {
    const roles = [
      'Desarrollador Web Full Stack',
      'Vibe Coder & AI-Assisted Developer',
      'Especialista en WordPress & WooCommerce',
      'Creador de Experiencias JS & Canvas',
      'Apasionado por UI/UX & Modelado 3D',
      'Creador de Soluciones Digitales'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function typeEffect() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 40;
      } else {
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 80;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 1800; // Pause at end
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400; // Pause before typing next
      }

      setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();
  }

  // ------------------------------------------------------------------------
  // 4. NAVBAR SCROLL & ACTIVE SCROLLSPY
  // ------------------------------------------------------------------------
  const navbar = document.querySelector('.navbar-custom');
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link-custom');

  window.addEventListener('scroll', () => {
    // Navbar glass shadow
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Scrollspy active indicator
    let currentSection = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });

    // Back to top button visibility
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      if (window.scrollY > 350) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  });

  // Smooth scroll for nav links & close mobile menu if opened
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });

          // Close collapse on mobile
          const navCollapse = document.getElementById('navbarNav');
          if (navCollapse && navCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
            if (bsCollapse) bsCollapse.hide();
          }
        }
      }
    });
  });

  // ------------------------------------------------------------------------
  // 5. SKILL FILTERING & PROGRESS ANIMATIONS
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.btn-filter');
  const skillCards = document.querySelectorAll('.skill-card-col');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => { card.style.display = 'none'; }, 250);
        }
      });
    });
  });

  // IntersectionObserver for Skill Bars Fill & Scroll Reveals
  const revealElements = document.querySelectorAll('.reveal-fade');
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.getAttribute('data-width') || '100%';
        bar.style.width = targetWidth;
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.2 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ------------------------------------------------------------------------
  // 6. INTERACTIVE DEVELOPER TERMINAL
  // ------------------------------------------------------------------------
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');
  const quickCmdBtns = document.querySelectorAll('.quick-cmd-btn');

  const commands = {
    help: `Comandos disponibles:
  <span style="color:#f59e0b">skills</span>     - Lista todo mi stack tecnológico y herramientas
  <span style="color:#f59e0b">vibe</span>       - Mi enfoque de Vibe Coding y desarrollo asistido por IA
  <span style="color:#f59e0b">about</span>      - Resumen sobre mi perfil profesional
  <span style="color:#f59e0b">projects</span>   - Proyectos destacados y WordPress
  <span style="color:#f59e0b">contact</span>    - Información de contacto directa (WhatsApp/Email)
  <span style="color:#f59e0b">hire</span>       - ¿Por qué trabajar conmigo?
  <span style="color:#f59e0b">clear</span>      - Limpia la pantalla de la consola`,

    about: `<span style="color:#38bdf8">Héctor Luis Inojosa Gómez</span>
Desarrollador Web Full Stack, Diseñador Creativo & Vibe Coder.
Combino programación artesanal (HTML/CSS/JS/PHP) con Inteligencia Artificial avanzada para crear productos digitales ágiles, modernos y escalables.`,

    vibe: `<span style="color:#f97316; font-weight: bold;">⚡ VIBE CODING & DESARROLLO ASISTIDO POR IA:</span>
Esta web y mis flujos de trabajo combinan la base lógica y artesanal desarrollada desde 2022 con técnicas avanzadas de <b>Vibe Coding</b> e Inteligencia Artificial en 2026.
• Prompt Engineering & AI Pair Programming
• Aceleración de maquetación, refactorización y pruebas
• Lógica personalizada + amplificación cognitiva de la IA`,

    ai: `<span style="color:#10b981">🤖 Desarrollo Híbrido Humano + IA:</span>
El código de este portafolio representa la perfecta sinergia: la visión, estructura y proyectos reales de Héctor Inojosa + la modernización acelerada mediante Inteligencia Artificial.`,

    skills: `Stack Técnico & Dominios:
  • <span style="color:#f97316">Frontend:</span> HTML5, CSS3/SASS, JavaScript (ES6+), React.js, Bootstrap
  • <span style="color:#10b981">Backend:</span> PHP, WordPress, WooCommerce, REST APIs
  • <span style="color:#a855f7">Vibe Coding & IA:</span> AI Pair Programming, Prompting, Refactorización IA
  • <span style="color:#38bdf8">Bases de Datos & Móvil:</span> MySQL, Kotlin, Android Studio
  • <span style="color:#ec4899">Diseño & 3D:</span> Blender 3D, Adobe Photoshop, Krita, Figma/UI`,

    projects: `Proyectos & Demos Destacados:
  1. <span style="color:#f59e0b">WordPress E-Commerce</span> - Tienda online con WooCommerce
  2. <span style="color:#f59e0b">Space Tourism Portal</span> - Reto Responsive Web Design
  3. <span style="color:#f59e0b">Veterinaria Patitta</span> - Landing page corporativa moderna
  4. <span style="color:#f59e0b">2D Canvas Runner</span> - Minijuego interactivo con JS Canvas
  5. <span style="color:#f59e0b">Constelación de Partículas</span> - Demo interactivo de partículas`,

    contact: `Canales de Contacto:
  • <b>Email:</b> <a href="mailto:inojosahector89@gmail.com" style="color:#38bdf8">inojosahector89@gmail.com</a>
  • <b>WhatsApp:</b> <a href="https://wa.me/584242243906" target="_blank" style="color:#10b981">+58 0424-2243906</a>
  • <b>GitHub:</b> <a href="https://github.com/HectorInojosa23" target="_blank" style="color:#f97316">github.com/HectorInojosa23</a>
  • <b>Instagram:</b> <a href="https://www.instagram.com/webtordevr/" target="_blank" style="color:#ec4899">@webtordevr</a>`,

    hire: `<span style="color:#10b981">✓ Disponible para proyectos freelance, desarrollo web y contratos remotos.</span>
Garantizo compromiso, diseño atractivo, código limpio y entregas a tiempo. ¡Hablemos!`
  };

  function executeTerminalCommand(cmd) {
    const cleanCmd = cmd.trim().toLowerCase();
    if (!cleanCmd) return;

    if (cleanCmd === 'clear') {
      if (terminalOutput) terminalOutput.innerHTML = '';
      return;
    }

    let response = commands[cleanCmd];
    if (!response) {
      response = `<span style="color:#ef4444">Comando no reconocido: '${cleanCmd}'. Escribe <span style="color:#f59e0b">help</span> para ver la lista.</span>`;
    }

    const commandEntry = document.createElement('div');
    commandEntry.style.marginBottom = '12px';
    commandEntry.innerHTML = `
      <div style="color:#94a3b8; margin-bottom: 2px;"><span style="color:#f97316">hector@portfolio:~$</span> ${cleanCmd}</div>
      <div style="padding-left: 12px; border-left: 2px solid rgba(249,115,22,0.4);">${response}</div>
    `;

    terminalOutput?.appendChild(commandEntry);
    terminalOutput?.parentElement?.scrollTo({ top: terminalOutput.parentElement.scrollHeight, behavior: 'smooth' });
  }

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = terminalInput.value;
        terminalInput.value = '';
        executeTerminalCommand(val);
      }
    });
  }

  quickCmdBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (cmd) {
        executeTerminalCommand(cmd);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 7. TOAST NOTIFICATION & CLIPBOARD COPY
  // ------------------------------------------------------------------------
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');

  function showToast(message) {
    if (toast && toastMsg) {
      toastMsg.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }
  }

  const copyBtns = document.querySelectorAll('.btn-copy-action');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`¡Copiado al portapapeles: ${textToCopy}!`);
        }).catch(() => {
          showToast('Texto copiado.');
        });
      }
    });
  });

  // ------------------------------------------------------------------------
  // 8. IMAGE & PROJECT MODAL LIGHTBOX
  // ------------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const modalImage = document.getElementById('modal-img-target');
  const modalTitle = document.getElementById('modal-title-target');
  const modalDesc = document.getElementById('modal-desc-target');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const previewBtns = document.querySelectorAll('.btn-preview-project');
  previewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const imgSrc = btn.getAttribute('data-img');
      const title = btn.getAttribute('data-title');
      const desc = btn.getAttribute('data-desc');

      if (modalImage && imgSrc) modalImage.src = imgSrc;
      if (modalTitle && title) modalTitle.textContent = title;
      if (modalDesc && desc) modalDesc.textContent = desc;

      projectModal?.classList.add('active');
    });
  });

  modalCloseBtn?.addEventListener('click', () => {
    projectModal?.classList.remove('active');
  });

  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      projectModal.classList.remove('active');
    }
  });

  // Close on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal?.classList.contains('active')) {
      projectModal.classList.remove('active');
    }
  });

  // ------------------------------------------------------------------------
  // 9. WHATSAPP CONTACT FORM DISPATCHER
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value || 'Amigo';
      const email = document.getElementById('contact-email')?.value || '';
      const subject = document.getElementById('contact-subject')?.value || 'Consulta de Proyecto';
      const message = document.getElementById('contact-message')?.value || '';

      const fullMessage = `¡Hola Héctor! Mi nombre es ${name} (${email}). Te escribo sobre: ${subject}. Mensaje: ${message}`;
      const encodedMsg = encodeURIComponent(fullMessage);
      const whatsappUrl = `https://wa.me/584242243906?text=${encodedMsg}`;

      window.open(whatsappUrl, '_blank');
      showToast('¡Redirigiendo a WhatsApp para enviar tu mensaje!');
      contactForm.reset();
    });
  }
});