export function DivisionSchematic({ divisionId }: { divisionId: string }) {
  if (divisionId === "sealing") {
    return (
      <svg viewBox="0 0 420 240" className="w-full h-full" fill="none" role="img" aria-label="Multi-Layer Steel Cylinder Head Gasket Schematic">
        <defs>
          <pattern id="hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#F26522" strokeWidth="1" strokeOpacity="0.3" />
          </pattern>
        </defs>
        {/* Technical Frame */}
        <rect x="12" y="12" width="396" height="216" rx="6" stroke="#334155" strokeDasharray="4 4" />
        <text x="24" y="30" fill="#94A3B8" fontSize="9" fontFamily="monospace">ILLUSTRATIVE SCHEMATIC · DETAILS TO BE CONFIRMED</text>

        {/* 4-Cylinder MLS Gasket Plate */}
        <rect x="45" y="65" width="330" height="110" rx="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
        <rect x="52" y="72" width="316" height="96" rx="10" fill="url(#hatch)" stroke="#F26522" strokeWidth="1" strokeOpacity="0.6" />

        {/* 4 Cylinder Bores with Combustion Fire Rings */}
        {[98, 172, 246, 320].map((cx, idx) => (
          <g key={cx}>
            <circle cx={cx} cy="120" r="30" fill="#0F1115" stroke="#F26522" strokeWidth="3" />
            <circle cx={cx} cy="120" r="24" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 2" />
            <text x={cx - 8} y="123" fill="#64748B" fontSize="8" fontFamily="monospace">Ø{idx + 1}</text>
          </g>
        ))}

        {/* Bolt Holes */}
        {[65, 135, 210, 285, 355].map((bx) => (
          <g key={bx}>
            <circle cx={bx} cy="80" r="4" fill="#0F1115" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx={bx} cy="160" r="4" fill="#0F1115" stroke="#94A3B8" strokeWidth="1.5" />
          </g>
        ))}

        {/* Dimension Callout */}
        <line x1="45" y1="195" x2="375" y2="195" stroke="#F26522" strokeWidth="1" />
        <text x="145" y="210" fill="#F26522" fontSize="9" fontFamily="monospace">MULTI-LAYER STEEL GASKET</text>
      </svg>
    );
  }

  if (divisionId === "marelli-jv") {
    return (
      <svg viewBox="0 0 420 240" className="w-full h-full" fill="none" role="img" aria-label="EV Cradle & Control Arm Structural Schematic">
        <rect x="12" y="12" width="396" height="216" rx="6" stroke="#334155" strokeDasharray="4 4" />
        <text x="24" y="30" fill="#94A3B8" fontSize="9" fontFamily="monospace">ILLUSTRATIVE SCHEMATIC · DETAILS TO BE CONFIRMED</text>

        {/* Structural EV Cradle Frame */}
        <path
          d="M80 75 L340 75 L365 120 L340 165 L80 165 L55 120 Z"
          fill="#1E293B"
          stroke="#E2E8F0"
          strokeWidth="2.5"
        />
        <rect x="115" y="92" width="190" height="56" rx="4" fill="#0F1115" stroke="#F26522" strokeWidth="2" />

        {/* Cross-members */}
        <line x1="178" y1="92" x2="178" y2="148" stroke="#F26522" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="242" y1="92" x2="242" y2="148" stroke="#F26522" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Robotic MIG Weld Nodes */}
        {[
          [80, 75], [340, 75], [340, 165], [80, 165], [55, 120], [365, 120]
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#F26522" fillOpacity="0.25" stroke="#F26522" strokeWidth="2" />
        ))}

        <text x="135" y="123" fill="#E2E8F0" fontSize="9" fontFamily="monospace">EV BATTERY CRADLE & BIW</text>
        <text x="115" y="205" fill="#F26522" fontSize="9" fontFamily="monospace">HIGH-TENSILE STEEL / ROBOTIC MIG WELDED</text>
      </svg>
    );
  }

  if (divisionId === "forging") {
    return (
      <svg viewBox="0 0 420 240" className="w-full h-full" fill="none" role="img" aria-label="Precision Forged Driveline Yoke & Gear Blank">
        <rect x="12" y="12" width="396" height="216" rx="6" stroke="#334155" strokeDasharray="4 4" />
        <text x="24" y="30" fill="#94A3B8" fontSize="9" fontFamily="monospace">ILLUSTRATIVE SCHEMATIC · DETAILS TO BE CONFIRMED</text>

        {/* Forged Shaft + Flange Yoke Profile */}
        <rect x="75" y="102" width="160" height="36" rx="3" fill="#1E293B" stroke="#E2E8F0" strokeWidth="2" />
        {/* Spline teeth lines */}
        {[90, 105, 120, 135, 150].map((sx) => (
          <line key={sx} x1={sx} y1="102" x2={sx} y2="138" stroke="#64748B" strokeWidth="1.5" />
        ))}
        {/* Yoke Fork Ears */}
        <path
          d="M235 72 L325 72 C340 72 348 82 348 95 L348 145 C348 158 340 168 325 168 L235 168 Z"
          fill="#1E293B"
          stroke="#F26522"
          strokeWidth="2.5"
        />
        <rect x="275" y="94" width="75" height="52" fill="#0F1115" />
        <circle cx="315" cy="83" r="6" fill="#0F1115" stroke="#E2E8F0" strokeWidth="1.5" />
        <circle cx="315" cy="157" r="6" fill="#0F1115" stroke="#E2E8F0" strokeWidth="1.5" />

        <text x="108" y="205" fill="#F26522" fontSize="9" fontFamily="monospace">HOT FORGED + CNC MACHINED + ONLINE SPC</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 240" className="w-full h-full" fill="none" role="img" aria-label="Anti-Vibration Rubber-to-Metal Mount">
      <rect x="12" y="12" width="396" height="216" rx="6" stroke="#334155" strokeDasharray="4 4" />
      <text x="24" y="30" fill="#94A3B8" fontSize="9" fontFamily="monospace">ILLUSTRATIVE SCHEMATIC · DETAILS TO BE CONFIRMED</text>

      {/* Outer Metal Sleeve */}
      <circle cx="210" cy="120" r="64" fill="#1E293B" stroke="#E2E8F0" strokeWidth="3" />
      {/* Elastomer Damping Ring */}
      <circle cx="210" cy="120" r="50" fill="#0F1115" stroke="#F26522" strokeWidth="14" strokeOpacity="0.85" />
      {/* Inner Steel Core */}
      <circle cx="210" cy="120" r="24" fill="#1E293B" stroke="#E2E8F0" strokeWidth="2.5" />
      <circle cx="210" cy="120" r="12" fill="#0F1115" stroke="#94A3B8" strokeWidth="1.5" />

      <text x="115" y="205" fill="#F26522" fontSize="9" fontFamily="monospace">RUBBER-TO-METAL BONDED NVH ISOLATOR</text>
    </svg>
  );
}