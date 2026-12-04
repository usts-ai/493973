import React from 'react';
import { motion } from 'framer-motion';
import { atelierImage, lots } from '../data/mockData';

const Atelier: React.FC = () => {
  return (
    <section id="atelier" className="relative py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] aspect-[4/5] sm:aspect-[5/6]">
              <img
                src={atelierImage}
                alt="Atelier floral à Nancy"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#E60023]/25 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="absolute -bottom-5 -right-2 sm:right-6 bg-black text-white px-5 py-4 rounded-2xl shadow-xl max-w-[220px]"
            >
              <p className="font-display text-3xl font-bold text-[#E60023]">9.1</p>
              <p className="font-body text-xs text-white/70 mt-1">
                Migration PrestaShop fluide, hors périodes de fêtes
              </p>
            </motion.div>
          </motion.div>

          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-body text-[#E60023] text-xs tracking-[0.3em] uppercase mb-3"
            >
              Modernisation boutique
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl sm:text-5xl font-bold text-black leading-tight mb-5"
            >
              Une expérience digne des plus beaux sites floraux
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-body text-black/60 text-sm sm:text-base leading-relaxed mb-10 max-w-lg"
            >
              Paiement fiable, serveur rapide, créneaux par commune et SEO
              conforme — quatre lots pour une boutique PrestaShop à la hauteur
              de votre savoir-faire.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {lots.map((lot, i) => (
                <motion.div
                  key={lot.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-2xl border border-black/10 bg-[#FFF5F7] hover:border-[#E60023]/40 transition-colors"
                >
                  <span className="font-display text-2xl font-bold text-[#E60023]/40">
                    {lot.num}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-black mt-1 mb-2">
                    {lot.titre}
                  </h3>
                  <p className="font-body text-sm text-black/55 leading-relaxed">
                    {lot.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Atelier;
