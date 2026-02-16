/* GSAP Animation Utilities - Converted from Anime.js */

// Configuration
const gsapConfig = {
  easing: 'power2.inOut',
  duration: 0.8,
  delay: 0
};

// Entrance Animations
const brutalEnter = (element, delay = 0) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: -30, y: 30 },
    { opacity: 1, x: 0, y: 0, duration: gsapConfig.duration, delay: delay, ease: gsapConfig.easing }
  );
};

const slideFromLeft = (element, delay = 0) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: -100 },
    { opacity: 1, x: 0, duration: 0.6, delay: delay, ease: 'elastic.out(1, 0.6)' }
  );
};

const slideFromRight = (element, delay = 0) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: 100 },
    { opacity: 1, x: 0, duration: 0.6, delay: delay, ease: 'elastic.out(1, 0.6)' }
  );
};

const scaleIn = (element, delay = 0) => {
  return gsap.fromTo(
    element,
    { opacity: 0, scale: 0.5 },
    { opacity: 1, scale: 1, duration: gsapConfig.duration, delay: delay, ease: gsapConfig.easing }
  );
};

// Button Animations
const buttonPress = (element) => {
  gsap.to(element, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1, ease: 'power2.inOut' });
};

// Card Hover Animations
const cardHover = (element) => {
  gsap.to(element, { y: -8, duration: 0.4, ease: 'elastic.out(1, 0.6)' });
};

// Pulse Animation
const brutalPulse = (element, times = 3) => {
  gsap.to(element, { scale: 1.1, duration: 0.4, yoyo: true, repeat: times - 1, ease: 'power2.inOut' });
};

// Spin Animation
const spin = (element, duration = 1) => {
  return gsap.to(element, { rotation: 360, duration: duration, repeat: -1, ease: 'none' });
};

// Glitch Animation
const glitch = (element) => {
  const timeline = gsap.timeline();
  timeline.to(element, { x: -5, duration: 0.05 });
  timeline.to(element, { x: 5, duration: 0.05 }, '+=0.05');
  timeline.to(element, { x: -5, duration: 0.05 }, '+=0.05');
  timeline.to(element, { x: 0, duration: 0.05 }, '+=0.05');
};

// Text Animation (stagger)
const textReveal = (selector, delay = 100) => {
  const chars = document.querySelectorAll(selector);
  gsap.fromTo(
    chars,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, stagger: delay / 1000, ease: 'elastic.out(1, 0.6)' }
  );
};

// Counter Animation
const countUp = (element, endValue, duration = 2) => {
  const obj = { value: 0 };
  gsap.to(obj, {
    value: endValue,
    duration: duration,
    ease: 'power2.out',
    onUpdate: function() {
      element.textContent = Math.round(obj.value) + '%';
    }
  });
};

// Wave Animation
const wave = (selector) => {
  const elements = document.querySelectorAll(selector);
  gsap.to(elements, {
    y: -20,
    duration: 0.8,
    stagger: 0.1,
    yoyo: true,
    repeat: -1,
    ease: 'power2.inOut'
  });
};

// Rotate Animation
const rotate = (element, duration = 3) => {
  return gsap.to(element, { rotation: 360, duration: duration, repeat: -1, ease: 'none' });
};

// Bounce Animation
const bounce = (element) => {
  gsap.fromTo(
    element,
    { y: -15 },
    { y: 0, duration: 0.4, ease: 'elastic.out(1, 0.6)' }
  );
};

// Monitor resize and apply animations to new elements
const observeNewElements = () => {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.classList && node.classList.contains('card')) {
          brutalEnter(node);
        }
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
};

// Enhanced page transitions
const pageTransition = () => {
  gsap.fromTo('body', { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.inOut' });
};

// Stagger cards on load
const staggerCards = (selector = '.card', baseDelay = 100) => {
  const cards = document.querySelectorAll(selector);
  gsap.fromTo(
    cards,
    { opacity: 0, y: 30, x: -20 },
    { opacity: 1, y: 0, x: 0, duration: 0.6, stagger: baseDelay / 1000, ease: 'elastic.out(1, 0.5)' }
  );
};

// Export all animations
window.brutalAnimations = {
  brutalEnter,
  slideFromLeft,
  slideFromRight,
  scaleIn,
  buttonPress,
  cardHover,
  brutalPulse,
  spin,
  glitch,
  textReveal,
  countUp,
  wave,
  rotate,
  bounce,
  pageTransition,
  staggerCards,
  observeNewElements
};
