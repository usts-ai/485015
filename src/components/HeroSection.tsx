import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ["Entrainez-vous", "partout,", "quand", "vous", "voulez."];

  return (
    <section ref={ref} id="accueil" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[#0a0a0f]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,123,255,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(123,31,162,0.12)_0%,_transparent_50%)]" />
        <motion.div
          style={{ y }}
          className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#00C9FF]/20 to-[#92FE9D]/10 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#7B1FA2]/10 rounded-full blur-3xl"
        />
      </div>

      <motion.div style={{ opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#92FE9D] animate-pulse" />
              <span className="text-xs sm:text-sm text-white/70 font-medium">
                +156 salles partenaires en France
              </span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className={`inline-block mr-[0.25em] ${
                    i === 1 ? "bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent" : ""
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-white/50 text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
            >
              Accedez a toutes les salles de sport partenaires avec un seul abonnement. Paiement securise, reservation instantanee et suivi de vos performances.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 0 40px rgba(0,201,255,0.35)" }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0a0a0f] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full"
              >
                Telecharger l application
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03, borderColor: "rgba(64,224,208,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/20 rounded-full hover:bg-white/5 transition-colors"
              >
                Decouvrir les salles
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-6 mt-10"
            >
              {[
                { value: "50k+", label: "Utilisateurs" },
                { value: "156", label: "Salles" },
                { value: "4.9", label: "Note moyenne" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-white/40">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[280px] sm:w-[320px] lg:w-[340px]">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 rounded-[2.5rem] border-4 border-white/10 bg-[#12121a] shadow-2xl shadow-[#007BFF]/20 overflow-hidden"
              >
                <div className="h-7 bg-[#0a0a0f] flex items-center justify-center">
                  <div className="w-20 h-4 bg-black rounded-full" />
                </div>
                <div className="relative h-[520px] sm:h-[580px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80"
                    alt="Application FitPass"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="absolute bottom-6 left-4 right-4 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-semibold">Iron Temple Paris</span>
                      <span className="text-[#92FE9D] text-xs font-medium">Ouvert</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "75%" }}
                          transition={{ delay: 1.2, duration: 1 }}
                          className="h-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full"
                        />
                      </div>
                      <span className="text-white/60 text-xs">0,4 km</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-8 sm:-left-12 top-24 z-20 p-3 rounded-2xl bg-[#12121a]/90 backdrop-blur-xl border border-white/10 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#007BFF]/20 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#007BFF]">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">847 visites</div>
                    <div className="text-[#92FE9D] text-[10px]">+12,4% ce mois</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-6 sm:-right-10 bottom-32 z-20 p-3 rounded-2xl bg-[#12121a]/90 backdrop-blur-xl border border-white/10 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#40E0D0]/20 flex items-center justify-center text-[#40E0D0] text-xs font-bold">
                    S
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Paiement OK</div>
                    <div className="text-white/40 text-[10px]">via Stripe</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
