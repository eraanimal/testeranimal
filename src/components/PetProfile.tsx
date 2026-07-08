import { motion } from "framer-motion";
import {
  ArrowLeft,
  User2,
  Ruler,
  Cake,
  MapPin,
  ShieldAlert,
  Sparkles,
  Dog,
  HeartHandshake,
  Home,
  Users,
  Baby,
  Cat,
  UserRound,
  UsersRound,
  Car,
  Truck,
  Bike,
  Package,
  Box,
  Link2,
  Heart,
} from "lucide-react";
import { useState } from "react";
import { Pet, getLifeStage } from "@/data/pets";
import PhotoGallery from "./PhotoGallery";

interface PetProfileProps {
  pet: Pet;
  onClose: () => void;
  onAdopt: () => void;
}

const objectIcon = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes("coche")) return Car;
  if (l.includes("camión") || l.includes("camion")) return Truck;
  if (l.includes("bici")) return Bike;
  if (l.includes("jaula")) return Package;
  if (l.includes("transport")) return Box;
  if (l.includes("correa")) return Link2;
  return Package;
};

const InfoRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) => (
  <div className="flex items-center gap-3 py-3 border-b border-border/60 last:border-0">
    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-primary" />
    </div>
    <div className="flex-1 flex items-center justify-between gap-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-foreground text-right">{value}</span>
    </div>
  </div>
);

const SocRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: number;
}) => (
  <div className="flex items-center gap-3 py-2">
    <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-accent" />
    </div>
    <div className="flex-1">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-foreground">{label}</span>
        <span className="text-sm font-bold text-primary">{value}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
        />
      </div>
    </div>
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-6">
    <h3 className="text-lg font-bold text-foreground mb-3">{title}</h3>
    <div className="bg-white rounded-2xl p-4 card-shadow">{children}</div>
  </section>
);

const PetProfile = ({ pet, onClose, onAdopt }: PetProfileProps) => {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const stage = getLifeStage(pet.ageMonths);

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 260 }}
      className="fixed inset-0 z-40 bg-background overflow-y-auto"
    >
      {/* Header image */}
      <div className="relative h-80 w-full">
        <button
          onClick={() => setGalleryIndex(0)}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={pet.image}
            alt={pet.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background" />
        </button>

        <button
          onClick={onClose}
          className="absolute top-4 left-4 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors z-10"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>

        <div className="absolute bottom-4 left-4 right-4 text-white pointer-events-none">
          <h1 className="text-4xl font-extrabold drop-shadow-lg">{pet.name}</h1>
          <p className="text-lg opacity-95 drop-shadow">{pet.breed}</p>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="px-4 -mt-8 relative z-10 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {pet.gallery.map((img, i) => (
            <button
              key={i}
              onClick={() => setGalleryIndex(i)}
              className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 border-white card-shadow"
            >
              <img src={img} alt={`${pet.name} ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pb-32">
        {/* Basic info */}
        <Section title="Ficha">
          <InfoRow icon={User2} label="Nombre" value={pet.name} />
          <InfoRow icon={Dog} label="Género" value={pet.gender} />
          <InfoRow icon={Ruler} label="Tamaño" value={pet.size} />
          <InfoRow icon={Cake} label="Nacimiento" value={`${pet.birth} · ${pet.age}`} />
          <InfoRow icon={MapPin} label="Ubicación" value={pet.location} />
          <InfoRow icon={ShieldAlert} label="PPP" value={pet.ppp ? "Sí" : "No"} />
          <InfoRow icon={Sparkles} label="Rango" value={stage} />
          <InfoRow icon={Dog} label="Raza" value={pet.breed} />
        </Section>

        {/* Needs */}
        <Section title="Necesidades">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Cake className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">Por edad ({stage})</span>
              </div>
              <p className="text-sm text-muted-foreground">{pet.ageNeeds}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <HeartHandshake className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">Personales</span>
              </div>
              <p className="text-sm text-muted-foreground">{pet.personalNeeds}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Home className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">Entorno</span>
              </div>
              <p className="text-sm text-muted-foreground">{pet.environmentNeeds}</p>
            </div>
          </div>
        </Section>

        {/* Sociability */}
        <Section title="Sociabilidad">
          <SocRow icon={Dog} label="Perros macho" value={pet.sociability.malesDogs} />
          <SocRow icon={Dog} label="Perros hembra" value={pet.sociability.femaleDogs} />
          <SocRow icon={Cat} label="Gatos" value={pet.sociability.cats} />
          <SocRow icon={UserRound} label="Hombres" value={pet.sociability.men} />
          <SocRow icon={UsersRound} label="Mujeres" value={pet.sociability.women} />
          <SocRow icon={Baby} label="Niños" value={pet.sociability.children} />
          <SocRow icon={Users} label="Gente mayor" value={pet.sociability.elderly} />
        </Section>

        {/* Objects */}
        <Section title="Contacto con objetos">
          <div className="grid grid-cols-2 gap-3">
            {pet.objects.map((o) => {
              const Icon = objectIcon(o.label);
              return (
                <div
                  key={o.label}
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 ${
                    o.known
                      ? "border-like/30 bg-like/5"
                      : "border-muted bg-muted/40"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${o.known ? "text-like" : "text-muted-foreground"}`}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{o.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {o.known ? "Sí sabe" : "Por aprender"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Personality */}
        <Section title="Personalidad y carácter">
          <div className="flex gap-3">
            <Heart className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground leading-relaxed">{pet.personality}</p>
          </div>
        </Section>
      </div>

      {/* Adopt button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAdopt}
          className="w-full max-w-md mx-auto block py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg button-shadow"
        >
          Quiero adoptar a {pet.name}
        </motion.button>
      </div>

      {galleryIndex !== null && (
        <PhotoGallery
          images={pet.gallery}
          initialIndex={galleryIndex}
          onClose={() => setGalleryIndex(null)}
        />
      )}
    </motion.div>
  );
};

export default PetProfile;