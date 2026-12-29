import { useEffect, useRef, useState } from "react";

/** Longest an entrance waits for its photo, in ms. */
const PHOTO_WAIT = 2500;

/**
 * Tracks whether an element has scrolled into view, for entrance animations. It stays `idle` on the server,
 * without JavaScript and with reduced motion, so content must only ever be hidden while `waiting`. If the element
 * holds a photo, it is `shown` once the first one has loaded, so an empty frame is never revealed.
 */
export function useReveal<T extends Element>(threshold: number) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"idle" | "waiting" | "shown">("idle");

  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    // Browsers do not lazy-load a photo that is clipped away, so ask for them when they are a screen away.
    const preloader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        preloader.disconnect();
        for (const img of element.querySelectorAll("img")) img.loading = "eager";
      },
      { rootMargin: "100% 0px" },
    );
    preloader.observe(element);
    const observer = new IntersectionObserver(
      ([entry]) => {
        const photo = element.querySelector("img");
        if (!entry.isIntersecting || photo) setState("waiting");
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!photo) return setState("shown");
        const timeout = new Promise((resolve) => setTimeout(resolve, PHOTO_WAIT));
        Promise.race([photo.decode().catch(() => {}), timeout]).then(() => active && setState("shown"));
      },
      { threshold },
    );
    observer.observe(element);
    return () => {
      active = false;
      preloader.disconnect();
      observer.disconnect();
    };
  }, [threshold]);

  return [ref, state] as const;
}
