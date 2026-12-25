import { Outlet, Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useState, useEffect, useRef, useCallback, useMemo, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sitePages, type RootOutletContext, type TunnelFly } from '../navigation';

const lightTheme = {
  shell: 'bg-[#f3efe7] text-[#24231f]',
  header: 'bg-[#f3efe7]/90 border-transparent backdrop-blur-md',
  headerScrolled: 'bg-[#f8f5ef]/95 border-[#ded7c9] shadow-[0_8px_30px_rgba(56,48,38,.06)] backdrop-blur-xl',
  badge: 'bg-[#24231f] text-[#f8f5ef]',
  surname: 'text-[#777268]',
  tagline: 'text-[#8a8377]',
  link: 'text-[#777268] hover:text-[#24231f]',
  linkActive: 'text-[#24231f]',
  menuButton: 'text-[#24231f] hover:text-[#b75f45]',
  menuPanel: 'border-[#ded7c9] bg-[#f8f5ef]',
  menuItem: 'border-[#e7e1d7] text-[#656159] hover:text-[#24231f]',
  menuItemActive: 'border-[#e7e1d7] font-semibold text-[#b75f45]',
};

// The home page is the dark tunnel, so the header floats over it in light ink.
const tunnelTheme: typeof lightTheme = {
  shell: 'bg-[#24231f] text-[#f3efe7]',
  header: 'bg-transparent border-transparent',
  headerScrolled: 'bg-transparent border-transparent',
  badge: 'bg-[#f3efe7] text-[#24231f]',
  surname: 'text-[#bdb5a6]',
  tagline: 'text-[#a59e90]',
  link: 'text-[#cfc7b8] hover:text-[#f3efe7]',
  linkActive: 'text-[#f3efe7]',
  menuButton: 'text-[#f3efe7] hover:text-[#d4805f]',
  menuPanel: 'border-white/10 bg-[#2c2a25]/95 backdrop-blur-xl',
  menuItem: 'border-white/10 text-[#cfc7b8] hover:text-[#f3efe7]',
  menuItemActive: 'border-white/10 font-semibold text-[#d4805f]',
};

export default function Root() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const theme = isHome ? tunnelTheme : lightTheme;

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

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${theme.shell}`}>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${scrolled ? theme.headerScrolled : theme.header}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55 }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className={`relative flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-[72px]' : 'h-[84px]'}`}>
            <Link to="/" className="flex items-center gap-3 group" aria-label="Go to home">
              <div className={`h-10 w-10 rounded-[14px] flex items-center justify-center text-[13px] font-semibold tracking-[-.06em] transition-transform group-hover:-rotate-3 ${theme.badge}`}>KK</div>
              <div className="hidden sm:block leading-tight">
                <div className="text-[15px] font-semibold tracking-[-.045em]">Kostub <span className={`font-normal ${theme.surname}`}>Kumar</span></div>
                <div className={`text-[10px] font-semibold uppercase tracking-[.14em] mt-1 ${theme.tagline}`}>Data science · Finance</div>
              </div>
            </Link>

            <nav className="hidden lg:flex h-full items-center gap-7" aria-label="Main navigation">
              {sitePages.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(event) => handleNavClick(event, link.path)}
                  className={`relative flex h-full items-center text-[13px] font-medium transition-colors ${isActive(link.path) ? theme.linkActive : theme.link}`}
                >
                  {isActive(link.path) && (
                    <motion.span layoutId="nav-indicator" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#b75f45]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden h-11 w-11 flex items-center justify-center transition-colors ${theme.menuButton}`}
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
              className={`lg:hidden border-t px-5 sm:px-8 py-3 ${theme.menuPanel}`}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
            >
              {sitePages.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(event) => handleNavClick(event, link.path)}
                  className={`flex items-center justify-between border-b px-2 py-3.5 text-sm last:border-b-0 ${isActive(link.path) ? theme.menuItemActive : theme.menuItem}`}
                >
                  {link.label}{isActive(link.path) && <span className="h-1.5 w-1.5 rounded-full bg-[#b75f45]" />}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className={isHome ? 'flex-1' : 'flex-1 pt-[100px]'}><Outlet context={outletContext} /></main>

      {!isHome && (
        <footer className="border-t border-[#dad4c7] mt-16">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#777268]">
            <p>© {new Date().getFullYear()} Kostub Kumar</p>
            <p>Built with curiosity in Boston.</p>
          </div>
        </footer>
      )}
    </div>
  );
}
