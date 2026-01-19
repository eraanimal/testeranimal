import { motion, AnimatePresence } from "framer-motion";
import { PawPrint, MessageCircle, X } from "lucide-react";
import { Pet } from "@/data/pets";

interface MatchOverlayProps {
  pet: Pet | null;
  onClose: () => void;
}

const MatchOverlay = ({ pet, onClose }: MatchOverlayProps) => {
  return (
    <AnimatePresence>
      {pet && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-white rounded-3xl p-8 m-6 max-w-sm w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Paw Animation */}
            <div className="relative mb-6">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-20 h-20 mx-auto bg-like/20 rounded-full flex items-center justify-center"
              >
                <PawPrint className="w-10 h-10 text-like" fill="currentColor" />
              </motion.div>
            </div>

            <h2 className="text-3xl font-extrabold text-gradient mb-2">
              ¡Guau, guau!
            </h2>
            <p className="text-muted-foreground mb-6">
              <span className="font-bold text-foreground">{pet.name}</span> podría ser parte de tu tribu · 92 %
            </p>

            {/* Pet Image */}
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-like mb-6">
              <img
                src={pet.image}
                alt={pet.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-full font-semibold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Quiero adoptar
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="w-12 h-12 bg-muted rounded-full flex items-center justify-center"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MatchOverlay;
