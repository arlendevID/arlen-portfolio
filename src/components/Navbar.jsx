import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MOTION_EASE } from '../utils/motion';

export default function Navbar({ navigation, activeId, activeTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isLight = activeTheme === 'light';

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      data-theme={isLight ? 'light' : 'dark'}
      className={`sticky top-0 z-50 border-b transition-colors duration-150 ${
        isLight
          ? 'bg-[#F5F5F2] border-[#252A30]/10 text-[#252A30]'
          : 'bg-[#101318] border-[#303844] text-[#F3F5F7]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 sm:px-8">
        <a
          href="#beranda"
          onClick={handleNavClick}
          className={`flex items-center gap-1.5 text-[16px] font-semibold tracking-[-0.01em] transition-colors duration-150 ${
            isLight ? 'text-[#252A30]' : 'text-[#F3F5F7]'
          }`}
        >
          <span>ARLEN</span>
          <span className={isLight ? 'text-[#075985]' : 'text-[#38BDF8]'}>.DEV</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
          {navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative flex h-9 items-center rounded-[8px] px-3 text-[14px] transition-colors duration-150 ${
                  isActive
                    ? isLight
                      ? 'bg-[#ECEEEB] text-[#075985] font-medium'
                      : 'bg-[#171C23] text-[#38BDF8] font-medium'
                    : isLight
                      ? 'text-[#606B76] hover:text-[#252A30] hover:bg-[#ECEEEB]/60'
                      : 'text-[#A9B2BE] hover:text-[#F3F5F7] hover:bg-[#171C23]/70'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href="#kontak"
            className={`inline-flex h-9 items-center gap-2 rounded-[8px] px-4 text-[14px] font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
              isLight
                ? 'bg-[#075985] text-[#FFFFFF] hover:bg-[#064A6E]'
                : 'bg-[#F3F5F7] text-[#101318] hover:bg-[#E2E7EC]'
            }`}
          >
            <span>Hubungi Saya</span>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-[8px] border transition-colors duration-150 lg:hidden ${
            isLight
              ? 'border-[#252A30]/12 bg-[#FFFFFF] text-[#252A30] hover:bg-[#ECEEEB]'
              : 'border-[#303844] bg-[#171C23] text-[#F3F5F7] hover:bg-[#1D242E]'
          }`}
        >
          {mobileOpen ? (
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: MOTION_EASE }}
            className={`border-t lg:hidden ${
              isLight
                ? 'border-[#252A30]/10 bg-[#F5F5F2]'
                : 'border-[#303844] bg-[#101318]'
            }`}
          >
            <nav
              aria-label="Navigasi seluler"
              className="mx-auto flex max-w-[1280px] flex-col gap-1 px-6 py-4 sm:px-8"
            >
              {navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex h-10 items-center justify-between rounded-[8px] px-3 text-[14px] transition-colors duration-150 ${
                      isActive
                        ? isLight
                          ? 'bg-[#ECEEEB] text-[#075985] font-medium'
                          : 'bg-[#171C23] text-[#38BDF8] font-medium'
                        : isLight
                          ? 'text-[#606B76] hover:bg-[#ECEEEB]/60 hover:text-[#252A30]'
                          : 'text-[#A9B2BE] hover:bg-[#171C23] hover:text-[#F3F5F7]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <div
                className={`mt-2 border-t pt-3 ${
                  isLight ? 'border-[#252A30]/10' : 'border-[#303844]'
                }`}
              >
                <a
                  href="#kontak"
                  onClick={handleNavClick}
                  className={`flex h-10 w-full items-center justify-center gap-2 rounded-[8px] px-4 text-[14px] font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
                    isLight
                      ? 'bg-[#075985] text-[#FFFFFF] hover:bg-[#064A6E]'
                      : 'bg-[#F3F5F7] text-[#101318] hover:bg-[#E2E7EC]'
                  }`}
                >
                  <span>Hubungi Saya</span>
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
