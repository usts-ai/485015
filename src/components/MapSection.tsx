import { useState } from "react";
import { motion } from "framer-motion";
import { gyms, Gym } from "../data/mockData";

interface MapSectionProps {
  onGymSelect: (gym: Gym) => void;
  selectedGym: Gym | null;
}

const mapPins = gyms.map((gym, i) => ({
  ...gym,
  top: `${18 + (i % 3) * 22}%`,
  left: `${15 + (i * 17) % 65}%`,
}));

export default function MapSection({ onGymSelect, selectedGym }: MapSectionProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="carte" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(64,224,208,0.06)_0%,_transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold text-[#40E0D0] bg-[#40E0D0]/10 rounded-full border border-[#40E0D0]/20 mb-4">
            Carte interactive
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            Trouvez votre salle ideale
          </h2>
          <p className="text-white/50 text-sm sm:text-base max-w-xl mx-auto">
            Explorez les salles partenaires autour de vous sur la carte. Cliquez sur un marqueur pour voir les details.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-[#007BFF]/10"
        >
          <div className="relative h-[350px] sm:h-[450px] lg:h-[500px] bg-[#0d1117]">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(64,224,208,0.08) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(64,224,208,0.08) 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
              }}
            />

            <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
              <path d="M0,200 Q200,100 400,180 T800,150 T1200,200" fill="none" stroke="#40E0D0" strokeWidth="2" />
              <path d="M0,300 Q300,250 600,320 T1200,280" fill="none" stroke="#007BFF" strokeWidth="1.5" />
              <path d="M100,0 Q250,200 400,350 T700,500" fill="none" stroke="#7B1FA2" strokeWidth="1" />
            </svg>

            {mapPins.map((pin, i) => (
              <motion.button
                key={pin.id}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.2 }}
                onClick={() => onGymSelect(pin)}
                onMouseEnter={() => setHoveredId(pin.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="absolute z-10 group"
                style={{ top: pin.top, left: pin.left }}
                aria-label={pin.name}
              >
                <motion.div
                  animate={selectedGym?.id === pin.id ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  {(hoveredId === pin.id || selectedGym?.id === pin.id) && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-[#12121a] border border-white/20 rounded-lg whitespace-nowrap z-20"
                    >
                      <span className="text-white text-xs font-medium">{pin.name}</span>
                    </motion.div>
                  )}
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      selectedGym?.id === pin.id
                        ? "bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] shadow-lg shadow-[#00C9FF]/40"
                        : pin.open
                        ? "bg-[#007BFF] shadow-lg shadow-[#007BFF]/30"
                        : "bg-white/20"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4 sm:w-5 sm:h-5">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                    </svg>
                  </div>
                  {pin.open && (
                    <motion.div
                      animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-[#007BFF]/30"
                    />
                  )}
                </motion.div>
              </motion.button>
            ))}

            <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-72 p-4 rounded-2xl bg-[#12121a]/90 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#007BFF]/20 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#007BFF]">
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                    <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">Votre position</div>
                  <div className="text-white/40 text-xs">Paris, France</div>
                </div>
              </div>
              <div className="flex gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-white/60">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#007BFF]" />
                  Ouvert
                </span>
                <span className="flex items-center gap-1.5 text-white/60">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  Ferme
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
