import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const inView = (trigger: Element) => ({ trigger, start: 'top 85%', once: true });

export function initAnimations() {
  // Headings: masked line reveal. autoSplit re-splits after fonts load / resize.
  gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) => {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, { yPercent: 100, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: inView(el) });
      },
    });
  });

  // Blocks: fade up.
  gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
    gsap.from(el, { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power2.out', scrollTrigger: inView(el) });
  });

  // Firm statement (Figma "text block" 0→4): lines fill one after another while scrolling.
  document.querySelectorAll<HTMLElement>('[data-statement]').forEach((el) => {
    const fills = el.querySelectorAll('[data-fill]');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: true } });
    fills.forEach((fill) => tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none' }));
  });
}
