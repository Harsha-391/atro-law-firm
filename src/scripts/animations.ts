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
        // The masks clip at the line box; add room below so descenders (g, y, p) are not cut.
        self.lines.forEach((line) => {
          const mask = line.parentElement;
          if (mask) Object.assign(mask.style, { paddingBottom: '0.15em', marginBottom: '-0.15em' });
        });
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, { yPercent: 100, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: inView(el) });
      },
    });
  });

  // Blocks that must not shift (e.g. the staggered practice tiles): fade in place.
  gsap.utils.toArray<HTMLElement>('[data-reveal="fade-in"]').forEach((el) => {
    gsap.from(el, { autoAlpha: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: inView(el) });
  });

  // Blocks: fade up.
  gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
    gsap.from(el, { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power2.out', scrollTrigger: inView(el) });
  });

  // Hairlines: rules draw in once; spines grow with scroll through their section.
  gsap.utils.toArray<HTMLElement>('[data-line]:not([data-trail] [data-line])').forEach((el) => {
    if (el.dataset.line === 'y') {
      gsap.to(el, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top 80%', end: 'bottom bottom', scrub: true },
      });
    } else {
      gsap.to(el, { scaleX: 1, duration: 1.2, ease: 'power2.out', scrollTrigger: inView(el) });
    }
  });

  // Trail: one scroll-scrubbed path - across the top, down the middle, back along the bottom.

  gsap.utils.toArray<HTMLElement>('[data-trail]').forEach((trail) => {

    const [top, mid, bottom] = ['top', 'mid', 'bottom'].map((k) => trail.querySelector('[data-trail-part=' + k + ']'));

    gsap

      .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: trail, start: 'top 70%', end: 'bottom 80%', scrub: true } })

      .to(top, { scaleX: 1, duration: 1 })

      .to(mid, { scaleY: 1, duration: 2 })

      .to(bottom, { scaleX: 1, duration: 1 });

  });


  // Stat counters: count up from 0 when first scrolled into view.
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? '';
    const counter = { value: 0 };
    el.textContent = `0${suffix}`;
    gsap.to(counter, {
      value: target,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: inView(el),
      onUpdate: () => (el.textContent = `${Math.round(counter.value).toLocaleString('en-IN')}${suffix}`),
    });
  });

  // Scrollytelling steps: a step lights up when it nears the middle of the screen and stays lit; scrolling back dims it again.
  gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 70%',
      onEnter: () => step.setAttribute('data-active', ''),
      onLeaveBack: () => step.removeAttribute('data-active'),
    });
  });

  // Firm statement (Figma "text block" 0→4): lines fill one after another while scrolling.
  document.querySelectorAll<HTMLElement>('[data-statement]').forEach((el) => {
    const fills = el.querySelectorAll('[data-fill]');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: true } });
    fills.forEach((fill) => tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none' }));
  });
  // Same statement as real text on phones: words darken one after another.
  document.querySelectorAll<HTMLElement>('[data-statement-words]').forEach((el) => {
    gsap.fromTo(
      el.querySelectorAll('[data-word]'),
      { opacity: 0.2 },
      { opacity: 1, ease: 'none', stagger: 1, scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 50%', scrub: true } },
    );
  });
}
