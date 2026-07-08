import { useState } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { pets, Pet } from "@/data/pets";
import Header from "@/components/Header";
import WelcomeScreen from "@/components/WelcomeScreen";
import PetProfile from "@/components/PetProfile";

const Index = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  const goTo = (newIndex: number, dir: number) => {
    const wrapped = (newIndex + pets.length) % pets.length;
    setDirection(dir);
    setIndex(wrapped);
  };

  const next = () => goTo(index + 1, 1);
  const prev = () => goTo(index - 1, -1);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80) next();
    else if (info.offset.x > 80) prev();
  };

  const pet = pets[index];

  return (
    <div className="h-[100dvh] flex flex-col bg-background overflow-hidden">
      <AnimatePresence>
        {showWelcome && <WelcomeScreen onEnter={() => setShowWelcome(false)} />}
      </AnimatePresence>

      <Header />

      <div className="flex-1 relative px-4 pb-4 flex flex-col">
        {/* Pagination dots */}
        <div className="flex justify-center gap-2 py-3">
          {pets.map((p, i) => (
            <button
              key={p.id}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "bg-primary w-8" : "bg-muted w-2"
              }`}
              aria-label={`Ver ${p.name}`}
            />
          ))}
        </div>

        {/* Card carousel */}
        <div className="relative flex-1 w-full max-w-md mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={pet.id}
              custom={direction}
              initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 swipe-card"
            >
              <button
                onClick={() => setSelectedPet(pet)}
                className="relative w-full h-full rounded-3xl overflow-hidden card-shadow bg-card text-left"
              >
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-end gap-3 mb-1">
                    <h2 className="text-3xl font-bold">{pet.name}</h2>
                    <span className="text-lg opacity-90 pb-0.5">{pet.age}</span>
                  </div>
                  <p className="text-lg opacity-90 mb-2">{pet.breed}</p>
                  <div className="flex items-center gap-1 text-sm opacity-85">
                    <MapPin className="w-4 h-4" />
                    <span>{pet.location}</span>
                  </div>
                  <p className="text-xs opacity-80 mt-3 italic">Toca la foto para ver el perfil completo</p>
                </div>
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center card-shadow hover:bg-white transition-colors z-10"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center card-shadow hover:bg-white transition-colors z-10"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Adopt button */}
      <div className="pb-8 pt-4 px-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setSelectedPet(pet)}
          className="w-full max-w-md mx-auto block py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg button-shadow"
        >
          Quiero adoptar
        </motion.button>
      </div>

      <AnimatePresence>
        {selectedPet && (
          <PetProfile
            pet={selectedPet}
            onClose={() => setSelectedPet(null)}
            onAdopt={() => setSelectedPet(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
