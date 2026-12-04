import React from 'react';
import { motion } from 'framer-motion';
import { boutique, navLinks, socialLinks } from '../data/mockData';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#0a0a0a] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#E60023]/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-[#FF6F00]/25 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div>
            <h3 className="font-display text-2xl font-bold mb-3">{boutique.nom}</h3>
            <p className="font-body text-white/65 text-sm leading-relaxed mb-4">
              {boutique.slogan}. Boutique artisanale à Nancy, livraison soignée dans
              le Grand Nancy.
            </p>
            <p className="font-body text-sm text-white/50">{boutique.adresse}</p>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[#FFC0CB] mb-4">
              Explorer
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-white/70 hover:text-white transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="h-px w-0 bg-[#E60023] transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[#FFC0CB] mb-4">
              Contact
            </h4>
            <ul className="font-body text-sm text-white/70 space-y-2">
              <li>
                <a href={`tel:${boutique.telephone.replace(/\s/g, '')}`} className="hover:text-white transition-colors">
                  {boutique.telephone}
                </a>
              </li>
              <li>
                <a href={`mailto:${boutique.email}`} className="hover:text-white transition-colors">
                  {boutique.email}
                </a>
              </li>
              <li className="pt-2 text-white/50">
                Retrait : {boutique.retrait.join(' · ')}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[#FFC0CB] mb-4">
              Réseaux
            </h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="font-body text-sm px-4 py-2 rounded-full border border-white/20 text-white/80 hover:border-[#E60023] hover:text-white hover:bg-[#E60023]/15 transition-colors"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <p className="font-body text-xs text-white/40">
            © {new Date().getFullYear()} {boutique.nom} — Tous droits réservés
          </p>
          <div className="flex flex-wrap gap-4 font-body text-xs text-white/45">
            <a href="#mentions" className="hover:text-white transition-colors">
              Mentions légales
            </a>
            <a href="#cgv" className="hover:text-white transition-colors">
              CGV
            </a>
            <a href="#confidentialite" className="hover:text-white transition-colors">
              Confidentialité
            </a>
            <a href="#cookies" className="hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
