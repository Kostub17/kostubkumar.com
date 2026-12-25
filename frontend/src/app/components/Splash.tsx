import { useEffect } from 'react';
import { motion } from 'motion/react';

interface SplashProps {
  onComplete: () => void;
}

export default function Splash({ onComplete }: SplashProps) {
  useEffect(() => {
    const timeout = window.setTimeout(onComplete, 1800);
    return () => window.clearTimeout(timeout);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#24231f] text-[#f3efe7]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="absolute -right-28 -top-32 h-[min(70vw,560px)] w-[min(70vw,560px)] rounded-full border border-white/10" />
      <div className="absolute -right-12 -top-16 h-[min(48vw,380px)] w-[min(48vw,380px)] rounded-full border border-white/10" />
      <div className="absolute -left-36 -bottom-48 h-[min(64vw,500px)] w-[min(64vw,500px)] rounded-full border border-white/10" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <motion.div
          className="mb-7 flex h-[68px] w-[68px] items-center justify-center rounded-[22px] bg-[#f3efe7] text-lg font-semibold tracking-[-.06em] text-[#24231f] shadow-[0_0_40px_rgba(243,239,231,.12)]"
          initial={{ opacity: 0, y: 12, rotate: -8, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          KK
        </motion.div>

        <motion.h1
          className="text-[clamp(2.5rem,8vw,5.25rem)] font-semibold leading-none tracking-[-.075em]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
        >
          Kostub <span className="font-normal text-[#d4805f]">Kumar</span>
        </motion.h1>

        <motion.div
          className="mt-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.2em] text-[#a59e90]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.32 }}
        >
          <span className="h-px w-8 bg-white/20" />
          Data science · Finance
          <span className="h-px w-8 bg-white/20" />
        </motion.div>

        <motion.div
          className="mt-10 h-1 w-28 overflow-hidden rounded-full bg-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          aria-hidden="true"
        >
          <motion.div
            className="h-full origin-left rounded-full bg-[#d4805f]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.15, delay: 0.4, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
