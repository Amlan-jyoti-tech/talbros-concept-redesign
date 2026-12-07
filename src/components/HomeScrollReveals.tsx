"use client";

import type { RefObject } from "react";
import { useEffect } from "react";

type HomeScrollRevealsProps = {
  rootRef: RefObject<HTMLDivElement | null>;
};

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function HomeScrollReveals({
  rootRef,
}: HomeScrollRevealsProps) {
  useEffect(() => {
    if (!rootRef.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const idleWindow = window as IdleWindow;
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;
    let generation = 0;
    let revertAnimations = () => {};
    let disposed = false;

    function cancelPendingLoad() {
      if (idleHandle !== undefined) {
        idleWindow.cancelIdleCallback?.(idleHandle);
        idleHandle = undefined;
      }
      if (timeoutHandle !== undefined) {
        window.clearTimeout(timeoutHandle);
        timeoutHandle = undefined;
      }
    }

    function scheduleReveals() {
      generation += 1;
      const currentGeneration = generation;
      cancelPendingLoad();
      revertAnimations();
      revertAnimations = () => {};
      if (reducedMotion.matches) return;

      async function initialize(animationRoot: HTMLDivElement) {
        const [gsapModule, scrollTriggerModule] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (
          disposed ||
          currentGeneration !== generation ||
          reducedMotion.matches
        ) {
          return;
        }

        const gsap = gsapModule.gsap;
        gsap.registerPlugin(scrollTriggerModule.ScrollTrigger);
        const context = gsap.context(() => {
          animationRoot
            .querySelectorAll<HTMLElement>(
              '[data-reveal="heading"], [data-reveal="card"]',
            )
            .forEach((element) => {
              gsap.fromTo(
                element,
                { autoAlpha: 0, y: 18 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.55,
                  ease: "power2.out",
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: element,
                    start: "top 90%",
                    once: true,
                  },
                },
              );
            });
        }, animationRoot);

        if (disposed || currentGeneration !== generation) {
          context.revert();
          return;
        }
        revertAnimations = () => context.revert();
      }

      const start = () => {
        const animationRoot = rootRef.current;
        if (animationRoot) void initialize(animationRoot);
      };
      if (idleWindow.requestIdleCallback) {
        idleHandle = idleWindow.requestIdleCallback(start, { timeout: 1500 });
      } else {
        timeoutHandle = window.setTimeout(start, 500);
      }
    }

    scheduleReveals();
    reducedMotion.addEventListener("change", scheduleReveals);

    return () => {
      disposed = true;
      generation += 1;
      cancelPendingLoad();
      revertAnimations();
      reducedMotion.removeEventListener("change", scheduleReveals);
    };
  }, [rootRef]);

  return null;
}
