import { motion } from "framer-motion";
import { PawPrint, RefreshCw } from "lucide-react";

interface EmptyStateProps {
  onReset: () => void;
}

const EmptyState = ({ onReset }: EmptyStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center h-full text-center px-8"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6"
      >
        <PawPrint className="w-12 h-12 text-primary" />
      </motion.div>
      
      <h2 className="text-2xl font-bold text-foreground mb-2">
        ¡No hay más mascotas cerca!
      </h2>
      <p className="text-muted-foreground mb-8 max-w-xs">
        Has visto todas las mascotas de tu zona. ¡Vuelve más tarde para conocer nuevos amigos peludos!
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReset}
        className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold button-shadow hover:opacity-90 transition-opacity"
      >
        <RefreshCw className="w-5 h-5" />
        Empezar de nuevo
      </motion.button>
    </motion.div>
  );
};

export default EmptyState;
