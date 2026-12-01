import { Outlet, Link, useLocation } from 'react-router';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Root() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/experience', label: 'Experience' },
    { path: '/education', label: 'Education' },
    { path: '/projects', label: 'Projects' },
    { path: '/side-quests', label: 'Side quests' },
  ];

  const isActive = (path: string) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen flex flex-col bg-[#f3efe7] text-[#24231f]">
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${scrolled ? 'bg-[#f8f5ef]/95 border-[#ded7c9] shadow-[0_8px_30px_rgba(56,48,38,.06)] backdrop-blur-xl' : 'bg-[#f3efe7]/90 border-transparent backdrop-blur-md'}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55 }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className={`relative flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-[72px]' : 'h-[84px]'}`}>
            <Link to="/" className="flex items-center gap-3 group" aria-label="Go to home">
              <div className="h-10 w-10 rounded-[14px] bg-[#24231f] text-[#f8f5ef] flex items-center justify-center text-[13px] font-semibold tracking-[-.06em] transition-transform group-hover:-rotate-3">KK</div>
              <div className="hidden sm:block leading-tight">
                <div className="text-[15px] font-semibold tracking-[-.045em]">Kostub <span className="font-normal text-[#777268]">Kumar</span></div>
                <div className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#8a8377] mt-1">Data science · Finance</div>
              </div>
            </Link>

            <nav className="hidden lg:flex h-full items-center gap-7 absolute left-1/2 -translate-x-1/2" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative flex h-full items-center text-[13px] font-medium transition-colors ${isActive(link.path) ? 'text-[#24231f]' : 'text-[#777268] hover:text-[#24231f]'}`}
                >
                  {isActive(link.path) && (
                    <motion.span layoutId="nav-indicator" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#b75f45]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>

            <Link to="/contact" className="hidden sm:flex items-center gap-2 py-2 text-[13px] font-semibold text-[#b75f45] hover:text-[#8f452f] transition-colors">
              Let's talk
              <ArrowUpRight size={16} />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-11 w-11 flex items-center justify-center text-[#24231f] hover:text-[#b75f45] transition-colors"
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
              className="lg:hidden border-t border-[#ded7c9] bg-[#f8f5ef] px-5 sm:px-8 py-3"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
            >
              {[...navLinks, { path: '/contact', label: 'Contact' }].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center justify-between border-b border-[#e7e1d7] px-2 py-3.5 text-sm last:border-b-0 ${isActive(link.path) ? 'font-semibold text-[#b75f45]' : 'text-[#656159] hover:text-[#24231f]'}`}
                >
                  {link.label}{isActive(link.path) && <span className="h-1.5 w-1.5 rounded-full bg-[#b75f45]" />}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className="flex-1 pt-[100px]"><Outlet /></main>

      <footer className="border-t border-[#dad4c7] mt-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#777268]">
          <p>© {new Date().getFullYear()} Kostub Kumar</p>
          <p>Built with curiosity in Boston.</p>
        </div>
      </footer>
    </div>
  );
}
