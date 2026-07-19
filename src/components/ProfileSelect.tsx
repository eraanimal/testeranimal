import { motion } from "framer-motion";
import { User, Users } from "lucide-react";
import { jurors, JurorId } from "@/data/pets";

interface Props {
  onSelect: (id: JurorId) => void;
}

const ProfileSelect = ({ onSelect }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-2xl mx-auto px-4 py-8"
    >
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-2">
          Elige tu perfil
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
          Soy...
        </h2>
        <p className="text-sm text-muted-foreground mt-3">
          Eranimal ya ha analizado los perfiles. Selecciona el tuyo para ver tus matches.
        </p>
      </div>

      <div className="grid gap-3">
        {jurors.map((j, i) => {
          const isPublic = j.id === "publico";
          const Icon = isPublic ? Users : User;
          return (
            <motion.button
              key={j.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i + 0.15 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(j.id)}
              className={`group flex items-center gap-4 p-5 rounded-2xl bg-white border-2 border-border card-shadow text-left transition-colors hover:border-primary ${
                isPublic ? "hover:border-accent" : ""
              }`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isPublic
                    ? "bg-accent/10 text-accent"
                    : "bg-primary/10 text-primary"
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {j.role}
                </p>
                <p className="text-lg font-bold text-foreground">{j.name}</p>
              </div>
              <div className="text-2xl text-muted-foreground group-hover:text-primary transition-colors">
                →
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ProfileSelect;