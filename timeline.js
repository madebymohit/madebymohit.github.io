(() => {
  // Helper: create a resilient sticky-runway controller that stays synced
  // with document layout changes (Webflow IX2, fonts, lazy images).
  const createMetrics = (el) => {
    let top = 0;
    let scrollable = 1;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      top = rect.top + window.scrollY;
      scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    };
    return {
      measure,
      getProgress: () => {
        const raw = (window.scrollY - top) / scrollable;
        return raw < 0 ? 0 : raw > 1 ? 1 : raw;
      },
      getTop: () => top,
      getScrollable: () => scrollable,
    };
  };

  // === 1. Curved Horizontal Project Cover Carousel (#timeline) ===
  const timelineRunway = document.getElementById('timeline');
  const cards = Array.from(document.querySelectorAll('.mbm-arc-card'));
  const dots = Array.from(document.querySelectorAll('.mbm-arc-dot'));
  const titleEl = document.getElementById('mbmCenterTitle');
  const subEl = document.getElementById('mbmCenterSub');
  const ctaEl = document.getElementById('mbmCenterCta');
  const yearLeftEl = document.getElementById('mbmGuideLeft');
  const yearRightEl = document.getElementById('mbmGuideRight');
  const bottomCaptionEl = document.getElementById('mbmBottomCaption');

  let timelineCtrl = null;
  if (timelineRunway && cards.length) {
    const count = cards.length;
    timelineRunway.style.setProperty('--slide-count', String(count));
    const metrics = createMetrics(timelineRunway);

    let stride = 420;
    let isMobile = false;
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = null;
    let lastActive = -1;

    const measure = () => {
      isMobile = window.innerWidth < 768;
      stride = isMobile ? window.innerWidth * 0.74 : Math.min(405, window.innerWidth * 0.28);
      metrics.measure();
    };

    const render = () => {
      const diff = targetProgress - currentProgress;
      const absDiff = Math.abs(diff);
      if (absDiff < 0.0005) {
        currentProgress = targetProgress;
        rafId = null;
      } else {
        // Adaptive lerp: silky on normal scrolls, catches up cleanly on fast trackpad flicks
        const factor = absDiff > 0.16 ? 0.38 : 0.24;
        currentProgress += diff * factor;
        rafId = window.requestAnimationFrame(render);
      }

      const exactIndex = currentProgress * (count - 1);
      const activeIndex = Math.round(exactIndex);

      for (let i = 0; i < count; i++) {
        const card = cards[i];
        const delta = i - exactIndex;
        const absD = delta < 0 ? -delta : delta;

        if (absD > 2.2) {
          if (card.style.visibility !== 'hidden') {
            card.style.visibility = 'hidden';
            card.style.opacity = '0';
          }
          continue;
        }

        const tx = delta * stride;
        const ty = absD * absD * (isMobile ? 9 : 14);
        const rotY = delta * (isMobile ? -10 : -14);
        const scale = Math.max(0.78, 1 - absD * 0.11);
        const opacity = absD <= 1.15 ? 1 : Math.max(0, 1 - (absD - 1.15) * 1.1);

        if (card.style.visibility === 'hidden') card.style.visibility = 'visible';
        card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(2);
      }

      if (activeIndex !== lastActive) {
        lastActive = activeIndex;
        for (let i = 0; i < count; i++) {
          cards[i].style.zIndex = String(10 - Math.abs(i - activeIndex));
          cards[i].classList.toggle('is-current', i === activeIndex);
        }
        const activeCard = cards[activeIndex];
        const nextCard = cards[Math.min(count - 1, activeIndex + 1)];

        if (titleEl) { if (activeCard.dataset.title === 'VOID.') { titleEl.innerHTML = '<svg viewBox="0 0 198 48" aria-label="VOID." role="img" style="height:0.95em;width:auto;display:inline-block;vertical-align:middle;"><g fill="#ffffff"><rect x="2" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="40" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="2" y="11" width="7.5" height="7.5" rx="1.4"/><rect x="40" y="11" width="7.5" height="7.5" rx="1.4"/><rect x="2" y="20" width="7.5" height="7.5" rx="1.4"/><rect x="40" y="20" width="7.5" height="7.5" rx="1.4"/><rect x="11.5" y="29" width="7.5" height="7.5" rx="1.4"/><rect x="30.5" y="29" width="7.5" height="7.5" rx="1.4"/><rect x="21" y="38" width="7.5" height="7.5" rx="1.4"/><rect x="64" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="73.5" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="54.5" y="11" width="7.5" height="7.5" rx="1.4"/><rect x="83" y="11" width="7.5" height="7.5" rx="1.4"/><rect x="54.5" y="20" width="7.5" height="7.5" rx="1.4"/><rect x="83" y="20" width="7.5" height="7.5" rx="1.4"/><rect x="54.5" y="29" width="7.5" height="7.5" rx="1.4"/><rect x="83" y="29" width="7.5" height="7.5" rx="1.4"/><rect x="64" y="38" width="7.5" height="7.5" rx="1.4"/><rect x="73.5" y="38" width="7.5" height="7.5" rx="1.4"/><rect x="97.5" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="107" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="116.5" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="107" y="11" width="7.5" height="7.5" rx="1.4"/><rect x="107" y="20" width="7.5" height="7.5" rx="1.4"/><rect x="107" y="29" width="7.5" height="7.5" rx="1.4"/><rect x="97.5" y="38" width="7.5" height="7.5" rx="1.4"/><rect x="107" y="38" width="7.5" height="7.5" rx="1.4"/><rect x="116.5" y="38" width="7.5" height="7.5" rx="1.4"/><rect x="131" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="140.5" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="150" y="2" width="7.5" height="7.5" rx="1.4"/><rect x="131" y="11" width="7.5" height="7.5" rx="1.4"/><rect x="159.5" y="11" width="7.5" height="7.5" rx="1.4"/><rect x="131" y="20" width="7.5" height="7.5" rx="1.4"/><rect x="159.5" y="20" width="7.5" height="7.5" rx="1.4"/><rect x="131" y="29" width="7.5" height="7.5" rx="1.4"/><rect x="159.5" y="29" width="7.5" height="7.5" rx="1.4"/><rect x="131" y="38" width="7.5" height="7.5" rx="1.4"/><rect x="140.5" y="38" width="7.5" height="7.5" rx="1.4"/><rect x="150" y="38" width="7.5" height="7.5" rx="1.4"/></g><circle cx="182" cy="38" r="7.5" fill="#D71921"/></svg>'; } else { titleEl.textContent = activeCard.dataset.title || ''; } }
        if (subEl) subEl.textContent = activeCard.dataset.sub || '';
        if (bottomCaptionEl) bottomCaptionEl.textContent = activeCard.dataset.caption || '';
        if (yearLeftEl) yearLeftEl.textContent = activeCard.dataset.year || '';
        if (yearRightEl) {
          yearRightEl.textContent = activeIndex < count - 1 ? (nextCard.dataset.year || '') : 'END';
        }
        if (ctaEl) {
          const href = activeCard.dataset.href || 'contact.html';
          ctaEl.setAttribute('href', href);
          ctaEl.textContent = activeCard.dataset.cta || 'Explore';
          if (href.startsWith('http')) {
            ctaEl.setAttribute('target', '_blank');
            ctaEl.setAttribute('rel', 'noopener noreferrer');
          } else {
            ctaEl.removeAttribute('target');
            ctaEl.removeAttribute('rel');
          }
        }
        for (let i = 0; i < dots.length; i++) {
          dots[i].classList.toggle('active', i === activeIndex);
        }
      }
    };

    const kick = () => {
      const next = metrics.getProgress();
      if (next === targetProgress && currentProgress === targetProgress) return;
      targetProgress = next;
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    const scrollToSlide = (index) => {
      const targetY = metrics.getTop() + (index / Math.max(1, count - 1)) * metrics.getScrollable();
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    };

    cards.forEach((card, i) => {
      card.addEventListener('click', () => {
        if (i !== lastActive) scrollToSlide(i);
      });
    });
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => scrollToSlide(i));
    });

    measure();
    currentProgress = metrics.getProgress();
    targetProgress = currentProgress;
    render();
    timelineCtrl = { measure, kick };
  }

  // === 2. Services Sticky Stacking Runway (Strategy / Interior / Product Commercial) ===
  const svcRunway = document.querySelector('section.section.for-work');
  const svcSlides = Array.from(document.querySelectorAll('.mbm-services-stage .home-services-item.sticky'));

  let svcCtrl = null;
  if (svcRunway && svcSlides.length >= 2) {
    const count = svcSlides.length;
    const metrics = createMetrics(svcRunway);
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = null;

    const render = () => {
      const diff = targetProgress - currentProgress;
      const absDiff = Math.abs(diff);
      if (absDiff < 0.0005) {
        currentProgress = targetProgress;
        rafId = null;
      } else {
        // Adaptive lerp: smooth slow flow normally, never lags behind a fast trackpad flick
        const factor = absDiff > 0.16 ? 0.36 : 0.18;
        currentProgress += diff * factor;
        rafId = window.requestAnimationFrame(render);
      }

      const exactIndex = currentProgress * (count - 1);

      for (let i = 0; i < count; i++) {
        const slide = svcSlides[i];
        const delta = i - exactIndex;
        slide.style.zIndex = String(i + 1);

        if (delta >= 0) {
          const yPct = Math.min(100, delta * 100);
          slide.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
          slide.style.opacity = '1';
        } else {
          // Gentle scale + mild dim (never vanishes/blanks out during fast scroll)
          const recede = Math.min(1, -delta);
          const scale = 1 - recede * 0.05;
          const opacity = 1 - recede * 0.32;
          slide.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
          slide.style.opacity = opacity.toFixed(3);
        }
      }
    };

    const kick = () => {
      const next = metrics.getProgress();
      if (next === targetProgress && currentProgress === targetProgress) return;
      targetProgress = next;
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    metrics.measure();
    currentProgress = metrics.getProgress();
    targetProgress = currentProgress;
    render();
    svcCtrl = { measure: metrics.measure, kick };
  }

  // Keep both runways accurately measured whenever layout/images/fonts settle
  const remeasureAll = () => {
    timelineCtrl?.measure();
    svcCtrl?.measure();
    timelineCtrl?.kick();
    svcCtrl?.kick();
  };

  window.addEventListener('scroll', () => {
    timelineCtrl?.kick();
    svcCtrl?.kick();
  }, { passive: true });
  window.addEventListener('resize', remeasureAll, { passive: true });
  window.addEventListener('load', remeasureAll);

  if ('ResizeObserver' in window) {
    let roTimer = null;
    const ro = new ResizeObserver(() => {
      if (roTimer) return;
      roTimer = window.setTimeout(() => {
        roTimer = null;
        remeasureAll();
      }, 120);
    });
    ro.observe(document.body);
  }

  // === 3. Soft Feathered Scroll-Scrubbed Gradient Mask for "Why NOt" (matches original Webflow) ===
  const whyNot = document.querySelector('.mbm-whynot');
  if (whyNot) {
    let wnTarget = 0;
    let wnCurrent = 0;
    let wnRaf = null;

    const getWnTarget = () => {
      const rect = whyNot.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.92;
      const endY = vh * 0.42;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      return raw < 0 ? 0 : raw > 1 ? 1 : raw;
    };

    const renderWn = () => {
      const diff = wnTarget - wnCurrent;
      if (Math.abs(diff) < 0.001) {
        wnCurrent = wnTarget;
        wnRaf = null;
      } else {
        wnCurrent += diff * 0.22;
        wnRaf = window.requestAnimationFrame(renderWn);
      }
      // Soft 35% feathered fade sweeping smoothly left-to-right as you scroll
      const solid = -35 + wnCurrent * 135;
      const edge = solid + 35;
      const grad = `linear-gradient(to right, #000 ${solid.toFixed(1)}%, transparent ${edge.toFixed(1)}%)`;
      whyNot.style.webkitMaskImage = grad;
      whyNot.style.maskImage = grad;
    };

    const kickWn = () => {
      wnTarget = getWnTarget();
      if (!wnRaf) wnRaf = window.requestAnimationFrame(renderWn);
    };

    window.addEventListener('scroll', kickWn, { passive: true });
    window.addEventListener('resize', kickWn, { passive: true });
    wnCurrent = getWnTarget();
    wnTarget = wnCurrent;
    renderWn();
  }
})();


/* === 4. Scroll-Scrubbed Bridge Reveal (From Idea to Reality.) === */
(() => {
  const title = document.getElementById('mbmBridgeTitle');
  const line = document.getElementById('mbmBridgeLine');
  if (!title) return;

  let target = 0;
  let current = 0;
  let rafId = null;

  const getTarget = () => {
    const rect = title.getBoundingClientRect();
    const vh = window.innerHeight;
    const startY = vh * 0.9;
    const endY = vh * 0.45;
    const raw = (startY - rect.top) / Math.max(1, startY - endY);
    return raw < 0 ? 0 : raw > 1 ? 1 : raw;
  };

  const render = () => {
    const diff = target - current;
    if (Math.abs(diff) < 0.001) {
      current = target;
      rafId = null;
    } else {
      current += diff * 0.22;
      rafId = window.requestAnimationFrame(render);
    }
    const solid = -35 + current * 135;
    const edge = solid + 35;
    const grad = `linear-gradient(to right, #000 ${solid.toFixed(1)}%, transparent ${edge.toFixed(1)}%)`;
    title.style.webkitMaskImage = grad;
    title.style.maskImage = grad;
    if (line) line.style.transform = `scaleX(${current.toFixed(3)})`;
  };

  const kick = () => {
    target = getTarget();
    if (!rafId) rafId = window.requestAnimationFrame(render);
  };

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick, { passive: true });
  current = getTarget();
  target = current;
  render();
})();

/* === 5. Bi-Directional Scroll-Scrubbed Emergence for Well.... / I am / MOhit === */
(() => {
  const split = document.querySelector('.mbm-intro-split');
  if (!split) return;

  let target = 0;
  let current = 0;
  let rafId = null;

  const getTarget = () => {
    const rect = split.getBoundingClientRect();
    const vh = window.innerHeight;
    // Enter phase (bottom -> center): 0 -> 1
    const enterRaw = (vh * 0.96 - rect.top) / (vh * 0.56);
    // Exit phase (center -> top): 1 -> 0 so scrolling back up from footer replays it smoothly
    const exitRaw = (rect.bottom - vh * 0.04) / (vh * 0.42);
    const val = Math.min(enterRaw, exitRaw);
    return val < 0 ? 0 : val > 1 ? 1 : val;
  };

  const render = () => {
    const diff = target - current;
    if (Math.abs(diff) < 0.001) {
      current = target;
      rafId = null;
    } else {
      current += diff * 0.18;
      rafId = window.requestAnimationFrame(render);
    }
    const scale = 0.88 + current * 0.12;
    const yOffset = (1 - current) * 38;
    const opacity = 0.05 + current * 0.95;
    split.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    split.style.opacity = opacity.toFixed(3);
  };

  const kick = () => {
    target = getTarget();
    if (!rafId) rafId = window.requestAnimationFrame(render);
  };

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick, { passive: true });
  current = getTarget();
  target = current;
  render();
})();

/* === 6. Footer "Get Notified" Form -> Web3Forms === */
(() => {
  const ACCESS_KEY = '75c250f4-d2e8-4db0-a64a-4df1f9318e3b';
  document.querySelectorAll('.footer form').forEach((form) => {
    form.addEventListener(
      'submit',
      async (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.stopPropagation();

        const emailInput = form.querySelector('input[type="email"], input[name*="email" i], input[placeholder*="mail" i]');
        const subscriber = (emailInput?.value || '').trim();
        const submitBtn = form.querySelector('input[type="submit"], button[type="submit"]');
        const wrap = form.closest('.w-form');
        const done = wrap && wrap.querySelector('.w-form-done');
        const fail = wrap && wrap.querySelector('.w-form-fail');

        const origLabel = submitBtn ? submitBtn.value : 'Get Notified';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.value = 'Sending...';
        }

        try {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: ACCESS_KEY,
              subject: 'New Notification Signup — MadeBYMOhit.',
              from_name: 'MadeBYMOhit. Portfolio',
              email: subscriber,
              message: `New visitor wants to stay notified about projects & updates: ${subscriber}`,
            }),
          });
          const data = await res.json();
          if (res.ok && data.success) {
            form.reset();
            if (done) {
              done.innerHTML = '<div>You&rsquo;re on the list! Thanks for subscribing.</div>';
              done.style.display = 'block';
            }
            if (fail) fail.style.display = 'none';
          } else {
            throw new Error(data.message || 'Signup failed');
          }
        } catch {
          if (fail) {
            fail.innerHTML = '<div>Oops! Something went wrong—please try again.</div>';
            fail.style.display = 'block';
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.value = origLabel;
          }
        }
      },
      true
    );
  });
})();