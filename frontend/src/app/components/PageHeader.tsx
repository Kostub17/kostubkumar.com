import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'motion/react';

const RING_SECONDS = 9;

/** A small CSS echo of the home-page tunnel: rings flowing outward from a glowing orb. */
export function TunnelRings({ className = '', rings = 7, orb = true }: { className?: string; rings?: number; orb?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <div className="tunnel-spokes absolute inset-0 rounded-full" />
      {Array.from({ length: rings }, (_, i) => (
        <span
          key={i}
          className="tunnel-ring"
          // --ring-scale is the resting layout used when motion is reduced.
          style={{ '--ring-scale': String(1 / (1 + i * 0.75)), animationDelay: `${(-i * RING_SECONDS) / rings}s` } as CSSProperties}
        />
      ))}
      {orb && <span className="tunnel-orb" />}
    </div>
  );
}

export function HeaderChip({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-4 py-2">{children}</span>;
}

interface PageHeaderProps {
  title: string;
  subtitle: ReactNode;
  children?: ReactNode;
}

export default function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <motion.header
      className="relative mb-16 overflow-hidden rounded-[32px] border border-white/10 bg-[#2a2823] px-7 py-10 sm:px-12 sm:py-14"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <TunnelRings className="-right-24 -top-32 h-[300px] w-[300px] sm:-right-16 sm:top-1/2 sm:h-[440px] sm:w-[440px] sm:-translate-y-1/2 lg:right-4" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2a2823] from-35% via-[#2a2823]/70 via-50% to-transparent to-65%" />
      <div className="relative max-w-3xl">
        <h1 className="text-[48px] font-semibold leading-[.98] tracking-[-.06em] text-[#f3efe7] sm:text-[70px]">
          {title}
          <span className="text-[#d4805f]">.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-7 text-[#bdb5a6] sm:text-[18px]">{subtitle}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3 text-[12px] font-medium text-[#a59e90]">{children}</div>}
      </div>
    </motion.header>
  );
}
