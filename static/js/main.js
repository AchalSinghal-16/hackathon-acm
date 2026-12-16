(function() {
  const btn = document.querySelector('.menu-btn');
  const links = document.getElementById('links');
  if (links && !links.querySelector('.developer-trigger')) {
    const developer = document.createElement('button');
    developer.type = 'button';
    developer.className = 'developer-trigger';
    developer.setAttribute('aria-haspopup', 'dialog');
    developer.setAttribute('aria-expanded', 'false');
    developer.innerHTML =
      '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/></svg><span>Developer</span>';
    links.appendChild(developer);

    const popover = document.createElement('aside');
    popover.className = 'developer-popover';
    popover.setAttribute('role', 'dialog');
    popover.setAttribute('aria-modal', 'true');
    popover.setAttribute('aria-label', 'Developer profile');
    popover.hidden = true;
    popover.innerHTML =
      '<div class="developer-popover-backdrop"></div>' +
      '<article class="developer-profile-card">' +
      '<div class="developer-card-header"><span class="developer-card-eyebrow"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/></svg> Official Portal Developer</span><button type="button" class="developer-popover-close" aria-label="Close developer profile">&times;</button></div>' +
      '<div class="developer-profile-body">' +
      '<div class="developer-profile-photo-wrap"><img class="developer-profile-photo" src="/images/aditya-ahamana.png" alt="Aditya Ahamana"></div>' +
      '<div class="developer-profile-content">' +
      '<div class="developer-name-row"><h2 id="developer-card-title">Aditya Ahamana</h2><span class="developer-dev-badge">DEV</span></div>' +
      '<p class="developer-popover-role">Full Stack Web Developer</p>' +
      '<p class="developer-profile-subtitle">Lead Architect • ACM CodeNite 2027 Website</p>' +
      '<div class="developer-project-description">Architected and engineered the official ACM CodeNite 2027 web experience — including the public portal, event information, hackathon tracks, schedule and prizes.</div>' +
      '<div class="developer-popover-links">' +
      '<a class="developer-linkedin" href="https://www.linkedin.com/in/adityaahamana" target="_blank" rel="noopener noreferrer"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="4" height="12"/><circle cx="5" cy="5" r="2"/><path d="M11 21V9h4v2c1-2 6-3 6 3v7h-4v-6c0-2-3-2-3 0v6z"/></svg> LinkedIn Profile <span aria-hidden="true">↗</span></a>' +
      '<a class="developer-github" href="https://github.com/adityaahamana18" target="_blank" rel="noopener noreferrer"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.29 2.74-1.02 2.74-1.02.56 1.37.21 2.39.11 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg> GitHub Profile <span aria-hidden="true">↗</span></a>' +
      '</div>' +
      '<a class="developer-email" href="mailto:adityaahamana18@gmail.com"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg> adityaahamana18@gmail.com</a>' +
      '</div></div>' +
      '<div class="developer-tech-stack"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>Responsive Web Design</span><span>Static Hosting</span></div>' +
      '<div class="developer-card-footer"><span>Built with <b>♥</b> for ACM CodeNite</span><span>ACM • 2027</span></div>' +
      '</article></div>';
    document.body.appendChild(popover);

    const close = popover.querySelector('.developer-popover-close');
    const backdrop = popover.querySelector('.developer-popover-backdrop');
    const setOpen = (open) => {
      popover.hidden = !open;
      developer.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('developer-modal-open', open);
      if (open) close.focus();
    };
    developer.addEventListener('click', (event) => {
      event.stopPropagation();
      setOpen(popover.hidden);
    });
    close.addEventListener('click', () => setOpen(false));
    backdrop.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  if (btn && links) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen);
      btn.classList.toggle('active', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (links.classList.contains('open') && !links.contains(e.target) && !btn.contains(e.target)) {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('active');
      }
    });

    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('active');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('active');
      }
    });
  }

  // Flash toasts auto-fade
  setTimeout(() => {
    document.querySelectorAll('.toast').forEach(t => {
      t.style.opacity = '0';
      setTimeout(() => t.remove(), 400);
    });
  }, 5000);
})();
