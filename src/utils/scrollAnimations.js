/**
 * Motor de Revelação e Animações de Scroll
 * Diretriz 3 & 6: amount 0.2, once: true, easing cubic-bezier(0.22, 1, 0.36, 1)
 */
export function initScrollAnimations() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. IntersectionObserver: cada elemento é revelado uma única vez (não re-anima ao voltar a rolagem)
  const revealTargets = document.querySelectorAll('[data-reveal], [data-reveal-card], .stagger-container');

  if ('IntersectionObserver' in window && !isReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
          entry.target.addEventListener(
            'transitionend',
            () => {
              entry.target.style.willChange = 'auto';
            },
            { once: true }
          );
        });
      },
      {
        threshold: 0.12, // 12% do elemento visível na tela
        rootMargin: '-20px 0px -20px 0px', // Equilibrado para entrada por cima e por baixo
      }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    // Fallback gracioso
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // 2. Header transparente -> Fundo marinho translúcido + blur(12px) após 80px de scroll (3.2 & 7)
  const header = document.querySelector('.site-header');
  if (header) {
    const handleHeaderScroll = () => {
      if (window.scrollY > 80) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();
  }

  // 3. Links do Header: Linha Dourada com Efeito de Fluxo Contínuo (3.2)
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      link.style.setProperty('--line-origin', 'left');
    });
    link.addEventListener('mouseleave', () => {
      link.style.setProperty('--line-origin', 'right');
    });
  });

  // 4. Controle de Visibilidade do Botão Flutuante / Barra Fixa de WhatsApp
  const floatingWhatsapp = document.querySelector('#floatingWhatsapp');
  const heroBtn = document.querySelector('#heroWhatsappCta');
  // Some no contato e no rodapé: lá o WhatsApp já está na tela e o botão cobriria links
  const contactAreas = [document.querySelector('#contato'), document.querySelector('#rodape')].filter(Boolean);

  if (floatingWhatsapp) {
    const checkFloatingVisibility = () => {
      let heroBtnPassed = false;
      if (heroBtn) {
        const btnRect = heroBtn.getBoundingClientRect();
        heroBtnPassed = btnRect.bottom <= 0;
      } else {
        heroBtnPassed = window.scrollY > 400;
      }

      const nearFinalCta = contactAreas.some((area) => {
        const rect = area.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
      });

      if (heroBtnPassed && !nearFinalCta) {
        floatingWhatsapp.classList.add('is-visible');
      } else {
        floatingWhatsapp.classList.remove('is-visible');
      }
    };

    window.addEventListener('scroll', checkFloatingVisibility, { passive: true });
    window.addEventListener('resize', checkFloatingVisibility, { passive: true });
    checkFloatingVisibility();
  }

  // 5. Acordeão Suave e Exclusivo do FAQ (3.8)
  const faqItems = document.querySelectorAll('.faq-accordion-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-summary-btn, summary');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = item.classList.contains('is-open');

      // Fecha todos os outros itens suavemente
      faqItems.forEach((other) => {
        if (other !== item && other.classList.contains('is-open')) {
          other.classList.remove('is-open');
          const body = other.querySelector('.faq-answer-collapse');
          if (body) body.style.maxHeight = '0px';
        }
      });

      // Alterna o item atual
      const body = item.querySelector('.faq-answer-collapse');
      if (isOpen) {
        item.classList.remove('is-open');
        if (body) body.style.maxHeight = '0px';
      } else {
        item.classList.add('is-open');
        if (body) {
          body.style.maxHeight = `${body.scrollHeight}px`;
        }
      }
    });
  });
}

/**
 * 6. Animação de Luz na Moldura do Sobre (dispara ao entrar na viewport)
 */
export function initAboutLight() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isReducedMotion) return;

  const aboutSection = document.querySelector('#sobre');
  if (!aboutSection) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          aboutSection.classList.add('about-light-active');
          observer.unobserve(aboutSection);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(aboutSection);
  } else {
    aboutSection.classList.add('about-light-active');
  }
}

