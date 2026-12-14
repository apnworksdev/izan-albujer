/** Run page setup on the first load and again after each client-side navigation. */
export const onNavigate = (mount: () => void | (() => void)) => {
  let cleanup: (() => void) | undefined = mount() ?? undefined;

  document.addEventListener('astro:before-swap', () => {
    cleanup?.();
    cleanup = undefined;
  });

  // The first `astro:page-load` follows the mount above. Later ones follow a swap,
  // which clears `cleanup`, so the new page can mount without a second setup on load.
  document.addEventListener('astro:page-load', () => {
    if (cleanup) return;
    cleanup = mount() ?? undefined;
  });
};
