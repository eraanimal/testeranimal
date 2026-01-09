import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { MapPin, Info } from "lucide-react";
import { Pet } from "@/data/pets";
import { useState } from "react";

interface SwipeCardProps {
  pet: Pet;
  onSwipe: (direction: "left" | "right") => void;
  isTop: boolean;
}

const SwipeCard = ({ pet, onSwipe, isTop }: SwipeCardProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x > 100) {
      onSwipe("right");
    } else if (info.offset.x < -100) {
      onSwipe("left");
    }
  };

  return (
    <motion.div
      className="absolute w-full h-full swipe-card"
      style={{ x, rotate, opacity }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      initial={isTop ? { scale: 1 } : { scale: 0.95 }}
      animate={isTop ? { scale: 1 } : { scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden card-shadow bg-card">
        {/* Pet Image */}
        <div className="absolute inset-0">
          <img
            src={pet.image}
            alt={pet.name}
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>

        {/* ME GUSTA Stamp */}
        <motion.div
          className="absolute top-8 left-6 border-4 border-like rounded-lg px-4 py-2 rotate-[-12deg]"
          style={{ opacity: likeOpacity }}
        >
          <span className="text-like font-extrabold text-2xl tracking-wider">ME GUSTA</span>
        </motion.div>

        {/* NO Stamp */}
        <motion.div
          className="absolute top-8 right-6 border-4 border-nope rounded-lg px-4 py-2 rotate-[12deg]"
          style={{ opacity: nopeOpacity }}
        >
          <span className="text-nope font-extrabold text-3xl tracking-wider">NO</span>
        </motion.div>

        {/* Pet Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-end justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-3xl font-bold">{pet.name}</h2>
                <span className="text-xl opacity-90">{pet.age}</span>
              </div>
              <p className="text-lg opacity-90 mb-2">{pet.breed}</p>
              <div className="flex items-center gap-1 text-sm opacity-80">
                <MapPin className="w-4 h-4" />
                <span>{pet.distance}</span>
                <span className="mx-2">•</span>
                <span>{pet.shelter}</span>
              </div>
              
              {/* Traits */}
              <div className="flex gap-2 mt-3 flex-wrap">
                {pet.traits.map((trait) => (
                  <span
                    key={trait}
                    className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* Info Button */}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <Info className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Expandable Description */}
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl"
            >
              <p className="text-sm leading-relaxed">{pet.description}</p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SwipeCard;
