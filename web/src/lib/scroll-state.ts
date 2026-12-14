export const SCROLL_TOP = 8;
export const SCROLL_DOWN_DELAY = 128;
export const SCROLL_UP_DELAY = 32;

export const setScrolling = (scrolling: boolean) => {
  document.body.classList.toggle('scrolling', scrolling);
};

/** Same lead as the diary calendar: 128px down to add `scrolling`, 32px up to remove it. */
export const watchScrolling = () => {
  let scrolling = window.scrollY > SCROLL_TOP;
  let lastScroll = window.scrollY;
  let lead = 0;
  let frame = 0;

  setScrolling(scrolling);

  const sync = () => {
    const y = window.scrollY;
    const delta = y - lastScroll;
    lastScroll = y;
    let next = scrolling;

    if (y <= SCROLL_TOP) {
      next = false;
      lead = 0;
    } else if (delta !== 0) {
      const starting = (!scrolling && delta > 0) || (scrolling && delta < 0);
      if (starting) {
        if (lead !== 0 && Math.sign(lead) !== Math.sign(delta)) lead = 0;
        lead += delta;
        const delay = delta > 0 ? SCROLL_DOWN_DELAY : SCROLL_UP_DELAY;
        if (Math.abs(lead) >= delay) {
          next = !scrolling;
          lead = 0;
        }
      } else {
        lead = 0;
      }
    }

    if (next === scrolling) return;
    scrolling = next;
    setScrolling(scrolling);
  };

  const onScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      sync();
    });
  };

  window.addEventListener('scroll', onScroll, {passive: true});

  return () => {
    window.removeEventListener('scroll', onScroll);
    if (frame) window.cancelAnimationFrame(frame);
  };
};
