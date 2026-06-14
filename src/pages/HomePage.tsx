import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import MapSection from "../components/MapSection";
import GymCard from "../components/GymCard";
import StatsSection from "../components/StatsSection";
import BottomNav from "../components/BottomNav";
import { gyms, Gym } from "../data/mockData";

export default function HomePage() {
  const [selectedGym, setSelectedGym] = useState<Gym | null>(gyms[0]);
  const [activeSection, setActiveSection] = useState("accueil");

  const handleNavClick = useCallback((id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const sections = ["accueil", "carte", "salles", "stats"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -80px 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      <Header onNavClick={handleNavClick} />

      <main className="pb-24 md:pb-0">
        <HeroSection />

        <MapSection
          selectedGym={selectedGym}
          onGymSelect={(gym) => {
            setSelectedGym(gym);
            handleNavClick("salles");
          }}
        />

        <section id="salles" className="relative py-20 sm:py-28">
          <div className="absolute inset-0 bg-[#0a0a0f]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(0,123,255,0.08)_0%,_transparent_60%)]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14"
            >
              <div>
                <span className="inline-block px-4 py-1.5 text-xs font-semibold text-[#007BFF] bg-[#007BFF]/10 rounded-full border border-[#007BFF]/20 mb-4">
                  Salles partenaires
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                  Salles a proximite
                </h2>
                <p className="text-white/50 text-sm sm:text-base max-w-lg">
                  Decouvrez les meilleures salles de sport partenaires et reservez en un clic.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 self-start sm:self-auto"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white/40">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="text-white/40 text-sm">Rechercher une salle...</span>
              </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {gyms.map((gym, i) => (
                <GymCard
                  key={gym.id}
                  gym={gym}
                  index={i}
                  isSelected={selectedGym?.id === gym.id}
                  onSelect={setSelectedGym}
                />
              ))}
            </div>
          </div>
        </section>

        <StatsSection />

        <section className="relative py-16 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF]/10 via-[#7B1FA2]/10 to-[#40E0D0]/10" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Pret a transformer votre routine fitness ?
              </h2>
              <p className="text-white/50 text-sm sm:text-base mb-8 max-w-xl mx-auto">
                Rejoignez des milliers de professionnels qui utilisent FitPass pour acceder a toutes les salles partenaires.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,201,255,0.35)" }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-[#0a0a0f] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full"
                >
                  Commencer gratuitement
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-white border border-white/20 rounded-full hover:bg-white/5"
                >
                  Voir les tarifs
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav activeSection={activeSection} onNavClick={handleNavClick} />
    </div>
  );
}
