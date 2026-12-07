export function scrollToTarget(href: string) {
  const el = document.querySelector(href) as HTMLElement | null;
  if (!el) return false;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: 0, duration: 1.6 });
  else el.scrollIntoView({ behavior: "smooth" });
  return true;
}
