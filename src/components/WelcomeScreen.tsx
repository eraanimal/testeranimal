import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import logoEranimal from "@/assets/logo-eranimal.png";

interface WelcomeScreenProps {
  onEnter: () => void;
}

const WelcomeScreen = ({ onEnter }: WelcomeScreenProps) => {
  const [step, setStep] = useState<0 | 1>(0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-8 text-center overflow-hidden"
      onClick={() => step === 0 && setStep(1)}
    >
      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div
            key="hello"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center cursor-pointer select-none"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground mb-6">
              Bienvenido a
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-10">
              Eranimal
            </h1>
            <motion.p
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="text-sm text-muted-foreground"
            >
              Toca para continuar
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="logo"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 180 }}
            className="flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.img
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 160 }}
              src={logoEranimal}
              alt="Eranimal"
              className="w-[60vw] max-w-md h-auto mb-8"
            />
            <motion.p
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl font-semibold text-foreground mb-3"
            >
              El nuevo estándar de adopciones
            </motion.p>
            <motion.p
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-sm text-muted-foreground max-w-xs mb-10"
            >
              Descubre qué mascotas encajan mejor contigo.
            </motion.p>
            <motion.button
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onEnter}
              className="px-12 py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg button-shadow"
            >
              Empezar
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default WelcomeScreen;