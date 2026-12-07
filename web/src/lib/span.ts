export function columnSpans(spanDesktop?: number | null, spanMobile?: number | null) {
  const desktop = spanDesktop ?? 1;
  return {
    desktop,
    mobile: spanMobile ?? desktop,
  };
}

export function rowAlignment(alignmentDesktop?: string | null, alignmentMobile?: string | null) {
  const desktop = alignmentDesktop === 'top' ? 'top' : 'bottom';
  const mobile =
    alignmentMobile === 'top' || alignmentMobile === 'bottom' ? alignmentMobile : desktop;
  return {desktop, mobile};
}
