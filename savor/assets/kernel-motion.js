/*
 * Kernel scroll motion.
 * Reveals content as it scrolls into view: headings rise word by word, text and
 * cards fade up in a short stagger, large images settle from a slight zoom, big
 * numbers count up, and full-bleed background photos drift (parallax) where the
 * browser supports scroll-driven animations.
 * Skipped entirely in the theme editor and for visitors who prefer reduced motion,
 * so nothing is ever hidden without it.
 */
(() => {
  const root = document.documentElement;
  const config = window.KernelMotion || {};
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.Shopify && window.Shopify.designMode) return;

  const SCOPES = 'main .shopify-section, footer .shopify-section';
  const SKIP = '.marquee, [class*="marquee"], header, dialog, [data-k-static], .kernel-product__thumbs, .kernel-product__arrow, .visually-hidden';
  const WORD_HEADINGS = 'h1, h2, .kernel-tiles__heading, .kernel-reviews__heading, .kernel-compare__heading, .kernel-ingredients__heading, .kernel-faq__heading, .kernel-labels__heading, .kernel-proof__heading';
  const ITEMS = [
    'h1', 'h2', 'h3', 'h4', 'p', 'blockquote', 'form', 'details', 'table', '.button',
    '.kernel-product__gallery', '.kernel-product__chip', '.kernel-product__offer', '.kernel-product__trust', '.kernel-product__details',
    '.kernel-tiles__item', '.kernel-pain__item', '.kernel-facts', '.kernel-reviews__card', '.kernel-reviews__stars',
    '.kernel-compare__media', '.kernel-compare__row', '.kernel-compare__table-wrap > :first-child',
    '.kernel-ingredients__media', '.kernel-ingredients__row', '.kernel-faq__item',
    '.kernel-labels__card', '.kernel-labels__footnote', '.kernel-proof__promise', '.kernel-proof__tester', '.kernel-proof__guarantee',
    '.kernel-footer__top', '.kernel-footer__middle', '.kernel-footer__bottom', '.kernel-footer__big-logo',
  ].join(',');
  const STEP = 70;
  const MAX_STEPS = 7;

  root.classList.add('k-motion');

  const isBackground = (img) => {
    const cs = getComputedStyle(img);
    const box = img.getBoundingClientRect();
    if (!((cs.position === 'absolute' || cs.objectFit === 'cover') && box.width >= window.innerWidth * 0.9 && box.height >= 320)) return false;
    // Only drift photos whose frame clips them, so the zoomed image never widens the page.
    for (let a = img.parentElement, i = 0; a && i < 3; a = a.parentElement, i++) {
      const o = getComputedStyle(a).overflow;
      if (o.includes('hidden') || o.includes('clip')) return true;
    }
    return false;
  };

  const splitWords = (el) => {
    if (el.dataset.kSplit) return;
    el.dataset.kSplit = '1';
    // Keep punctuation that follows a highlighted word on the same line, so
    // a heading never ends with a full stop on a line of its own.
    el.querySelectorAll('em, strong').forEach((em) => {
      const next = em.nextSibling;
      if (!next || next.nodeType !== 3) return;
      const lead = next.textContent.match(/^\S+/);
      if (!lead) return;
      const glue = document.createElement('span');
      glue.className = 'k-nb';
      em.parentNode.insertBefore(glue, em);
      glue.appendChild(em);
      glue.appendChild(document.createTextNode(lead[0]));
      next.textContent = next.textContent.slice(lead[0].length);
    });
    let i = 0;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const parts = node.textContent.split(/(\s+)/);
      if (!parts.some((p) => p.trim())) return;
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (!part.trim()) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        const outer = document.createElement('span');
        outer.className = 'k-w';
        const inner = document.createElement('span');
        inner.textContent = part;
        inner.style.setProperty('--k-i', String(i++));
        outer.appendChild(inner);
        frag.appendChild(outer);
      });
      node.parentNode.replaceChild(frag, node);
    });
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.classList.add('k-words');
  };

  const countUp = (el) => {
    const target = parseInt(el.textContent.trim(), 10);
    if (!target) return;
    const start = performance.now();
    const duration = 1200;
    el.textContent = '0';
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Items inside a sideways-scrolling row (review track, mobile tile rail) may never
  // intersect the viewport horizontally, so they are revealed together with their row.
  const rows = new Map();
  const findScroller = (el, scope) => {
    for (let p = el.parentElement; p && p !== scope; p = p.parentElement) {
      const ox = getComputedStyle(p).overflowX;
      if ((ox === 'auto' || ox === 'scroll') && p.scrollWidth > p.clientWidth + 4) return p;
    }
    return null;
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = [];
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        if (rows.has(e.target)) {
          visible.push(...rows.get(e.target));
          rows.delete(e.target);
          io.unobserve(e.target);
        } else {
          visible.push(e.target);
        }
      });
      visible.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      visible.forEach((el, idx) => {
        el.style.setProperty('--k-delay', `${Math.min(idx, MAX_STEPS) * STEP}ms`);
        requestAnimationFrame(() => el.classList.add('is-in'));
        if (el.dataset.kCount) countUp(el.dataset.kCount === 'self' ? el : el.querySelector('[data-k-count-target]') || el);
        io.unobserve(el);
        const done = () => {
          el.classList.remove('k-reveal', 'k-reveal--img');
          el.style.removeProperty('--k-delay');
        };
        if (!el.classList.contains('k-words')) setTimeout(done, 2200 + Math.min(idx, MAX_STEPS) * STEP);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );

  const prepare = (scope) => {
    // Full-bleed background photos drift instead of fading.
    if (config.parallax !== false) {
      scope.querySelectorAll('img').forEach((img) => {
        if (!img.closest(SKIP) && isBackground(img) && !img.closest('.kernel-product__gallery')) img.classList.add('k-parallax');
      });
    }

    const candidates = Array.from(scope.querySelectorAll(ITEMS)).filter((el) => !el.closest(SKIP));
    const set = new Set(candidates);
    candidates.forEach((el) => {
      // Animate only the outermost match so nested items don't double up.
      for (let p = el.parentElement; p && p !== scope; p = p.parentElement) if (set.has(p)) return;
      if (el.matches(WORD_HEADINGS) && el.textContent.trim()) {
        splitWords(el);
      } else {
        el.classList.add('k-reveal');
      }
      const row = findScroller(el, scope);
      if (row) {
        if (!rows.has(row)) {
          rows.set(row, []);
          io.observe(row);
        }
        rows.get(row).push(el);
      } else {
        io.observe(el);
      }
    });

    // Large standalone images settle from a slight zoom.
    if (config.images !== false) {
      scope.querySelectorAll('.kernel-compare__media img, .kernel-ingredients__media img').forEach((img) => {
        img.classList.add('k-reveal', 'k-reveal--img');
        io.observe(img);
      });
    }

    // Big stat numbers count up.
    if (config.countUp !== false) {
      scope.querySelectorAll('h1, h2, h3, p, span').forEach((el) => {
        if (el.children.length || !/^\d{1,3}$/.test(el.textContent.trim())) return;
        if (parseFloat(getComputedStyle(el).fontSize) < 64) return;
        const host = el.closest('.k-reveal, .k-words') || el;
        host.dataset.kCount = host === el ? 'self' : 'child';
        el.setAttribute('data-k-count-target', '');
        if (host === el) {
          el.classList.add('k-reveal');
          io.observe(el);
        }
      });
    }
  };

  const init = () => document.querySelectorAll(SCOPES).forEach(prepare);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
