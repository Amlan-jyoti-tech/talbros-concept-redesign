"use client";

import { useEffect, useState } from "react";

const CIRCUMFERENCE = 2 * Math.PI * 16;

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress =
          scrollableHeight > 0
            ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
            : 0;
        setProgress(nextProgress);
        frame = 0;
      });
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="scroll-progress pointer-events-none fixed bottom-6 right-6 z-40 h-10 w-10"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#1c1f23" />
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="#8A8D8F"
          strokeWidth="2"
        />
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="#F47216"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress / 100)}
          transform="rotate(-90 20 20)"
        />
      </svg>
    </div>
  );
}
