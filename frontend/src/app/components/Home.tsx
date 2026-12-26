import { useCallback, useEffect, useRef, useState } from 'react';
import { useOutletContext } from 'react-router';
import { motion } from 'motion/react';
import { Target } from 'lucide-react';
import Tunnel, { type TunnelHandle } from './Tunnel';
import type { RootOutletContext } from '../navigation';

export default function Home() {
  const tunnelRef = useRef<TunnelHandle>(null);
  const { setTunnelFly } = useOutletContext<RootOutletContext>();
  const [leaving, setLeaving] = useState(false);

  // While Home is showing, the header links fly through the tunnel too.
  useEffect(() => {
    setTunnelFly((path) => tunnelRef.current?.flyTo(path) ?? false);
    return () => setTunnelFly(null);
  }, [setTunnelFly]);

  const handleFlyStart = useCallback(() => setLeaving(true), []);

  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#24231f] text-[#f3efe7]">
      <Tunnel ref={tunnelRef} onFlyStart={handleFlyStart} />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_54%,transparent_40%,rgba(18,17,15,.5)_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#24231f]/85 via-[#24231f]/45 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-[#24231f]/80 via-[#24231f]/35 to-transparent" />

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
        initial={{ opacity: 0, y: 24 }}
        animate={leaving ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
        transition={{ duration: leaving ? 0.35 : 0.8, delay: leaving ? 0 : 0.2, ease: 'easeOut' }}
      >
        <div className="mx-auto max-w-[1380px] px-5 pb-10 sm:px-8 sm:pb-14 lg:pb-16">
          <h1 className="text-[clamp(3.1rem,7.4vw,6rem)] font-semibold leading-[.92] tracking-[-.07em]">Kostub Kumar</h1>
          <p className="mt-5 max-w-[540px] text-[16px] leading-relaxed text-[#e7e1d6] sm:text-[19px]">
            A Data Science and Finance student turning complex data into thoughtful products, research, and real-world decisions.
          </p>
          <p className="mt-6 flex items-center gap-2.5 text-[13px] text-[#bdb5a6] sm:text-[14px]">
            <Target size={17} className="shrink-0 text-[#d4805f]" aria-hidden="true" />
            Each ring ahead is a page. Pick one to fly there, or scroll to move through the tunnel.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
