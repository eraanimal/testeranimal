import { motion, useScroll, useTransform } from "framer-motion";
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
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
import { useRef, useState } from "react";
import { Pet, getLifeStage, Match } from "@/data/pets";
import PhotoGallery from "./PhotoGallery";

interface PetProfileProps {
  pet: Pet;
  match?: Match;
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

const PetProfile = ({ pet, match, onClose, onAdopt }: PetProfileProps) => {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [mainPhoto, setMainPhoto] = useState(0);
  const stage = getLifeStage(pet.ageMonths);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: scrollRef });
  const hintOpacity = useTransform(scrollY, [0, 120], [1, 0]);

  const scrollToInfo = () => {
    scrollRef.current?.scrollTo({ top: window.innerHeight * 0.85, behavior: "smooth" });
  };

  const goPrev = () =>
    setMainPhoto((i) => (i - 1 + pet.gallery.length) % pet.gallery.length);
  const goNext = () => setMainPhoto((i) => (i + 1) % pet.gallery.length);

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 260 }}
      ref={scrollRef}
      className="fixed inset-0 z-40 w-full max-w-full bg-background overflow-x-hidden overflow-y-auto overscroll-x-none"
    >
      {/* Immersive photo hero */}
      <div className="relative h-[92vh] w-full overflow-hidden bg-black">
        <motion.div
          className="absolute inset-0 touch-pan-y"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) goNext();
            else if (info.offset.x > 60) goPrev();
          }}
        >
          <motion.img
            key={mainPhoto}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            src={pet.gallery[mainPhoto]}
            alt={pet.name}
            onClick={() => setGalleryIndex(mainPhoto)}
            className="absolute inset-0 w-full h-full object-cover cursor-zoom-in select-none pointer-events-auto"
            draggable={false}
          />
        </motion.div>
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 left-4 w-11 h-11 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-colors z-10"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>

        {match && (
          <div className="absolute top-4 right-4 bg-white rounded-2xl px-4 py-2 shadow-xl z-10">
            <p className="text-2xl font-extrabold text-primary leading-none">
              {match.percent}
              <span className="text-sm align-top">%</span>
            </p>
            <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">
              Match
            </p>
          </div>
        )}

        {/* Desktop arrows */}
        <button
          onClick={goPrev}
          aria-label="Foto anterior"
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white items-center justify-center z-10"
        >
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
        <button
          onClick={goNext}
          aria-label="Foto siguiente"
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white items-center justify-center z-10"
        >
          <ChevronRight className="w-5 h-5 text-foreground" />
        </button>

        {/* Thumbnails */}
        <div className="absolute top-20 left-1/2 flex max-w-[calc(100%-2rem)] -translate-x-1/2 gap-2 overflow-x-auto p-1 z-10">
          {pet.gallery.map((img, i) => (
            <button
              key={i}
              onClick={() => setMainPhoto(i)}
              className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${
                mainPhoto === i ? "border-white scale-110" : "border-white/40"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        <div className="absolute bottom-24 left-6 right-6 text-white pointer-events-none">
          <h1 className="text-5xl font-extrabold drop-shadow-lg">{pet.name}</h1>
          <p className="text-lg opacity-95 drop-shadow">
            {pet.gender} · {pet.size.toLowerCase()} · {pet.age}
          </p>
          <p className="text-sm opacity-85 drop-shadow">{pet.breed}</p>
        </div>

        <motion.button
          style={{ opacity: hintOpacity }}
          onClick={scrollToInfo}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white z-10"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <ChevronUp className="w-6 h-6" />
            <span className="text-xs font-semibold tracking-wide">
              Descubre por qué sois match
            </span>
          </motion.div>
        </motion.button>
      </div>

      <div className="px-4 pb-32">
        {match && (
          <Section title="Por qué sois match">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary/10 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-primary leading-none">
                  {match.percent}%
                </span>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground font-bold mt-0.5">
                  Match
                </span>
              </div>
              <p className="text-sm text-foreground leading-relaxed flex-1">
                {match.reason}
              </p>
            </div>
          </Section>
        )}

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

        {/* Description */}
        <Section title="Descripción">
          <div className="flex gap-3">
            <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
              {pet.description || (
                <span className="text-muted-foreground italic">
                  Descripción próximamente.
                </span>
              )}
            </p>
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
