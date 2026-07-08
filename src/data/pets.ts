import pet1 from "@/assets/pets/pet1.png";
import pet3 from "@/assets/pets/pet3.png";
import pet4 from "@/assets/pets/pet4.png";

export type LifeStage = "Cachorro" | "Joven" | "Adulto" | "Senior";

export interface Sociability {
  malesDogs: number;
  femaleDogs: number;
  cats: number;
  men: number;
  women: number;
  children: number;
  elderly: number;
}

export interface ObjectContact {
  label: string;
  known: boolean;
}

export interface Pet {
  id: number;
  name: string;
  gender: "Macho" | "Hembra";
  size: "Pequeño" | "Mediano" | "Grande";
  birth: string;
  age: string;
  ageMonths: number;
  location: string;
  ppp: boolean;
  breed: string;
  image: string;
  gallery: string[];
  ageNeeds: string;
  personalNeeds: string;
  environmentNeeds: string;
  sociability: Sociability;
  objects: ObjectContact[];
  personality: string;
}

export const getLifeStage = (months: number): LifeStage => {
  if (months <= 13) return "Cachorro";
  if (months <= 24) return "Joven";
  if (months < 84) return "Adulto";
  return "Senior";
};

export const pets: Pet[] = [
  {
    id: 1,
    name: "Maya",
    gender: "Hembra",
    size: "Grande",
    birth: "Marzo 2022",
    age: "3 años",
    ageMonths: 36,
    location: "SPAC Torredembarra",
    ppp: false,
    breed: "Mastín Español",
    image: pet1,
    gallery: [pet1, pet1, pet1],
    ageNeeds:
      "En su etapa adulta necesita paseos tranquilos, control de peso y revisiones veterinarias regulares.",
    personalNeeds:
      "Necesita un hogar espacioso y sin escaleras. Le viene bien una rutina estable y compañía humana frecuente.",
    environmentNeeds:
      "Ideal para casa con jardín o zona rural. Tolera mal el calor extremo del verano.",
    sociability: {
      malesDogs: 70,
      femaleDogs: 90,
      cats: 60,
      men: 85,
      women: 95,
      children: 90,
      elderly: 95,
    },
    objects: [
      { label: "Coches", known: true },
      { label: "Camiones", known: true },
      { label: "Bicicletas", known: true },
      { label: "Jaula", known: false },
      { label: "Transportín", known: true },
      { label: "Correa", known: true },
    ],
    personality:
      "Tranquila, cariñosa y protectora. Disfruta de los mimos y es muy fiel a su familia.",
  },
  {
    id: 2,
    name: "Otto",
    gender: "Macho",
    size: "Mediano",
    birth: "Enero 2023",
    age: "2 años",
    ageMonths: 24,
    location: "SPAC Torredembarra",
    ppp: false,
    breed: "Mestizo",
    image: pet3,
    gallery: [pet3, pet3, pet3],
    ageNeeds:
      "Perro joven con mucha energía. Necesita ejercicio diario, socialización y refuerzo de entrenamiento.",
    personalNeeds:
      "Requiere paseos largos y juegos mentales. Aprende rápido y responde muy bien al refuerzo positivo.",
    environmentNeeds:
      "Se adapta a piso amplio o casa. Necesita salidas frecuentes y estimulación diaria.",
    sociability: {
      malesDogs: 75,
      femaleDogs: 95,
      cats: 50,
      men: 90,
      women: 90,
      children: 95,
      elderly: 80,
    },
    objects: [
      { label: "Coches", known: true },
      { label: "Camiones", known: true },
      { label: "Bicicletas", known: true },
      { label: "Jaula", known: false },
      { label: "Transportín", known: true },
      { label: "Correa", known: true },
    ],
    personality:
      "Activo, leal y muy juguetón. Le encantan las aventuras al aire libre y aprender trucos nuevos.",
  },
  {
    id: 3,
    name: "Mara",
    gender: "Hembra",
    size: "Mediano",
    birth: "Junio 2020",
    age: "5 años",
    ageMonths: 60,
    location: "SPAC Torredembarra",
    ppp: false,
    breed: "Mestiza",
    image: pet4,
    gallery: [pet4, pet4, pet4],
    ageNeeds:
      "Adulta equilibrada. Necesita mantener buena forma física con paseos regulares y una alimentación adecuada.",
    personalNeeds:
      "Le viene bien un hogar tranquilo con dedicación diaria y momentos de juego.",
    environmentNeeds:
      "Se adapta bien a piso o casa. Disfruta de los espacios al aire libre y las rutinas estables.",
    sociability: {
      malesDogs: 80,
      femaleDogs: 85,
      cats: 70,
      men: 95,
      women: 95,
      children: 90,
      elderly: 90,
    },
    objects: [
      { label: "Coches", known: true },
      { label: "Camiones", known: true },
      { label: "Bicicletas", known: true },
      { label: "Jaula", known: true },
      { label: "Transportín", known: true },
      { label: "Correa", known: true },
    ],
    personality:
      "Alegre, juguetona y sociable. Tiene un corazón enorme y se entrega desde el primer día.",
  },
];
