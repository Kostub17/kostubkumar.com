import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useNavigate } from 'react-router';
import { sitePages } from '../navigation';

export interface TunnelHandle {
  /** Fly through the ring that leads to `path`, then navigate there. Returns false if no ring does. */
  flyTo: (path: string) => boolean;
}

interface TunnelProps {
  onFlyStart?: (path: string) => void;
}

type RGB = readonly [number, number, number];

interface RingHit {
  x: number;
  y: number;
  r: number;
  labelRadius: number;
  labelSize: number;
  labelHalfAngle: number;
  alpha: number;
}

interface Flight {
  index: number;
  path: string;
  fromZ: number;
  targetZ: number;
  start: number;
  duration: number;
}

const BG = '#24231f';
const INK: RGB = [243, 239, 231];
const ACCENT: RGB = [212, 128, 95];
const LIGHT = '#f3efe7'; // the screen whites out into this as you fly through a ring

// Depth is in "tunnel units": the nearest page ring rests at depth 1, and its
// on-screen radius is S / depth (S is set from the viewport size each frame).
const FIRST_RING = 1;
const SPACING = 0.7; // depth between page rings
const NEAR = 0.3; // rings fade out as they reach this depth, then loop to the far end
const PERIOD = SPACING * sitePages.length;
const FAR = NEAR + PERIOD;
const GRID_PER_SPACING = 4; // thin rings between two page rings
const SPOKES = 28;
const SPOKE_SAMPLES = 22;
const TWIST = 0.05; // radians of spiral per unit of depth
const DRIFT = 0.05; // idle forward speed, units per second
const FLY_SECONDS = 1.25;
const LABEL_FONT_FAMILY = '"DM Sans", system-ui, sans-serif';
const LABEL_MEASURE_FONT = `600 100px ${LABEL_FONT_FAMILY}`;
const LETTER_SPACING = 0.06; // em

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const mod = (a: number, n: number) => ((a % n) + n) % n;
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const rgba = (c: RGB, a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${clamp01(a).toFixed(3)})`;

/** The tunnel's gentle bend: the centre line's x/y offset at absolute depth z. */
const curveX = (z: number) => 0.16 * Math.sin(z * 0.8);
const curveY = (z: number) => 0.1 * Math.sin(z * 0.55 + 1.3);

const ringZ = (index: number) => FIRST_RING + index * SPACING;
/** Depth of a looping ring in front of the camera, always within (NEAR, FAR]. */
const loopDepth = (z: number, camZ: number) => mod(z - camZ - NEAR, PERIOD) + NEAR;
/** Rings fade in at the far end and out as they pass the camera. */
const edgeFade = (d: number) => smoothstep(NEAR, NEAR + 0.35, d) * (1 - smoothstep(FAR - 0.3, FAR, d));
/** Distant rings are dimmer. */
const fog = (d: number) => 1 - 0.55 * clamp01((d - FIRST_RING) / (FAR - FIRST_RING));

const labelChars = sitePages.map((page) => Array.from(page.label));

const Tunnel = forwardRef<TunnelHandle, TunnelProps>(function Tunnel({ onFlyStart }, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const flyRef = useRef<(path: string) => boolean>(() => false);
  const navigate = useNavigate();
  const navigateRef = useRef(navigate);
  const onFlyStartRef = useRef(onFlyStart);

  useEffect(() => {
    navigateRef.current = navigate;
    onFlyStartRef.current = onFlyStart;
  });

  useImperativeHandle(ref, () => ({ flyTo: (path: string) => flyRef.current(path) }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !overlay || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let camZ = -0.05; // starts with the Experience ring just in front
    let velocity = 0;
    let speedScale = 1;
    let mouseX = 0;
    let mouseY = 0;
    let parallaxX = 0;
    let parallaxY = 0;
    let pointerInside = false;
    let pointerX = 0;
    let pointerY = 0;
    let lastPointerType = 'mouse';
    let touchY: number | null = null;
    let hovered = -1;
    let flight: Flight | null = null;
    let navigated = false;
    let time = 0;
    let last = performance.now();
    let raf = 0;
    const highlight = sitePages.map(() => 0);
    const hits: (RingHit | null)[] = sitePages.map(() => null);

    // Character widths at 100px, so labels can be bent along their ring at any size.
    const measureLabels = () => {
      ctx.font = LABEL_MEASURE_FONT;
      return labelChars.map((chars) => chars.map((ch) => ctx.measureText(ch).width));
    };
    let charWidths = measureLabels();
    document.fonts?.load(LABEL_MEASURE_FONT).then(() => {
      if (!disposed) charWidths = measureLabels();
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      w = parent.clientWidth;
      h = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);
    resize();

    const hitTest = (x: number, y: number, slop: number) => {
      let best = -1;
      let bestScore = Infinity;
      hits.forEach((hit, index) => {
        if (!hit || hit.alpha < 0.2) return;
        const dx = x - hit.x;
        const dy = y - hit.y;
        const dist = Math.hypot(dx, dy);
        let angleFromTop = Math.abs(Math.atan2(dy, dx) + Math.PI / 2);
        if (angleFromTop > Math.PI) angleFromTop = Math.PI * 2 - angleFromTop;

        let score = Infinity;
        const onLabel =
          hit.labelHalfAngle > 0 &&
          angleFromTop <= hit.labelHalfAngle + 0.06 &&
          Math.abs(dist - hit.labelRadius) <= hit.labelSize * 0.8 * slop;
        if (onLabel) {
          score = Math.abs(dist - hit.labelRadius) - 1000; // labels win over bare ring lines
        } else {
          const offRing = Math.abs(dist - hit.r);
          if (offRing <= clamp(hit.r * 0.035, 5, 14) * slop) score = offRing;
        }
        if (score < bestScore) {
          bestScore = score;
          best = index;
        }
      });
      return best;
    };

    flyRef.current = (path) => {
      const index = sitePages.findIndex((page) => page.path === path);
      if (index < 0) return false;
      if (flight) return true;
      let depth = loopDepth(ringZ(index), camZ);
      // A ring that is already sliding past the camera: fly to its next loop instead.
      if (depth < 0.55) depth += PERIOD;
      flight = {
        index,
        path,
        fromZ: camZ,
        targetZ: camZ + depth,
        start: time,
        duration: reduceMotion ? 0.35 : FLY_SECONDS,
      };
      hovered = index;
      velocity = 0;
      canvas.style.cursor = '';
      onFlyStartRef.current?.(path);
      return true;
    };

    const drawLabel = (index: number, cx: number, cy: number, radius: number, size: number, color: string) => {
      const widths = charWidths[index];
      const chars = labelChars[index];
      const scale = size / 100;
      const gap = LETTER_SPACING * size;
      const total = widths.reduce((sum, width) => sum + width * scale, 0) + gap * (chars.length - 1);
      const halfAngle = total / (2 * radius);
      let along = 0;
      ctx.font = `600 ${size}px ${LABEL_FONT_FAMILY}`;
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      chars.forEach((ch, i) => {
        const charWidth = widths[i] * scale;
        const angle = -Math.PI / 2 - halfAngle + (along + charWidth / 2) / radius;
        along += charWidth + gap;
        const cos = Math.cos(angle + Math.PI / 2);
        const sin = Math.sin(angle + Math.PI / 2);
        ctx.setTransform(dpr * cos, dpr * sin, -dpr * sin, dpr * cos, dpr * (cx + radius * Math.cos(angle)), dpr * (cy + radius * Math.sin(angle)));
        ctx.fillText(ch, 0, 0);
      });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return halfAngle;
    };

    const draw = (flightProgress: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);

      const wide = w >= 1024;
      const S = Math.min(h * 0.46, w * 0.6);
      const vpx = wide ? w * 0.6 : w * 0.5;
      const vpy = wide ? h * 0.54 : h * 0.42;
      const camX = curveX(camZ) + parallaxX;
      const camY = curveY(camZ) + parallaxY;
      const screenX = (worldX: number, d: number) => vpx + (worldX - camX) * (S / d);
      const screenY = (worldY: number, d: number) => vpy + (worldY - camY) * (S / d);

      // Spokes: lines running along the tunnel wall, twisting slightly with depth.
      ctx.lineWidth = 1;
      ctx.strokeStyle = rgba(INK, 0.07);
      ctx.beginPath();
      for (let k = 0; k < SPOKES; k++) {
        for (let j = 0; j < SPOKE_SAMPLES; j++) {
          const u = j / (SPOKE_SAMPLES - 1);
          const d = 1 / (1 / 0.12 + (1 / FAR - 1 / 0.12) * u);
          const z = camZ + d;
          const theta = (k / SPOKES) * Math.PI * 2 + TWIST * z;
          const x = screenX(curveX(z) + Math.cos(theta), d);
          const y = screenY(curveY(z) + Math.sin(theta), d);
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Thin grid rings between the page rings.
      for (let k = 0; k < sitePages.length * GRID_PER_SPACING; k++) {
        if (k % GRID_PER_SPACING === 0) continue;
        const d = loopDepth(FIRST_RING + (k * SPACING) / GRID_PER_SPACING, camZ);
        const alpha = 0.11 * edgeFade(d) * fog(d);
        if (alpha < 0.004) continue;
        const z = camZ + d;
        ctx.strokeStyle = rgba(INK, alpha);
        ctx.beginPath();
        ctx.arc(screenX(curveX(z), d), screenY(curveY(z), d), S / d, 0, Math.PI * 2);
        ctx.stroke();
      }

      // The light at the end of the tunnel. It swells as you fly into a ring.
      const glowX = screenX(curveX(camZ + FAR), FAR);
      const glowY = screenY(curveY(camZ + FAR), FAR);
      const glowR = S * 0.15 * (1 + 0.025 * Math.sin(time * 1.3)) * (1 + 7 * Math.pow(flightProgress, 3));
      const halo = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowR * 3.2);
      halo.addColorStop(0, rgba(INK, 0.12));
      halo.addColorStop(1, rgba(INK, 0));
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(glowX, glowY, glowR * 3.2, 0, Math.PI * 2);
      ctx.fill();
      const core = ctx.createRadialGradient(glowX - glowR * 0.2, glowY - glowR * 0.25, glowR * 0.05, glowX, glowY, glowR);
      core.addColorStop(0, 'rgba(252,250,245,1)');
      core.addColorStop(0.55, 'rgba(243,238,228,0.97)');
      core.addColorStop(0.72, 'rgba(232,225,210,0.8)');
      core.addColorStop(0.86, 'rgba(225,216,198,0.3)');
      core.addColorStop(1, 'rgba(225,216,198,0)');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(glowX, glowY, glowR, 0, Math.PI * 2);
      ctx.fill();

      // Page rings, drawn far to near so closer labels sit on top.
      const rings = sitePages.map((_, index) => {
        const isTarget = flight?.index === index;
        const d = isTarget && flight ? flight.targetZ - camZ : loopDepth(ringZ(index), camZ);
        const alpha = isTarget ? fog(d) * (1 - smoothstep(FAR - 0.3, FAR, d)) : edgeFade(d) * fog(d);
        return { index, d, alpha };
      });
      rings.sort((a, b) => b.d - a.d);

      const maxRadius = Math.hypot(w, h) * 3;
      for (const { index, d, alpha } of rings) {
        const r = S / Math.max(d, 0.0001);
        if (d <= 0.02 || alpha < 0.01 || r > maxRadius) {
          hits[index] = null;
          continue;
        }
        const z = camZ + d;
        const x = screenX(curveX(z), d);
        const y = screenY(curveY(z), d);
        const lit = highlight[index];
        const color = mix(INK, ACCENT, lit);

        if (lit > 0.01) {
          ctx.shadowColor = rgba(ACCENT, 0.6 * lit * alpha);
          ctx.shadowBlur = 14 * lit;
        }
        ctx.lineWidth = clamp(2.2 / Math.sqrt(d), 1, 3) + lit * 0.6;
        ctx.strokeStyle = rgba(color, 0.82 * alpha);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(color, 0.26 * alpha);
        ctx.beginPath();
        ctx.arc(x, y, r * 1.025, 0, Math.PI * 2);
        ctx.stroke();

        const labelSize = (S * 0.075) / d;
        const labelRadius = r - labelSize * 0.95;
        let labelHalfAngle = 0;
        if (labelSize >= 5 && labelRadius > labelSize * 2) {
          labelHalfAngle = drawLabel(index, x, y, labelRadius, labelSize, rgba(color, (0.78 + 0.22 * lit) * alpha));
        }
        hits[index] = { x, y, r, labelRadius, labelSize, labelHalfAngle, alpha };
      }
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;

      let flightProgress = 0;
      if (flight) {
        flightProgress = clamp01((time - flight.start) / flight.duration);
        if (!reduceMotion) {
          camZ = flight.fromZ + (flight.targetZ - 0.08 - flight.fromZ) * easeInOutCubic(flightProgress);
        }
        overlay.style.opacity = String(reduceMotion ? flightProgress : smoothstep(0.55, 1, flightProgress));
        if (flightProgress >= 1 && !navigated) {
          navigated = true;
          navigateRef.current(flight.path, { state: { fromTunnel: true } });
        }
      } else {
        if (pointerInside) {
          const next = hitTest(pointerX, pointerY, 1);
          if (next !== hovered) {
            hovered = next;
            canvas.style.cursor = next >= 0 ? 'pointer' : '';
          }
        }
        // Slow almost to a stop while a ring is under the cursor, so it is easy to click.
        speedScale += ((hovered >= 0 ? 0.15 : 1) - speedScale) * (1 - Math.exp(-dt * 4));
        velocity *= Math.exp(-dt * 2.5);
        camZ += ((reduceMotion ? 0 : DRIFT * speedScale) + velocity) * dt;
      }

      if (!reduceMotion) {
        const ease = 1 - Math.exp(-dt * 3);
        parallaxX += (mouseX * 0.14 - parallaxX) * ease;
        parallaxY += (mouseY * 0.09 - parallaxY) * ease;
      }
      const lightEase = 1 - Math.exp(-dt * 10);
      highlight.forEach((value, index) => {
        highlight[index] = value + ((index === hovered ? 1 : 0) - value) * lightEase;
      });

      draw(flightProgress);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const localPoint = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top, rect };
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const { x, y, rect } = localPoint(event.clientX, event.clientY);
      mouseX = clamp((x / rect.width) * 2 - 1, -1, 1);
      mouseY = clamp((y / rect.height) * 2 - 1, -1, 1);
      pointerInside = event.target === canvas;
      pointerX = x;
      pointerY = y;
      if (!pointerInside && hovered >= 0 && !flight) {
        hovered = -1;
        canvas.style.cursor = '';
      }
    };
    const onPointerLeave = () => {
      pointerInside = false;
      if (!flight) {
        hovered = -1;
        canvas.style.cursor = '';
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      lastPointerType = event.pointerType;
    };
    const onClick = (event: MouseEvent) => {
      if (flight) return;
      const { x, y } = localPoint(event.clientX, event.clientY);
      const index = hitTest(x, y, lastPointerType === 'mouse' ? 1 : 1.8);
      if (index >= 0) flyRef.current(sitePages[index].path);
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return; // pinch-zoom
      event.preventDefault();
      if (flight) return;
      const pixels = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * h : event.deltaY;
      velocity = clamp(velocity + pixels * 0.0035, -2.5, 2.5);
    };
    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY;
      if (y === undefined || touchY === null || flight) return;
      velocity = clamp(velocity + (touchY - y) * 0.004, -2.5, 2.5);
      touchY = y;
    };

    window.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      flyRef.current = () => false;
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none select-none"
        style={{ background: BG }}
        aria-hidden="true"
      />
      {/* Whites the screen out as you fly through a ring; sits above the intro text. Root fades the light away once the page arrives. */}
      <div ref={overlayRef} className="pointer-events-none absolute inset-0 z-20 opacity-0" style={{ background: LIGHT }} aria-hidden="true" />
    </>
  );
});

export default Tunnel;
