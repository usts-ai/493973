import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { communes, creneaux } from '../data/mockData';

const DeliveryDemo: React.FC = () => {
  const [commune, setCommune] = useState(communes[0].nom);
  const [creneau, setCreneau] = useState(creneaux[0].id);
  const [panier] = useState(42);

  const selected = useMemo(
    () => communes.find((c) => c.nom === commune) ?? communes[0],
    [commune]
  );

  const reste = Math.max(0, selected.gratuit - panier);
  const livraisonOk = panier >= selected.min;
  const frais = panier >= selected.gratuit ? 0 : selected.frais;
  const slot = creneaux.find((c) => c.id === creneau) ?? creneaux[0];

  return (
    <section id="livraison" className="relative py-20 sm:py-28 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#E60023]/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF6F00]/15 blur-[90px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-body text-[#FFC0CB] text-xs tracking-[0.3em] uppercase mb-3"
            >
              Livraison intelligente
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl sm:text-5xl font-bold mb-5 leading-tight"
            >
              Votre commune,
              <span className="text-[#E60023]"> votre créneau</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-body text-white/65 text-sm sm:text-base leading-relaxed mb-8 max-w-md"
            >
              Sélectionnez votre commune, découvrez le tarif et réservez un
              créneau avec heure limite claire. Hors zone : retrait en boutique
              à Nancy ou Essey.
            </motion.p>

            <label className="block font-body text-xs tracking-wider uppercase text-white/50 mb-2">
              Commune de livraison
            </label>
            <div className="flex flex-wrap gap-2 mb-8">
              {communes.map((c) => (
                <motion.button
                  key={c.nom}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCommune(c.nom)}
                  className={`font-body text-sm px-4 py-2 rounded-full border transition-colors ${
                    commune === c.nom
                      ? 'bg-[#E60023] border-[#E60023] text-white'
                      : 'border-white/20 text-white/70 hover:border-white/50 hover:text-white'
                  }`}
                >
                  {c.nom}
                </motion.button>
              ))}
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setCommune('Hors zone')}
                className={`font-body text-sm px-4 py-2 rounded-full border transition-colors ${
                  commune === 'Hors zone'
                    ? 'bg-[#FF6F00] border-[#FF6F00] text-white'
                    : 'border-white/20 text-white/70 hover:border-white/50'
                }`}
              >
                Autre commune
              </motion.button>
            </div>

            {commune !== 'Hors zone' && (
              <>
                <label className="block font-body text-xs tracking-wider uppercase text-white/50 mb-2">
                  Créneau du jour
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {creneaux.map((c) => (
                    <motion.button
                      key={c.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCreneau(c.id)}
                      className={`text-left p-4 rounded-2xl border transition-colors ${
                        creneau === c.id
                          ? 'border-[#E60023] bg-[#E60023]/15'
                          : 'border-white/15 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <p className="font-display font-semibold text-base mb-1">{c.label}</p>
                      <p className="font-body text-xs text-white/50">{c.limite}</p>
                      <p className="font-body text-xs text-[#4CAF50] mt-2">
                        {c.dispo} places restantes
                      </p>
                    </motion.button>
                  ))}
                </div>
              </>
            )}
          </div>

          <motion.div
            layout
            className="relative rounded-[2rem] p-6 sm:p-8 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm"
          >
            <p className="font-body text-xs tracking-[0.25em] uppercase text-[#FFC0CB] mb-4">
              Récapitulatif live
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={commune + creneau}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {commune === 'Hors zone' ? (
                  <div>
                    <h3 className="font-display text-2xl font-bold mb-3">
                      Commune non livrée
                    </h3>
                    <p className="font-body text-white/70 text-sm leading-relaxed mb-6">
                      Nous ne livrons pas encore cette commune. Choisissez le
                      retrait en boutique à Nancy ou Essey-lès-Nancy, avec un
                      créneau de retrait.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        className="font-body font-semibold px-5 py-3 rounded-full bg-[#E60023] text-white text-sm"
                      >
                        Retrait Nancy
                      </button>
                      <button
                        type="button"
                        className="font-body font-semibold px-5 py-3 rounded-full border border-white/30 text-white text-sm"
                      >
                        Retrait Essey
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold mb-1">
                      {selected.nom}
                    </h3>
                    <p className="font-body text-white/50 text-sm mb-6">
                      Créneau {slot.label} · {slot.limite}
                    </p>

                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-white/60">Minimum de commande</span>
                        <span>{selected.min} €</span>
                      </div>
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-white/60">Panier démo</span>
                        <span>{panier} €</span>
                      </div>
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-white/60">Frais de livraison</span>
                        <span className={frais === 0 ? 'text-[#4CAF50]' : ''}>
                          {frais === 0 ? 'Offerts' : `${frais} €`}
                        </span>
                      </div>
                      <div className="h-px bg-white/10" />
                      <div className="flex justify-between font-display text-lg font-semibold">
                        <span>Total estimé</span>
                        <span>{panier + frais} €</span>
                      </div>
                    </div>

                    {!livraisonOk ? (
                      <p className="font-body text-sm text-[#FF6F00] bg-[#FF6F00]/10 rounded-xl px-4 py-3">
                        Minimum non atteint : ajoutez encore{' '}
                        {selected.min - panier} € pour livrer à {selected.nom}.
                      </p>
                    ) : reste > 0 ? (
                      <p className="font-body text-sm text-[#4CAF50] bg-[#4CAF50]/10 rounded-xl px-4 py-3">
                        Plus que {reste} € pour la livraison gratuite à{' '}
                        {selected.nom}.
                      </p>
                    ) : (
                      <p className="font-body text-sm text-[#4CAF50] bg-[#4CAF50]/10 rounded-xl px-4 py-3">
                        Livraison gratuite débloquée pour {selected.nom} !
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryDemo;
