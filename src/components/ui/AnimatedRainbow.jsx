import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function AnimatedRainbow({ size, thickness, speed }) {
  const colors = [
    "#FF3B30", // red
    "#FF9500", // orange
    "#FFCC00", // yellow
    "#34C759", // green
    "#0A84FF", // blue
    "#5856D6", // indigo
    "#AF52DE", // violet
  ];

  const pad = thickness * 0.75; // inner padding so strokes don't clip
  const cx = size / 2;
  const cy = size / 2 + thickness * 1.5; // push down so arc is centered visually

  // Radii for each band (outer -> inner)
  const radii = colors.map((_, i) => size / 2 - pad - i * (thickness + 6));

  // Build an SVG arc path for the TOP semicircle.
  const arcPath = (r) => `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;

  // Star positions roughly around the arc area
  const stars = [
    { x: cx - radii[0] * 0.6, y: cy - radii[0] * 0.65 },
    { x: cx - radii[3] * 0.15, y: cy - radii[3] * 0.85 },
    { x: cx + radii[2] * 0.15, y: cy - radii[2] * 0.9 },
    { x: cx + radii[5] * 0.55, y: cy - radii[5] * 0.6 },
  ];

  return (
    <div className="relative">
      {/* subtle glow */}
      <div
        className=" inset-0 blur-2xl rounded-full"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, rgba(255,255,255,.9) 0%, rgba(255,255,255,0) 70%)",
          transform: "translateY(18px)",
        }}
      />

      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="drop-shadow"
      >
        {/* Rainbow bands */}
        {radii.map((r, i) => (
          <motion.path
            key={i}
            d={arcPath(r)}
            fill="none"
            stroke={colors[i]}
            strokeWidth={thickness}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.9 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 1.2 / speed,
              delay: (i * 0.12) / speed,
              ease: [0.22, 1, 0.36, 1],
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 0.6 / speed,
            }}
            style={{ pathLength: 1 }} // enables pathLength animation
          />
        ))}

        {/* little cloud puffs at ends */}
        <g>
          <Cloud x={cx - radii[0]} y={cy + 2} scale={0.9} />
          <Cloud x={cx + radii[0]} y={cy + 2} scale={0.9} flip />
        </g>

        {/* twinkling stars */}
        {stars.map((s, i) => (
          <TwinkleStar
            key={`star-${i}`}
            x={s.x}
            y={s.y}
            delay={(i * 0.3) / speed}
          />
        ))}
      </svg>

      {/* tiny badge */}
    </div>
  );
}

function Cloud({ x, y, scale = 1, flip = false }) {
  const groupTransform = `translate(${x} ${y}) scale(${
    flip ? -scale : scale
  } ${scale})`;
  return (
    <g transform={groupTransform}>
      <motion.circle
        cx="0"
        cy="0"
        r="10"
        fill="white"
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 1 }}
      />
      <motion.circle cx="14" cy="-3" r="12" fill="white" />
      <motion.circle cx="28" cy="0" r="10" fill="white" />
    </g>
  );
}

function TwinkleStar({ x, y, delay = 0 }) {
  return (
    <motion.g
      initial={{ opacity: 0.2, scale: 0.6, rotate: 0 }}
      animate={{
        opacity: [0.2, 1, 0.2],
        scale: [0.6, 1, 0.6],
        rotate: [0, 45, 0],
      }}
      transition={{ duration: 1.8, delay, repeat: Infinity, ease: "easeInOut" }}
      transform={`translate(${x} ${y})`}
    >
      <polygon
        points="0,-6 1.5,-1.5 6,0 1.5,1.5 0,6 -1.5,1.5 -6,0 -1.5,-1.5"
        fill="white"
      />
    </motion.g>
  );
}
