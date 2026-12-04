import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { boutique, navLinks } from '../data/mockData';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#top" className="relative group">
            <motion.span
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
              whileHover={{ scale: 1.02 }}
            >
              {boutique.nom}
            </motion.span>
            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#E60023] transition-all duration-300 group-hover:w-full" />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-body text-sm tracking-wide text-white/85 hover:text-white transition-colors group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#FFC0CB] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <motion.a
              href="#livraison"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="font-body text-sm font-semibold px-5 py-2.5 rounded-full bg-[#E60023] text-white hover:bg-[#c4001c] transition-colors"
            >
              Commander
            </motion.a>
          </nav>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a0a] border-t border-white/10 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-6 gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl text-white"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#livraison"
                onClick={() => setOpen(false)}
                className="mt-2 text-center font-body font-semibold px-5 py-3 rounded-full bg-[#E60023] text-white"
              >
                Commander
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
