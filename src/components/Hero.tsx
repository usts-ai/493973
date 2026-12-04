import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { boutique, heroImage } from '../data/mockData';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 180]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.35]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const title = boutique.nom.split(' ');

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-black"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={heroImage}
          alt="Bouquet de fleurs artisanales"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-[#E60023]/15" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24 pt-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-body text-[#FFC0CB] text-xs sm:text-sm tracking-[0.35em] uppercase mb-5"
        >
          Fleuriste · Nancy
        </motion.p>

        <h1 className="font-display font-bold text-white leading-[0.95] text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-6">
          {title.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 60 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {word}
              {i < title.length - 1 ? '\u00A0' : ''}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="font-body text-white/80 text-base sm:text-lg max-w-xl mb-8 leading-relaxed"
        >
          {boutique.slogan}. Une boutique modernisée pour commander, choisir
          votre commune et réserver un créneau de livraison en toute fluidité.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <motion.a
            href="#collections"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex justify-center items-center px-7 py-3.5 rounded-full bg-[#E60023] text-white font-body font-semibold text-sm sm:text-base hover:bg-[#c4001c] transition-colors"
          >
            Découvrir les bouquets
          </motion.a>
          <motion.a
            href="#livraison"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex justify-center items-center px-7 py-3.5 rounded-full border border-white/40 text-white font-body font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors"
          >
            Estimer ma livraison
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-white/50">
          Défiler
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-px h-8 bg-gradient-to-b from-[#FFC0CB] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
