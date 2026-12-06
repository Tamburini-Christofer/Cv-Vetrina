// Typewriter effect
const text = 'Full Stack Developer';
const typewriterEl = document.getElementById('typewriter');

let i = 0;

function typeWriter() {
  if (!typewriterEl) {
    return;
  }

  if (i < text.length) {
    typewriterEl.textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 70);
  }
}

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.textContent = isOpen ? '✕' : '☰';
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = '☰';
    });
  });

  // Close mobile menu with Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = '☰';
    }
  });
}

// Scroll reveal
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
);

revealElements.forEach((el) => revealObserver.observe(el));

// Active nav link on scroll
const sections = document.querySelectorAll('section, header');
const navAnchors = document.querySelectorAll('.nav-links a');

const observerOptions = { rootMargin: '-40% 0px -55% 0px', threshold: 0 };
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach((anchor) => {
        const href = anchor.getAttribute('href') || '';
        const anchorHash = href.includes('#') ? `#${href.split('#')[1]}` : '';
        anchor.classList.toggle('active', anchorHash === `#${id}`);
      });
    }
  });
}, observerOptions);

sections.forEach((section) => sectionObserver.observe(section));

// Keep navbar height fixed on scroll; toggle subtle scrolled class on desktop
const nav = document.querySelector('.nav');
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  if (backToTopBtn) {
    backToTopBtn.classList.toggle('visible', currentScroll > 320);
  }

  if (!nav) {
    return;
  }

  nav.classList.toggle('nav--scrolled', window.innerWidth > 640 && currentScroll > 60);
});

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Start animations after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeWriter, 400);

  const feedbackForm = document.getElementById('feedback-form');
  const feedbackStatus = document.getElementById('feedback-status');
  const feedbackSubmit = document.getElementById('feedback-submit');
  if (!feedbackForm) {
    return;
  }

  feedbackForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('feedback-name')?.value?.trim();
    const email = document.getElementById('feedback-email')?.value?.trim();
    const message = document.getElementById('feedback-message')?.value?.trim();

    if (!name || !email || !message) {
      return;
    }

    if (feedbackSubmit) {
      feedbackSubmit.disabled = true;
    }
    if (feedbackStatus) {
      feedbackStatus.classList.remove('feedback-status--error');
      feedbackStatus.textContent = 'Invio in corso...';
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/christofer.tamburini92@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Nuovo feedback dal CV vetrina da ${name}`,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      feedbackForm.reset();
      if (feedbackStatus) {
        feedbackStatus.textContent = 'Grazie! Il tuo messaggio è stato inviato.';
      }
    } catch {
      if (feedbackStatus) {
        feedbackStatus.classList.add('feedback-status--error');
        feedbackStatus.textContent = 'Invio automatico non disponibile in locale: apro il client email.';
      }
      const subject = encodeURIComponent(`Nuovo feedback dal CV vetrina da ${name}`);
      const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\nCommento:\n${message}`);
      window.location.href = `mailto:christofer.tamburini92@gmail.com?subject=${subject}&body=${body}`;
    } finally {
      if (feedbackSubmit) {
        feedbackSubmit.disabled = false;
      }
    }
  });
});
