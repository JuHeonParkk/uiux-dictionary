type Mount = (nearby: boolean) => void;

const mounted = new Map<Element, Mount>();
const visible = new Set<Element>();
let viewport: IntersectionObserver | undefined;
let vicinity: IntersectionObserver | undefined;

function syncPlayback() {
  for (const node of visible) node.toggleAttribute("data-active", !document.hidden);
}

// 전체 목록이 두 관찰자를 공유한다. 화면에 들어오기 직전에 그리되 재생은 실제로 보일 때만 한다.
export function watchPreview(node: SVGSVGElement, mount: Mount) {
  if (!("IntersectionObserver" in window)) {
    const frame = requestAnimationFrame(() => mount(true));
    return () => cancelAnimationFrame(frame);
  }
  mounted.set(node, mount);
  if (!viewport) {
    viewport = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target;
        if (!mounted.has(target)) continue;
        if (entry.isIntersecting) visible.add(target);
        else visible.delete(target);
        target.toggleAttribute("data-active", entry.isIntersecting && !document.hidden);
      }
    });
    vicinity = new IntersectionObserver((entries) => {
      for (const entry of entries) mounted.get(entry.target)?.(entry.isIntersecting);
    }, { rootMargin: "320px 0px" });
    document.addEventListener("visibilitychange", syncPlayback);
  }
  viewport.observe(node);
  vicinity?.observe(node);
  return () => {
    viewport?.unobserve(node);
    vicinity?.unobserve(node);
    mounted.delete(node);
    visible.delete(node);
    node.removeAttribute("data-active");
    if (!mounted.size) {
      viewport?.disconnect();
      vicinity?.disconnect();
      viewport = vicinity = undefined;
      document.removeEventListener("visibilitychange", syncPlayback);
    }
  };
}
