"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function GasketPoster() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 640 512"
      role="img"
      aria-label="Illustrative gasket ring with bolt holes and an orange accent"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="gasket-metal" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#59616a" />
          <stop offset="0.5" stopColor="#24292f" />
          <stop offset="1" stopColor="#78818a" />
        </linearGradient>
        <radialGradient id="gasket-glow">
          <stop offset="0" stopColor="#F26522" stopOpacity="0.16" />
          <stop offset="1" stopColor="#F26522" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="320" cy="256" r="226" fill="url(#gasket-glow)" />
      <circle
        cx="320"
        cy="256"
        r="205"
        fill="none"
        stroke="#F26522"
        strokeDasharray="2 12"
        strokeOpacity="0.5"
      />
      <circle
        cx="320"
        cy="256"
        r="162"
        fill="none"
        stroke="url(#gasket-metal)"
        strokeWidth="66"
      />
      <circle
        cx="320"
        cy="256"
        r="128"
        fill="none"
        stroke="#F26522"
        strokeOpacity="0.9"
        strokeWidth="3"
      />
      <g fill="#15181c" stroke="#8a939b" strokeWidth="3">
        <circle cx="320" cy="92" r="13" />
        <circle cx="436" cy="140" r="13" />
        <circle cx="484" cy="256" r="13" />
        <circle cx="436" cy="372" r="13" />
        <circle cx="320" cy="420" r="13" />
        <circle cx="204" cy="372" r="13" />
        <circle cx="156" cy="256" r="13" />
        <circle cx="204" cy="140" r="13" />
      </g>
      <circle
        cx="320"
        cy="256"
        r="91"
        fill="#101317"
        stroke="#68717a"
        strokeWidth="3"
      />
      <circle
        cx="320"
        cy="256"
        r="74"
        fill="none"
        stroke="#30373e"
        strokeWidth="1"
      />
    </svg>
  );
}

const GasketCanvas = dynamic(() => import("@/components/GasketCanvas"), {
  ssr: false,
  loading: () => <GasketPoster />,
});

export default function GasketExperience() {
  const [canvasEnabled, setCanvasEnabled] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const idleWindow = window as IdleWindow;
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;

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

    function scheduleCanvas() {
      cancelPendingLoad();
      if (!desktop.matches || reducedMotion.matches) {
        setCanvasEnabled(false);
        return;
      }

      const enableCanvas = () => setCanvasEnabled(true);
      if (idleWindow.requestIdleCallback) {
        idleHandle = idleWindow.requestIdleCallback(enableCanvas, {
          timeout: 2000,
        });
      } else {
        timeoutHandle = window.setTimeout(enableCanvas, 1000);
      }
    }

    scheduleCanvas();
    desktop.addEventListener("change", scheduleCanvas);
    reducedMotion.addEventListener("change", scheduleCanvas);

    return () => {
      cancelPendingLoad();
      desktop.removeEventListener("change", scheduleCanvas);
      reducedMotion.removeEventListener("change", scheduleCanvas);
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-[5/4] min-h-[19rem] w-full max-w-[42rem] sm:min-h-[24rem] lg:min-h-0">
      {canvasEnabled ? <GasketCanvas /> : <GasketPoster />}
    </div>
  );
}
