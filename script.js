const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
const glow = document.querySelector('.cursor-glow');
const hero = document.querySelector('.hero');
const heroVisual = document.querySelector('.hero-visual');

window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 30), { passive: true });

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const projectCards = [...document.querySelectorAll('.project-card')];
let projectStackFrame = 0;

const updateProjectStack = () => {
  projectStackFrame = 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const stickyTop = window.innerWidth <= 520 ? 78 : window.innerWidth <= 900 ? 88 : 100;

  projectCards.forEach((card, index) => {
    const nextCard = projectCards[index + 1];
    if (!nextCard) {
      card.style.setProperty('--stack-scale', '1');
      return;
    }

    const nextTop = nextCard.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(1, (stickyTop + 260 - nextTop) / 260));
    card.style.setProperty('--stack-scale', String(1 - progress * 0.035));
  });
};

const requestProjectStackUpdate = () => {
  if (projectStackFrame) return;
  projectStackFrame = window.requestAnimationFrame(updateProjectStack);
};

window.addEventListener('scroll', requestProjectStackUpdate, { passive: true });
window.addEventListener('resize', requestProjectStackUpdate, { passive: true });
requestProjectStackUpdate();

const aboutSection = document.querySelector('.about');
const typewriter = document.querySelector('.about-typewriter');
let aboutAnimated = false;

if (aboutSection && typewriter) {
  const aboutObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || aboutAnimated) return;
      aboutAnimated = true;
      aboutSection.classList.add('icons-visible');
      const fullText = typewriter.dataset.typewriter || '';

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        typewriter.textContent = fullText;
        return;
      }

      typewriter.classList.add('typing');
      let characterIndex = 0;
      const typeNextCharacter = () => {
        typewriter.textContent = fullText.slice(0, characterIndex);
        characterIndex += 1;
        if (characterIndex <= fullText.length) {
          window.setTimeout(typeNextCharacter, 18);
        } else {
          typewriter.classList.remove('typing');
        }
      };
      typeNextCharacter();
      aboutObserver.disconnect();
    });
  }, { threshold: 0.38 });

  aboutObserver.observe(aboutSection);
}

window.addEventListener('pointermove', event => {
  if (glow) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
}, { passive: true });

if (hero && heroVisual && window.matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('pointermove', event => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisual.style.setProperty('--hero-move-x', `${x * 24}px`);
    heroVisual.style.setProperty('--hero-move-y', `${y * 14}px`);
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    heroVisual.style.setProperty('--hero-move-x', '0px');
    heroVisual.style.setProperty('--hero-move-y', '0px');
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
