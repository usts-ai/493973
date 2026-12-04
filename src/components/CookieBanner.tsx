import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:bottom-6 z-[60] sm:max-w-md"
        >
          <div className="rounded-2xl bg-[#0a0a0a] text-white p-5 shadow-2xl border border-white/10">
            <p className="font-display font-semibold text-base mb-2">
              Respect de votre vie privée
            </p>
            <p className="font-body text-xs text-white/65 leading-relaxed mb-4">
              Nous utilisons des cookies pour mesurer l&apos;audience (GA4),
              suivre les conversions et améliorer votre expérience, conformément
              aux recommandations CNIL.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={() => setVisible(false)}
                className="font-body text-sm font-semibold px-4 py-2.5 rounded-full bg-[#E60023] text-white hover:bg-[#c4001c] transition-colors"
              >
                Tout accepter
              </button>
              <button
                type="button"
                onClick={() => setVisible(false)}
                className="font-body text-sm font-semibold px-4 py-2.5 rounded-full border border-white/25 text-white/80 hover:text-white transition-colors"
              >
                Refuser
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
