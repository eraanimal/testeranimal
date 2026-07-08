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
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-8 text-center"
    >
      <motion.img
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        src={logoEranimal}
        alt="Eranimal"
        className="h-24 mb-8"
      />

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-3xl font-extrabold text-foreground mb-4"
      >
        Bienvenido a <span className="text-gradient">Eranimal</span>
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-lg text-muted-foreground max-w-sm mb-12"
      >
        El nuevo estándar de adopciones.
      </motion.p>

      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onEnter}
        className="px-10 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg button-shadow"
      >
        Descubrir mascotas
      </motion.button>
    </motion.div>
  );
};

export default WelcomeScreen;