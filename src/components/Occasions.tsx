import React from 'react';
import { motion } from 'framer-motion';
import { occasions } from '../data/mockData';

const Occasions: React.FC = () => {
  return (
    <section id="occasions" className="relative py-20 sm:py-28 bg-[#FFF5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 max-w-2xl"
        >
          <p className="font-body text-[#E60023] text-xs tracking-[0.3em] uppercase mb-3">
            Moments précieux
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-black leading-tight">
            Des fleurs pour chaque émotion
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {occasions.map((o, i) => (
            <motion.a
              key={o.titre}
              href="#collections"
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative block overflow-hidden rounded-[1.75rem] aspect-[3/4] sm:aspect-[4/5]"
            >
              <img
                src={o.image}
                alt={o.titre}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                  {o.titre}
                </h3>
                <p className="font-body text-sm text-white/75 mb-4">{o.desc}</p>
                <span className="inline-flex font-body text-xs tracking-wider uppercase text-[#FFC0CB] group-hover:text-white transition-colors">
                  Voir la sélection →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Occasions;
