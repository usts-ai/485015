import { motion } from "framer-motion";
import { Gym } from "../data/mockData";

interface GymCardProps {
  gym: Gym;
  index: number;
  isSelected: boolean;
  onSelect: (gym: Gym) => void;
}

export default function GymCard({ gym, index, isSelected, onSelect }: GymCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      onClick={() => onSelect(gym)}
      className={`group cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 ${
        isSelected
          ? "border-[#40E0D0]/50 shadow-lg shadow-[#40E0D0]/10 bg-[#12121a]"
          : "border-white/10 bg-[#12121a]/60 hover:border-white/20"
      }`}
    >
      <div className="relative h-44 sm:h-48 overflow-hidden">
        <motion.img
          src={gym.image}
          alt={gym.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] to-transparent" />
        <div className="absolute top-3 right-3">
          <span
            className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
              gym.open
                ? "bg-[#92FE9D]/20 text-[#92FE9D] border border-[#92FE9D]/30"
                : "bg-white/10 text-white/50 border border-white/10"
            }`}
          >
            {gym.open ? "Ouvert" : "Ferme"}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm">
          <svg viewBox="0 0 24 24" fill="#FFD700" className="w-3.5 h-3.5">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span className="text-white text-xs font-semibold">{gym.rating}</span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-white font-semibold text-base sm:text-lg group-hover:text-[#40E0D0] transition-colors">
            {gym.name}
          </h3>
          <span className="text-[#40E0D0] text-xs font-medium whitespace-nowrap mt-1">
            {gym.distance}
          </span>
        </div>
        <p className="text-white/40 text-xs sm:text-sm mb-3 line-clamp-1">{gym.address}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {gym.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[10px] sm:text-xs font-medium text-white/60 bg-white/5 rounded-full border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-sm sm:text-base">{gym.price}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#0a0a0f] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full"
          >
            Reserver
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
