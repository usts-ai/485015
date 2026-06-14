import { motion } from "framer-motion";
import { stats, chartData } from "../data/mockData";

export default function StatsSection() {
  const maxVisits = Math.max(...chartData.map((d) => d.visits));

  return (
    <section id="stats" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#06060a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(123,31,162,0.08)_0%,_transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold text-[#7B1FA2] bg-[#7B1FA2]/10 rounded-full border border-[#7B1FA2]/20 mb-4">
            Tableau de bord
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            Vos metriques en temps reel
          </h2>
          <p className="text-white/50 text-sm sm:text-base max-w-xl mx-auto">
            Suivez vos visites, revenus et performances depuis votre espace professionnel.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, borderColor: "rgba(64,224,208,0.3)" }}
              className="p-4 sm:p-6 rounded-2xl bg-[#12121a]/80 border border-white/10 backdrop-blur-sm"
            >
              <div className="text-white/40 text-xs sm:text-sm mb-2">{stat.label}</div>
              <div className="flex items-end gap-1 mb-2">
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-2xl sm:text-3xl font-bold text-white"
                >
                  {stat.value}
                </motion.span>
                {stat.unit && (
                  <span className="text-white/50 text-sm mb-1">{stat.unit}</span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-[#92FE9D]">
                  <path d="M7 14l5-5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[#92FE9D] text-xs font-medium">+{stat.change}%</span>
              </div>
              <div className="mt-3 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${60 + i * 10}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: stat.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#12121a]/80 border border-white/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-white font-semibold text-lg">Evolution des visites</h3>
              <p className="text-white/40 text-sm">6 derniers mois</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]" />
                <span className="text-white/50 text-xs">Visites</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#7B1FA2]" />
                <span className="text-white/50 text-xs">Revenus (k€)</span>
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 sm:h-56">
            {chartData.map((point, i) => (
              <div key={point.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end justify-center gap-1 h-40 sm:h-48">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(point.visits / maxVisits) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="w-3 sm:w-5 rounded-t-lg bg-gradient-to-t from-[#00C9FF] to-[#92FE9D] min-h-[4px] group relative"
                  >
                    <motion.span
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + i * 0.05 }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs text-white/60 whitespace-nowrap"
                    >
                      {point.visits}
                    </motion.span>
                  </motion.div>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(point.revenue / 25) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.08 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-3 sm:w-5 rounded-t-lg bg-[#7B1FA2]/70 min-h-[4px] relative"
                  >
                    <motion.span
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.9 + i * 0.05 }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs text-[#7B1FA2] whitespace-nowrap"
                    >
                      {point.revenue}k
                    </motion.span>
                  </motion.div>
                </div>
                <span className="text-white/40 text-[10px] sm:text-xs font-medium">{point.month}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
