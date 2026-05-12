"use client";

import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { useRef } from "react";

/* ━━━ Helper: linha em fluxo contínuo ━━━ */
function FlowingLine({
  d, stroke, strokeWidth = 1, dasharray, opacity = 0.4,
  duration = 12, delay = 0, reverse = false,
}: {
  d: string; stroke: string; strokeWidth?: number; dasharray: string;
  opacity?: number; duration?: number; delay?: number; reverse?: boolean;
}) {
  return (
    <motion.path
      d={d} pathLength={1} fill="none" stroke={stroke}
      strokeWidth={strokeWidth} strokeOpacity={opacity}
      strokeLinecap="round" strokeDasharray={dasharray}
      vectorEffect="non-scaling-stroke"
      animate={{ strokeDashoffset: [0, reverse ? 1 : -1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
    />
  );
}

/* ━━━ Helper: ponto orbitando uma elipse ━━━ */
function OrbitDot({
  cx, cy, rx, ry, stroke, opacity = 0.4, duration = 8, reverse = false,
}: {
  cx: number; cy: number; rx: number; ry: number; stroke: string;
  opacity?: number; duration?: number; reverse?: boolean;
}) {
  return (
    <motion.ellipse
      cx={cx} cy={cy} rx={rx} ry={ry} pathLength={1}
      fill="none" stroke={stroke} strokeWidth={0.7}
      strokeOpacity={opacity} strokeDasharray="0.05 0.95"
      vectorEffect="non-scaling-stroke"
      animate={{ strokeDashoffset: [0, reverse ? 1 : -1] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    />
  );
}

/* ━━━ Helper: cometa scroll-driven ━━━ */
function CometLayer({
  d, offset, stroke, strokeWidth, opacity, dashLength,
}: {
  d: string; offset: MotionValue<number>; stroke: string;
  strokeWidth: number; opacity: number; dashLength: number;
}) {
  return (
    <motion.path
      d={d} pathLength={1} fill="none" stroke={stroke}
      strokeWidth={strokeWidth} strokeOpacity={opacity}
      strokeLinecap="round" vectorEffect="non-scaling-stroke"
      style={{
        strokeDasharray: `${dashLength} ${1 - dashLength}`,
        strokeDashoffset: offset,
      }}
    />
  );
}

export default function ScrollLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: rawProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scrollYProgress = useSpring(rawProgress, {
    stiffness: 150, damping: 30, mass: 0.3,
  });

  /* ─── Caminhos verticais (existentes) ─── */
  const pathMain =
    "M 50 0 C 80 40, 92 90, 75 130 C 55 165, 35 195, 50 235 " +
    "C 80 275, 92 320, 70 360 C 40 400, 18 440, 35 485 " +
    "C 55 525, 78 555, 50 600 C 22 645, 12 695, 40 730 " +
    "C 65 765, 82 800, 55 845 C 35 880, 30 920, 50 960 " +
    "C 60 980, 45 990, 50 1000";

  const pathMirror =
    "M 50 0 C 20 40, 8 90, 25 130 C 45 165, 65 195, 50 235 " +
    "C 20 275, 8 320, 30 360 C 60 400, 82 440, 65 485 " +
    "C 45 525, 22 555, 50 600 C 78 645, 88 695, 60 730 " +
    "C 35 765, 18 800, 45 845 C 65 880, 70 920, 50 960 " +
    "C 40 980, 55 990, 50 1000";

  const pathLeft  = "M 15 30 C 25 130, 5 230, 20 330 C 30 430, 8 530, 22 630 C 32 730, 10 830, 18 1000";
  const pathRight = "M 85 30 C 75 130, 95 230, 80 330 C 70 430, 92 530, 78 630 C 68 730, 90 830, 82 1000";
  const pathDiag1 = "M 0 80 Q 50 280, 100 480 Q 50 680, 0 880";
  const pathDiag2 = "M 100 80 Q 50 280, 0 480 Q 50 680, 100 880";
  const pathCenter = "M 50 0 Q 56 120, 50 240 Q 44 360, 50 480 Q 56 600, 50 720 Q 44 840, 50 1000";

  /* ─── NOVOS: arcos horizontais ─── */
  const pathSweep1 = "M 0 180 Q 50 130, 100 180";
  const pathSweep2 = "M 100 450 Q 50 500, 0 450";
  const pathSweep3 = "M 0 720 Q 50 670, 100 720";
  const pathSweep4 = "M 100 920 Q 50 970, 0 920";

  /* ─── NOVO: zigzag ─── */
  const pathZigzag =
    "M 50 80 L 55 130 L 45 180 L 55 230 L 45 280 " +
    "L 55 330 L 45 380 L 55 430 L 45 480 L 55 530 " +
    "L 45 580 L 55 630 L 45 680 L 55 730 L 45 780 " +
    "L 55 830 L 45 880 L 50 920";

  /* ─── NOVO: circuito ─── */
  const pathCircuit =
    "M 25 100 L 25 200 Q 25 215, 40 215 L 60 215 Q 75 215, 75 230 " +
    "L 75 380 Q 75 395, 60 395 L 40 395 Q 25 395, 25 410 " +
    "L 25 560 Q 25 575, 40 575 L 60 575 Q 75 575, 75 590 " +
    "L 75 740 Q 75 755, 60 755 L 40 755 Q 25 755, 25 770 L 25 920";

  /* ─── Valores scroll-driven ─── */
  const trailMainDraw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const trailMirrorDraw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const cometMainOffset = useTransform(scrollYProgress, [0, 1], [0, -0.96]);
  const cometMirrorOffset = useTransform(scrollYProgress, [0, 1], [-0.02, -0.94]);

  return (
    <div ref={containerRef} className="absolute left-0 top-0 h-full w-full pointer-events-none z-0">
      <svg className="w-full h-full" viewBox="0 0 100 1000" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad-blue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="grad-pink" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF8FA3" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* ═══ AMBIENTE: caminhos verticais ═══ */}
        <FlowingLine d={pathMain}   stroke="#60a5fa" strokeWidth={1}   dasharray="0.015 0.025" opacity={0.4}  duration={12} />
        <FlowingLine d={pathMain}   stroke="#A78BFA" strokeWidth={0.6} dasharray="0.003 0.014" opacity={0.4}  duration={7}  delay={0.8} />
        <FlowingLine d={pathMain}   stroke="#34d399" strokeWidth={0.4} dasharray="0.002 0.01"  opacity={0.3}  duration={5}  delay={2} />
        <FlowingLine d={pathMirror} stroke="#FF8FA3" strokeWidth={1}   dasharray="0.015 0.025" opacity={0.4}  duration={13} reverse />
        <FlowingLine d={pathMirror} stroke="#34d399" strokeWidth={0.6} dasharray="0.003 0.014" opacity={0.4}  duration={9}  delay={1.5} reverse />
        <FlowingLine d={pathMirror} stroke="#FFB7C5" strokeWidth={0.4} dasharray="0.002 0.025" opacity={0.3}  duration={6}  delay={3} reverse />
        <FlowingLine d={pathLeft}   stroke="#A78BFA" strokeWidth={1}   dasharray="0.01 0.04"   opacity={0.4}  duration={15} />
        <FlowingLine d={pathRight}  stroke="#60a5fa" strokeWidth={1}   dasharray="0.01 0.04"   opacity={0.4}  duration={15} reverse />
        <FlowingLine d={pathDiag1}  stroke="#FF8FA3" strokeWidth={0.7} dasharray="0.008 0.045" opacity={0.32} duration={20} />
        <FlowingLine d={pathDiag2}  stroke="#34d399" strokeWidth={0.7} dasharray="0.008 0.045" opacity={0.32} duration={22} reverse />
        <FlowingLine d={pathCenter} stroke="#A78BFA" strokeWidth={0.5} dasharray="0.003 0.02"  opacity={0.35} duration={6}  />

        {/* ═══ NOVO: arcos horizontais ═══ */}
        <FlowingLine d={pathSweep1} stroke="#60a5fa" strokeWidth={0.8} dasharray="0.04 0.08" opacity={0.45} duration={10} />
        <FlowingLine d={pathSweep2} stroke="#FF8FA3" strokeWidth={0.8} dasharray="0.04 0.08" opacity={0.45} duration={11} reverse />
        <FlowingLine d={pathSweep3} stroke="#A78BFA" strokeWidth={0.8} dasharray="0.04 0.08" opacity={0.45} duration={12} />
        <FlowingLine d={pathSweep4} stroke="#34d399" strokeWidth={0.8} dasharray="0.04 0.08" opacity={0.45} duration={13} reverse />

        {/* ═══ NOVO: zigzag ═══ */}
        <FlowingLine d={pathZigzag} stroke="#A78BFA" strokeWidth={0.6} dasharray="0.005 0.018" opacity={0.4} duration={18} />
        <FlowingLine d={pathZigzag} stroke="#FFB7C5" strokeWidth={0.4} dasharray="0.002 0.025" opacity={0.35} duration={10} delay={2} reverse />

        {/* ═══ NOVO: circuito ═══ */}
        <FlowingLine d={pathCircuit} stroke="#60a5fa" strokeWidth={0.7} dasharray="0.012 0.04" opacity={0.4} duration={20} />
        <FlowingLine d={pathCircuit} stroke="#34d399" strokeWidth={0.5} dasharray="0.003 0.02" opacity={0.35} duration={11} delay={1.2} />

        {/* ═══ NOVO: órbitas elípticas (satélites) ═══ */}
        <OrbitDot cx={15} cy={250} rx={5} ry={12} stroke="#A78BFA" duration={9} />
        <OrbitDot cx={85} cy={420} rx={4} ry={10} stroke="#60a5fa" duration={11} reverse />
        <OrbitDot cx={18} cy={650} rx={6} ry={15} stroke="#FF8FA3" duration={13} />
        <OrbitDot cx={82} cy={820} rx={5} ry={12} stroke="#34d399" duration={10} reverse />

        {/* ═══ TRILHAS scroll-driven ═══ */}
        <motion.path d={pathMain} fill="none" stroke="url(#grad-blue)" strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: trailMainDraw }} />
        <motion.path d={pathMirror} fill="none" stroke="url(#grad-pink)" strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: trailMirrorDraw }} />

        {/* ═══ COMETAS scroll-driven ═══ */}
        <CometLayer d={pathMain} offset={cometMainOffset} stroke="#60a5fa" strokeWidth={14}  opacity={0.22} dashLength={0.06} />
        <CometLayer d={pathMain} offset={cometMainOffset} stroke="#ffffff" strokeWidth={4}   opacity={0.9}  dashLength={0.025} />
        <CometLayer d={pathMain} offset={cometMainOffset} stroke="#3b82f6" strokeWidth={1.5} opacity={1}    dashLength={0.012} />
        <CometLayer d={pathMirror} offset={cometMirrorOffset} stroke="#FF8FA3" strokeWidth={10}  opacity={0.2}  dashLength={0.05} />
        <CometLayer d={pathMirror} offset={cometMirrorOffset} stroke="#ffffff" strokeWidth={3}   opacity={0.85} dashLength={0.02} />
        <CometLayer d={pathMirror} offset={cometMirrorOffset} stroke="#A78BFA" strokeWidth={1.2} opacity={1}    dashLength={0.01} />
      </svg>
    </div>
  );
}