import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Put every animated element in its final, visible state. */
function showAll() {
  root.classList.remove('motion');
}

function init() {
  gsap.registerPlugin(ScrollTrigger);
  const phone = matchMedia('(max-width: 760px)').matches;
  const dur = (n: number) => (phone ? n * 0.75 : n);
  const ease = 'expo.out'; // close to cubic-bezier(.16,1,.3,1)
  root.classList.add('motion-ready');

  const q = <T extends Element = HTMLElement>(sel: string, scope: ParentNode = document) => Array.from(scope.querySelectorAll<T>(sel));

  /* Hero intro: the black panel is static; its contents arrive in sequence. */
  const tl = gsap.timeline({ defaults: { ease } });
  tl.to('.hero .eyebrow', { opacity: 1, y: 0, duration: dur(0.7) }, 0)
    .to('.hero [data-hero-words] .w > span', { y: 0, duration: dur(0.7), stagger: 0.04 }, 0.05)
    .to('.hero .lede, .hero .actions', { opacity: 1, y: 0, duration: dur(0.7) }, 0.3)
    .to('.hero [data-hero-fade-last]', { opacity: 1, y: 0, duration: dur(0.7) }, 0.5)
    .to('.hero [data-hero-wipe]', { clipPath: 'inset(0 0% 0 0)', duration: dur(0.9), ease: 'power3.inOut' }, 0.1)
    .to('.hero .photo-label', { opacity: 1, y: 0, duration: 0.5 }, 0.7)
    .to('.hero [data-rail-y]', { scaleY: 1, duration: dur(0.6) }, 0.95)
    .to('.hero [data-rail-x]', { scaleX: 1, duration: dur(0.6) }, 1.0)
    .to('.hero [data-pop]', { scale: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.08 }, 1.35)
    .to('.hero [data-hero-rise]', { opacity: 1, y: 0, duration: dur(0.8) }, 0.9);

  /* Section headings: word by word through the mask. */
  q('h2').forEach((h) => {
    const words = q('.w > span', h);
    if (!words.length) return;
    gsap.to(words, {
      y: 0, duration: dur(0.7), ease, stagger: 0.04,
      scrollTrigger: { trigger: h, start: 'top 88%', once: true },
    });
  });

  /* Blocks fade up in small batches so cards stagger as they enter. */
  const fades = q('[data-fade]').filter((el) => !el.closest('[hidden]'));
  ScrollTrigger.batch(fades, {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: dur(0.7), ease, stagger: 0.08, overwrite: true }),
  });

  /* Hairlines draw left to right. */
  q('[data-line]').forEach((el) => {
    gsap.to(el, { scaleX: 1, duration: dur(0.8), ease, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  /* After renders wipe in once, on enter. */
  q('[data-wipe]').forEach((el, i) => {
    gsap.to(el, { clipPath: 'inset(0 0% 0 0)', duration: dur(0.9), ease: 'power3.inOut', delay: (i % 3) * 0.08, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Page was restored mid-scroll or images shifted layout: recompute trigger positions.
  addEventListener('load', () => ScrollTrigger.refresh());
}

if (reduce) {
  showAll();
} else {
  try { init(); } catch { showAll(); }
}
