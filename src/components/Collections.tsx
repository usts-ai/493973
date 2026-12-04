import React from 'react';
import { motion } from 'framer-motion';
import { produits } from '../data/mockData';

const Collections: React.FC = () => {
  return (
    <section id="collections" className="relative py-20 sm:py-28 bg-[#FFF5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-body text-[#E60023] text-xs tracking-[0.3em] uppercase mb-3"
            >
              Sélection du moment
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="font-display text-3xl sm:text-5xl font-bold text-black leading-tight"
            >
              Bouquets qui font
              <br className="hidden sm:block" /> battre le cœur
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-body text-black/55 max-w-sm text-sm sm:text-base"
          >
            Compositions fraîches, préparées à Nancy et livrées selon votre
            créneau dans le Grand Nancy.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {produits.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.55 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5] bg-black/5">
                <img
                  src={p.image}
                  alt={p.nom}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <span className="absolute top-4 left-4 font-body text-[11px] tracking-wider uppercase px-3 py-1 rounded-full bg-white/90 text-black">
                  {p.categorie}
                </span>
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-1">
                    {p.nom}
                  </h3>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-body text-[#FFC0CB] text-lg">
                      {p.prix} €
                    </p>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.96 }}
                      className="font-body text-xs sm:text-sm font-semibold px-4 py-2 rounded-full bg-[#E60023] text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Ajouter
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
