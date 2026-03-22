/* global gsap, ScrollTrigger */

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// Smooth scrolling for internal anchors
function installSmoothScroll() {
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      event.preventDefault();

      const top = targetEl.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// -----------------------------------------------------------------------------
// Navigation / pill state
// -----------------------------------------------------------------------------
function setupNavPill() {
  const pillItems = $$('.pill-item');

  pillItems.forEach((item) => {
    item.addEventListener('click', () => {
      pillItems.forEach((it) => it.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Keep active state in sync with scroll position
  const sectionTriggers = $$('#hero, #work, #about, #services, #value');
  sectionTriggers.forEach((section) => {
    if (!section.id) return;

    ScrollTrigger.create({
      trigger: section,
      start: 'top 35%',
      end: 'bottom 35%',
      onEnter: () => setActiveLink(section.id),
      onEnterBack: () => setActiveLink(section.id),
    });
  });
}

function setActiveLink(id) {
  const target = document.querySelector(`.pill-item[href="#${id}"]`);
  if (!target) return;
  $$('.pill-item').forEach((item) => item.classList.remove('active'));
  target.classList.add('active');
}

// -----------------------------------------------------------------------------
// Section Animations
// -----------------------------------------------------------------------------
function animateHero() {
  const hero = $('.hero');
  if (!hero) return;

  const title = $('.hero-copy--left h1');
  const tagline = $('.hero-copy--right p');
  const indicator = $('.hero-scroll');

  gsap.from('.nav-pill', { opacity: 0, y: -18, duration: 1, ease: 'power3.out' });

  gsap.timeline()
    .from(title, {
      x: -32,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      delay: 0.25,
    })
    .from(
      tagline,
      {
        x: 32,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
      },
      '-=0.75'
    )
    .from(
      indicator,
      {
        y: 16,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      },
      '-=0.6'
    );

  // Keep indicator subtle while scrolling
  ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    end: 'bottom top',
    onEnter: () => indicator?.classList.remove('hidden'),
    onLeave: () => indicator?.classList.add('hidden'),
    onEnterBack: () => indicator?.classList.remove('hidden'),
  });
}

function animateWork() {
  const cards = $$('.work-card');
  if (!cards.length) return;

  gsap.from(cards, {
    scrollTrigger: {
      trigger: '.work',
      start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    stagger: 0.14,
    duration: 0.9,
    ease: 'power3.out',
  });
}

function animateAbout() {
  const block = $('.about-inner');
  if (!block) return;

  gsap.from(block, {
    scrollTrigger: {
      trigger: '.about',
      start: 'top 85%',
    },
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
  });
}

function animateServices() {
  const list = $('.services-list');
  const details = $('.services-details');

  if (!list || !details) return;

  gsap.from(list, {
    scrollTrigger: {
      trigger: '.services',
      start: 'top 80%',
    },
    x: -48,
    opacity: 0,
    duration: 0.95,
    ease: 'power3.out',
  });

  gsap.from(details, {
    scrollTrigger: {
      trigger: '.services',
      start: 'top 80%',
    },
    x: 48,
    opacity: 0,
    duration: 0.95,
    ease: 'power3.out',
  });
}

function animateValue() {
  const top = $('.value-top');
  const circle = $('.value-circle');

  if (top) {
    gsap.from(top, {
      scrollTrigger: {
        trigger: '.value',
        start: 'top 85%',
      },
      y: 32,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
    });
  }

  if (circle) {
    gsap.from(circle, {
      scrollTrigger: {
        trigger: circle,
        start: 'top 90%',
      },
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: 'elastic.out(1, 0.65)',
    });
  }
}

// -----------------------------------------------------------------------------
// Services interactivity (hover to show matching detail)
// -----------------------------------------------------------------------------
function setupServicesInteraction() {
  const items = $$('.service-item');
  const details = $$('.service-detail');

  if (!items.length || !details.length) return;

  const setActive = (key) => {
    items.forEach((item) => item.classList.toggle('active', item.dataset.service === key));
    details.forEach((detail) => {
      detail.hidden = detail.dataset.service !== key;
    });
  };

  items.forEach((item) => {
    const key = item.dataset.service;
    item.addEventListener('mouseenter', () => setActive(key));
    item.addEventListener('focus', () => setActive(key));
  });

  // default state
  setActive(items[0]?.dataset.service);
}

// -----------------------------------------------------------------------------
// Init
// -----------------------------------------------------------------------------
function init() {
  gsap.registerPlugin(ScrollTrigger);
  installSmoothScroll();
  setupNavPill();
  setupServicesInteraction();

  animateHero();
  animateWork();
  animateAbout();
  animateServices();
  animateValue();
}

document.addEventListener('DOMContentLoaded', init);
