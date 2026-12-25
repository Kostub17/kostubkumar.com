import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useState, useEffect, useRef, useCallback, useMemo, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sitePages, type RootOutletContext, type TunnelFly } from '../navigation';

export default function Root() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  // Set by the tunnel when it navigates, so the page can fade in out of the light.
  const arrivedFromTunnel = (location.state as { fromTunnel?: boolean } | null)?.fromTunnel === true;

  const tunnelFly = useRef<TunnelFly | null>(null);
  const setTunnelFly = useCallback((fly: TunnelFly | null) => {
    tunnelFly.current = fly;
  }, []);
  const outletContext = useMemo<RootOutletContext>(() => ({ setTunnelFly }), [setTunnelFly]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Clear the flag straight away: the flash then fades out, and a reload won't replay it.
  useEffect(() => {
    if (arrivedFromTunnel) {
      navigate(`${location.pathname}${location.search}${location.hash}`, { replace: true, state: null });
    }
  }, [arrivedFromTunnel, location.pathname, location.search, location.hash, navigate]);

  const isActive = (path: string) => location.pathname.startsWith(path);

  // On the home page, menu links fly through the tunnel instead of jumping straight to the page.
  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!isHome || !tunnelFly.current) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (tunnelFly.current(path)) {
      event.preventDefault();
      setMobileMenuOpen(false);
    }
  };

  const headerSurface = isHome
    ? 'bg-transparent border-transparent'
    : scrolled
      ? 'bg-[#24231f]/90 border-white/10 shadow-[0_8px_30px_rgba(0,0,0,.25)] backdrop-blur-xl'
      : 'bg-[#24231f]/80 border-transparent backdrop-blur-md';

  return (
    <div className="min-h-screen flex flex-col bg-[#24231f] text-[#f3efe7]">
      <AnimatePresence>
        {arrivedFromTunnel && (
          <motion.div
            key="tunnel-arrival"
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[60] bg-[#f3efe7]"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${headerSurface}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55 }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className={`relative flex items-center justify-between transition-all duration-300 ${scrolled && !isHome ? 'h-[72px]' : 'h-[84px]'}`}>
            <Link to="/" className="flex items-center gap-3 group" aria-label="Go to home">
              <div className="h-10 w-10 rounded-[14px] bg-[#f3efe7] text-[#24231f] flex items-center justify-center text-[13px] font-semibold tracking-[-.06em] transition-transform group-hover:-rotate-3">KK</div>
              <div className="hidden sm:block leading-tight">
                <div className="text-[15px] font-semibold tracking-[-.045em]">Kostub <span className="font-normal text-[#bdb5a6]">Kumar</span></div>
                <div className="text-[10px] font-semibold uppercase tracking-[.14em] mt-1 text-[#a59e90]">Data science · Finance</div>
              </div>
            </Link>

            <nav className="hidden lg:flex h-full items-center gap-7" aria-label="Main navigation">
              {sitePages.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(event) => handleNavClick(event, link.path)}
                  className={`relative flex h-full items-center text-[13px] font-medium transition-colors ${isActive(link.path) ? 'text-[#f3efe7]' : 'text-[#cfc7b8] hover:text-[#f3efe7]'}`}
                >
                  {isActive(link.path) && (
                    <motion.span layoutId="nav-indicator" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4805f]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-11 w-11 flex items-center justify-center text-[#f3efe7] hover:text-[#d4805f] transition-colors"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="lg:hidden border-t border-white/10 bg-[#2c2a25]/95 backdrop-blur-xl px-5 sm:px-8 py-3"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
            >
              {sitePages.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(event) => handleNavClick(event, link.path)}
                  className={`flex items-center justify-between border-b border-white/10 px-2 py-3.5 text-sm last:border-b-0 ${isActive(link.path) ? 'font-semibold text-[#d4805f]' : 'text-[#cfc7b8] hover:text-[#f3efe7]'}`}
                >
                  {link.label}{isActive(link.path) && <span className="h-1.5 w-1.5 rounded-full bg-[#d4805f]" />}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className={isHome ? 'flex-1' : 'flex-1 pt-[100px]'}><Outlet context={outletContext} /></main>

      {!isHome && (
        <footer className="border-t border-white/10 mt-16">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#8a8377]">
            <p>© {new Date().getFullYear()} Kostub Kumar</p>
            <p>Built with curiosity in Boston.</p>
          </div>
        </footer>
      )}
    </div>
  );
}
