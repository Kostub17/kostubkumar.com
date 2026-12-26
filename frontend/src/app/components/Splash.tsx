import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SplashProps {
  onComplete: () => void;
}

// The loading screen is the start of the trip into the tunnel: rings stream out of the same glowing
// orb the home page uses, the name rises in, then the camera flies forward, the orb washes the screen
// cream and the site fades in underneath (the same cream fade as flying through a ring on the home page).

const FLY_AT = 1.85; // seconds: when the camera starts flying forward
const FLY_SECONDS = 0.55; // how long the flight takes before the site starts to fade in
const INK = '243,239,231';
const ACCENT = '212,128,95';
const LIGHT = '#f3efe7';

// Tunnel layout, in depth units: a ring at depth d has a screen radius of S / d.
const RINGS = 16;
const NEAR = 0.25;
const PERIOD = 3.2;
const FAR = NEAR + PERIOD;
const SPOKES = 24;
const BASE_SPEED = 0.55; // depth units per second while drifting

const NAME = 'Kostub Kumar';

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function useTunnelCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>, still: boolean) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let travelled = 0;
    let last = performance.now();
    const start = last;
    let frame = 0;

    const draw = (now: number) => {
      const time = still ? FLY_AT - 0.2 : (now - start) / 1000;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const fly = still ? 0 : smoothstep(FLY_AT, FLY_AT + FLY_SECONDS, time);
      const intro = still ? 1 : smoothstep(0, 0.6, time);
      travelled += dt * BASE_SPEED * (1 + 14 * fly * fly);

      const S = Math.min(width, height) * 0.5;
      const cx = width * 0.5;
      const cy = height * 0.38;

      ctx.fillStyle = '#24231f';
      ctx.fillRect(0, 0, width, height);

      // Faint spokes running down the tunnel walls.
      ctx.lineWidth = 1;
      const spokeTurn = time * 0.04;
      for (let i = 0; i < SPOKES; i++) {
        const a = (i / SPOKES) * Math.PI * 2 + spokeTurn;
        const r0 = S / FAR;
        const r1 = Math.hypot(width, height);
        const x0 = cx + Math.cos(a) * r0;
        const y0 = cy + Math.sin(a) * r0;
        const x1 = cx + Math.cos(a) * r1;
        const y1 = cy + Math.sin(a) * r1;
        const grad = ctx.createLinearGradient(x0, y0, x1, y1);
        grad.addColorStop(0, `rgba(${INK},0)`);
        grad.addColorStop(0.25, `rgba(${INK},${0.07 * intro})`);
        grad.addColorStop(1, `rgba(${INK},0)`);
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      // Rings flowing toward the viewer. Every fourth one is brighter, like the page rings.
      for (let i = 0; i < RINGS; i++) {
        const offset = ((((i * PERIOD) / RINGS - travelled) % PERIOD) + PERIOD) % PERIOD;
        const d = NEAR + offset;
        const fade = smoothstep(FAR, FAR - 1.4, d) * smoothstep(NEAR, NEAR + 0.35, d);
        const strong = i % 4 === 0;
        const alpha = (strong ? 0.5 : 0.16) * fade * intro;
        if (alpha < 0.005) continue;
        ctx.strokeStyle = i === 0 ? `rgba(${ACCENT},${alpha})` : `rgba(${INK},${alpha})`;
        ctx.lineWidth = Math.min(2.4, 0.6 + 0.3 / d) * (strong ? 1.25 : 1);
        ctx.beginPath();
        ctx.arc(cx, cy, S / d, 0, Math.PI * 2);
        ctx.stroke();
      }

      // The light at the end of the tunnel: swells in, then grows to fill the screen on the flight.
      const glowR = S * 0.11 * smoothstep(0, 0.7, time) * (1 + 0.03 * Math.sin(time * 2.2)) * (1 + 40 * fly ** 3);
      if (glowR > 0.5) {
        const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR * 3.2);
        halo.addColorStop(0, `rgba(${INK},0.14)`);
        halo.addColorStop(1, `rgba(${INK},0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, glowR * 3.2, 0, Math.PI * 2);
        ctx.fill();
        const core = ctx.createRadialGradient(cx - glowR * 0.2, cy - glowR * 0.25, glowR * 0.05, cx, cy, glowR);
        core.addColorStop(0, 'rgba(252,250,245,1)');
        core.addColorStop(0.55, 'rgba(243,238,228,0.97)');
        core.addColorStop(0.72, 'rgba(232,225,210,0.8)');
        core.addColorStop(0.86, 'rgba(225,216,198,0.3)');
        core.addColorStop(1, 'rgba(225,216,198,0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Finish the white-out so the screen is fully cream when the site starts to fade in.
      const wash = smoothstep(0.45, 1, fly);
      if (wash > 0) {
        ctx.globalAlpha = wash;
        ctx.fillStyle = LIGHT;
        ctx.fillRect(0, 0, width, height);
        ctx.globalAlpha = 1;
      }

      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef, still]);
}

export default function Splash({ onComplete }: SplashProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [flying, setFlying] = useState(false);
  useTunnelCanvas(canvasRef, reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      const done = window.setTimeout(onComplete, 1000);
      return () => window.clearTimeout(done);
    }
    const fly = window.setTimeout(() => setFlying(true), FLY_AT * 1000);
    const done = window.setTimeout(onComplete, (FLY_AT + FLY_SECONDS) * 1000);
    return () => {
      window.clearTimeout(fly);
      window.clearTimeout(done);
    };
  }, [onComplete, reduceMotion]);

  const letters = [...NAME];
  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { y: '110%' },
    animate: { y: 0 },
    transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden bg-[#24231f] text-[#f3efe7]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      aria-label="Loading portfolio"
      role="status"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      <motion.div
        className="absolute inset-x-0 top-[56%] flex flex-col items-center px-6 text-center"
        animate={flying ? { opacity: 0, scale: 1.08, filter: 'blur(6px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.4, ease: 'easeIn' }}
      >
        {/* The name rises in letter by letter. */}
        <h1 className="flex text-[clamp(2.6rem,7vw,5.25rem)] font-semibold leading-[1.02] tracking-[-.07em]" aria-label={NAME}>
          {letters.map((letter, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em]" aria-hidden="true">
              <motion.span className="inline-block" {...rise(0.3 + i * 0.035)}>
                {letter === ' ' ? ' ' : letter}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.22em] text-[#a59e90]"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.5, ease: 'easeOut' }}
        >
          <span className="h-px w-8 bg-white/20" />
          Data science · Finance
          <span className="h-px w-8 bg-white/20" />
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
