import { useEffect, useState } from "react";

/** Tiny classnames merger — avoids pulling in clsx/tailwind-merge for one function. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Returns true if the user has requested reduced motion at the OS level.
 * Use this to gate Framer Motion variants (e.g. skip slide/scale, keep opacity only).
 */
export function useReducedMotionSafe() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}
