import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { JurorId, jurors, juryMatches, getPetById, Pet, Match } from "@/data/pets";

interface Props {
  jurorId: JurorId;
  onSelectPet: (pet: Pet, match: Match) => void;
  onBack: () => void;
}

const firstName = (name: string) => name.split(" ")[0];

const MatchResults = ({ jurorId, onSelectPet, onBack }: Props) => {
  const juror = jurors.find((j) => j.id === jurorId)!;
  const matches = juryMatches[jurorId];
  const isPublic = jurorId === "publico";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-6xl mx-auto px-4 py-6"
    >
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Cambiar perfil
      </button>

      <div className="text-center mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">
          Análisis completado
        </p>
        <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">
          {isPublic
            ? "Tenemos un match para ti"
            : `${firstName(juror.name)}, tienes tus 3 matches`}
        </h2>
        {isPublic && (
          <p className="text-base text-muted-foreground mt-4 max-w-lg mx-auto">
            Nos encantaría conocerte y ayudarte a encontrar a la mascota que realmente encaje contigo, según tus gustos y estilo de vida. Si te animas,{" "}
            <span className="font-semibold text-foreground">escríbenos.</span>
          </p>
        )}
      </div>

      <div
        className={`grid gap-6 ${
          isPublic ? "max-w-md mx-auto" : "md:grid-cols-3"
        }`}
      >
        {matches.map((m, i) => {
          const pet = getPetById(m.petId);
          return (
            <motion.button
              key={pet.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.12, type: "spring", stiffness: 120 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectPet(pet, m)}
              className="group relative rounded-3xl overflow-hidden bg-white card-shadow text-left flex flex-col"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute top-4 left-4 bg-white rounded-2xl px-4 py-2 shadow-lg">
                  <p className="text-3xl font-extrabold text-primary leading-none">
                    {m.percent}
                    <span className="text-lg align-top">%</span>
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mt-0.5">
                    Match
                  </p>
                </div>

                {i === 0 && !isPublic && (
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                    Top match
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h3 className="text-3xl font-extrabold drop-shadow">{pet.name}</h3>
                  <p className="text-sm opacity-90">
                    {pet.gender} · {pet.size.toLowerCase()} · {pet.age}
                  </p>
                </div>
              </div>

              <div className="p-5">
                <div className="w-full py-3 bg-primary text-primary-foreground rounded-full font-bold text-center transition-colors group-hover:bg-primary/90">
                  Ver toda la info
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default MatchResults;