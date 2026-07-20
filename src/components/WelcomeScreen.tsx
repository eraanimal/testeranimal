import { motion } from "framer-motion";
import logoEranimal from "@/assets/logo-eranimal.png";

interface WelcomeScreenProps {
  onEnter: () => void;
}

const WelcomeScreen = ({ onEnter }: WelcomeScreenProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-8 text-center overflow-hidden cursor-pointer select-none"
      onClick={onEnter}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-sm uppercase tracking-[0.35em] text-muted-foreground mb-3"
        >
          Bienvenido a
        </motion.p>

        <motion.img
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 160 }}
          src={logoEranimal}
          alt="Eranimal"
          className="w-[85vw] max-w-2xl h-auto mb-3"
        />

        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="text-xl md:text-2xl font-semibold text-foreground mb-3"
        >
          El nuevo estándar de adopciones
        </motion.p>
        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="text-sm text-muted-foreground max-w-xs mb-10"
        >
          Descubre qué mascotas encajan mejor contigo
        </motion.p>
        <motion.button
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.95 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation();
            onEnter();
          }}
          className="px-12 py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg button-shadow"
        >
          Empezar
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default WelcomeScreen;