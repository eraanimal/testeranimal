const galleryOrder = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

const isNumberedForPet = (path: string) => {
  const parts = path.split("/");
  const folder = parts[parts.length - 2]?.toLocaleLowerCase() ?? "";
  const filename = parts[parts.length - 1]?.toLocaleLowerCase() ?? "";
  return filename.startsWith(`${folder} `) || filename.startsWith(`${folder}-`);
};

const localGallery = (modules: Record<string, string>) =>
  Object.entries(modules)
    .sort(([pathA], [pathB]) => {
      const priority = Number(isNumberedForPet(pathB)) - Number(isNumberedForPet(pathA));
      return priority || galleryOrder.compare(pathA, pathB);
    })
    .map(([, url]) => url);

const pixel = localGallery(import.meta.glob<string>("/src/assets/pets/Pixel/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));
const sky = localGallery(import.meta.glob<string>("/src/assets/pets/Sky/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));
const foc = localGallery(import.meta.glob<string>("/src/assets/pets/Foc/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));
const deva = localGallery(import.meta.glob<string>("/src/assets/pets/Deva/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));
const kenia = localGallery(import.meta.glob<string>("/src/assets/pets/Kenia/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));
const marla = localGallery(import.meta.glob<string>("/src/assets/pets/Marla/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));
const negri = localGallery(import.meta.glob<string>("/src/assets/pets/Negri/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));
const olaf = localGallery(import.meta.glob<string>("/src/assets/pets/Olaf/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));
const tom = localGallery(import.meta.glob<string>("/src/assets/pets/Tom/*.{jpg,JPG,jpeg,JPEG,png,PNG}", { eager: true, import: "default", query: "?url" }));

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
  adoptionUrl: string;
  description?: string;
}

export type JurorId = "gabriel" | "elena" | "sergi" | "publico";

export interface JurorProfile {
  id: JurorId;
  name: string;
  role: string;
}

export interface Match {
  petId: number;
  percent: number;
  reason: string;
}

export const jurors: JurorProfile[] = [
  { id: "gabriel", name: "Gabriel López", role: "Jurado" },
  { id: "elena", name: "Elena Ruiz", role: "Jurado" },
  { id: "sergi", name: "Sergi Gilabert", role: "Jurado" },
  { id: "publico", name: "Soy público", role: "Invitado" },
];

export const getLifeStage = (months: number): LifeStage => {
  if (months <= 13) return "Cachorro";
  if (months <= 24) return "Joven";
  if (months < 84) return "Adulto";
  return "Senior";
};

const baseObjects = [
  { label: "Coches", known: true },
  { label: "Camiones", known: true },
  { label: "Bicicletas", known: true },
  { label: "Jaula", known: false },
  { label: "Transportín", known: true },
  { label: "Correa", known: true },
];

export const pets: Pet[] = [
  {
    id: 1, name: "Pixel", gender: "Macho", size: "Mediano",
    birth: "2021", age: "4 años", ageMonths: 48,
    location: "SPAC Torredembarra", ppp: false, breed: "Mestizo",
    image: pixel[0], gallery: pixel,
    ageNeeds: "Adulto joven en plena forma. Ejercicio regular y estimulación mental.",
    personalNeeds: "Ritmo moderado con capacidad de relajarse. Tira poco de la correa.",
    environmentNeeds: "Piso o casa. Disfruta de rutinas equilibradas entre actividad y descanso.",
    sociability: { malesDogs: 85, femaleDogs: 85, cats: 50, men: 90, women: 90, children: 75, elderly: 80 },
    objects: baseObjects,
    personality: "Perfil equilibrado, sociable y estable. Energía media, ritmo moderado y buena capacidad de relajación.",
    adoptionUrl: "https://spac.cat/ficha-6328",
  },
  {
    id: 2, name: "Sky", gender: "Macho", size: "Mediano",
    birth: "2018", age: "7 años", ageMonths: 84,
    location: "SPAC Torredembarra", ppp: false, breed: "Mestizo",
    image: sky[0], gallery: sky,
    ageNeeds: "Adulto sereno. Paseos moderados y controles veterinarios.",
    personalNeeds: "Atención alta hacia su humano. No tira. Ritmo moderado.",
    environmentNeeds: "Ideal para familias. Muy adaptable a distintos hogares.",
    sociability: { malesDogs: 80, femaleDogs: 85, cats: 55, men: 95, women: 95, children: 90, elderly: 90 },
    objects: baseObjects,
    personality: "Perfil estable y versátil. Muy sociable con personas y compatible con niños.",
    adoptionUrl: "https://spac.cat/ficha-8073",
  },
  {
    id: 3, name: "Foc", gender: "Macho", size: "Grande",
    birth: "10/2022", age: "3 años y 9 meses", ageMonths: 45,
    location: "SPAC Torredembarra", ppp: false, breed: "Mix Boyero de Berna / Labrador",
    image: foc[0], gallery: foc,
    ageNeeds: "Adulto joven con energía media. Necesita paseos y momentos de juego.",
    personalNeeds: "Ritmo moderado, se relaja bien, no tira de la correa.",
    environmentNeeds: "Casa con espacio o piso amplio. Muy adaptable.",
    sociability: { malesDogs: 90, femaleDogs: 90, cats: 60, men: 95, women: 95, children: 85, elderly: 85 },
    objects: baseObjects,
    personality: "«Ultra bueno y cariñoso.» Muy buen perfil general, sociable y equilibrado.",
    adoptionUrl: "https://spac.cat/ficha-7960",
  },
  {
    id: 4, name: "Deva", gender: "Hembra", size: "Grande",
    birth: "2022", age: "3 años", ageMonths: 36,
    location: "SPAC Torredembarra", ppp: false, breed: "Mix Labrador",
    image: deva[0], gallery: deva,
    ageNeeds: "Adulta joven con energía alta. Necesita ejercicio diario intenso.",
    personalNeeds: "Aventurera. Le gusta pasear y jugar en libertad.",
    environmentNeeds: "Ideal para familias activas o entornos con espacio abierto.",
    sociability: { malesDogs: 85, femaleDogs: 85, cats: 40, men: 95, women: 95, children: 80, elderly: 70 },
    objects: baseObjects,
    personality: "Activa, juguetona y divertida. Cariñosa y orientada a las personas.",
    adoptionUrl: "https://spac.cat/ficha-7684",
  },
  {
    id: 5, name: "Kenia", gender: "Hembra", size: "Mediano",
    birth: "2021", age: "4 años", ageMonths: 48,
    location: "SPAC Torredembarra", ppp: false, breed: "Mestiza",
    image: kenia[0], gallery: kenia,
    ageNeeds: "Adulta joven. Necesita liberar energía a diario.",
    personalNeeds: "Muy vinculada a las personas. Comportamiento juvenil, requiere actividad.",
    environmentNeeds: "Perfecta para excursiones y una vida activa.",
    sociability: { malesDogs: 60, femaleDogs: 70, cats: 40, men: 90, women: 90, children: 70, elderly: 65 },
    objects: baseObjects,
    personality: "Muy activa y juguetona. Le encanta explorar, olfatear y jugar con pelotas y palos.",
    adoptionUrl: "https://spac.cat/ficha-7141",
  },
  {
    id: 6, name: "Marla", gender: "Hembra", size: "Mediano",
    birth: "2022", age: "3 años", ageMonths: 36,
    location: "SPAC Torredembarra", ppp: false, breed: "Mestiza",
    image: marla[0], gallery: marla,
    ageNeeds: "Adulta joven en buena edad para una vida activa.",
    personalNeeds: "Pasea sin tirar. Energía media, ritmo moderado, sabe relajarse.",
    environmentNeeds: "Se adapta a vida activa o tranquila.",
    sociability: { malesDogs: 90, femaleDogs: 90, cats: 60, men: 90, women: 90, children: 85, elderly: 85 },
    objects: baseObjects,
    personality: "Perfil equilibrado: puede acompañar actividad y luego desconectar. Sociable con machos y hembras.",
    adoptionUrl: "https://spac.cat/ficha-7708",
  },
  {
    id: 7, name: "Negri", gender: "Hembra", size: "Mediano",
    birth: "2020", age: "5 años", ageMonths: 60,
    location: "SPAC Torredembarra", ppp: true, breed: "Pit Bull",
    image: negri[0], gallery: negri,
    ageNeeds: "Adulta con energía alta. Ejercicio intenso y desahogo diario.",
    personalNeeds: "Le encanta correr. Después de liberar energía sabe calmarse y explorar.",
    environmentNeeds: "Convive con otro perro. Ideal para persona deportista.",
    sociability: { malesDogs: 85, femaleDogs: 85, cats: 40, men: 95, women: 95, children: 70, elderly: 60 },
    objects: baseObjects,
    personality: "Match deportivo: paseos rápidos, cariñosa y sociable. Sabe alternar acción y calma.",
    adoptionUrl: "https://spac.cat/ficha-6089",
  },
  {
    id: 8, name: "Olaf", gender: "Macho", size: "Grande",
    birth: "12/2022", age: "3 años y 7 meses", ageMonths: 43,
    location: "SPAC Torredembarra", ppp: true, breed: "Mix PPP",
    image: olaf[0], gallery: olaf,
    ageNeeds: "Adulto joven con energía alta. Necesita aprendizaje.",
    personalNeeds: "Tira poco pero requiere refuerzo positivo. Muy juguetón.",
    environmentNeeds: "Requiere evaluar encaje con otros perros del hogar.",
    sociability: { malesDogs: 85, femaleDogs: 85, cats: 30, men: 95, women: 95, children: 60, elderly: 55 },
    objects: baseObjects,
    personality: "Alegre, juguetón y activo. Muy orientado a las personas, cariñoso y paciente.",
    adoptionUrl: "https://www.instagram.com/p/DWExCnRCr1v/",
  },
  {
    id: 9, name: "Tom", gender: "Macho", size: "Grande",
    birth: "6/2021", age: "5 años y 1 mes", ageMonths: 61,
    location: "SPAC Torredembarra", ppp: false, breed: "Mestizo",
    image: tom[0], gallery: tom,
    ageNeeds: "Adulto con energía alta. Necesita ejercicio y trabajo con correa.",
    personalNeeds: "Tira mucho, aún aprendiendo a caminar con correa. Paciencia y refuerzo positivo.",
    environmentNeeds: "Necesita una familia paciente que le enseñe una vida en libertad.",
    sociability: { malesDogs: 70, femaleDogs: 90, cats: 30, men: 85, women: 90, children: 60, elderly: 55 },
    objects: [
      { label: "Coches", known: true },
      { label: "Camiones", known: true },
      { label: "Bicicletas", known: false },
      { label: "Jaula", known: false },
      { label: "Transportín", known: false },
      { label: "Correa", known: false },
    ],
    personality: "Carácter de cachorrón: juguetón, cariñoso y con un corazón enorme. Rescatado de la calle, necesita una familia paciente.",
    adoptionUrl: "https://www.instagram.com/p/CrgV-8HoB6w/",
  },
];

export const juryMatches: Record<JurorId, Match[]> = {
  gabriel: [
    { petId: 1, percent: 82, reason: "Adulto joven, tamaño mediano y energía media. Ritmo moderado, se relaja y tira poco. Sociable con machos, hembras y personas. Para mí, el mejor pre-match." },
    { petId: 2, percent: 79, reason: "Energía media y ritmo moderado. No tira. Atención alta. Muy sociable con personas y compatible con niños. Perfil estable y versátil." },
    { petId: 3, percent: 75, reason: "Muy buen perfil general: energía media, ritmo moderado, se relaja, no tira. Descrito en la BBDD como «ultra bueno y cariñoso»." },
  ],
  elena: [
    { petId: 3, percent: 87, reason: "Primera opción: energía media, ritmo moderado, se relaja y no tira. Cariñoso y sociable." },
    { petId: 4, percent: 84, reason: "Más aventurera. Activa, juguetona y divertida. Le gusta pasear y jugar en libertad. Cariñosa y orientada a las personas." },
    { petId: 5, percent: 79, reason: "Muy activa y juguetona. Vinculada a las personas. Pierde puntos por su comportamiento juvenil y carácter fuerte con otros perros." },
  ],
  sergi: [
    { petId: 6, percent: 93, reason: "El mejor match: joven, mediana, sociable, pasea sin tirar. Energía media con capacidad de desconexión — clave para acompañar actividad y luego relajarse." },
    { petId: 7, percent: 89, reason: "Match deportivo. Le encanta correr, energía alta y paseos rápidos. Muy cariñosa. Después de liberar energía sabe calmarse, olfatear y explorar." },
    { petId: 8, percent: 85, reason: "Alegre, juguetón y activo. Sociable y orientado a las personas. Pierde puntos por energía juvenil y encaje con su perro actual." },
  ],
  publico: [
    { petId: 9, percent: 88, reason: "Nos encantaría conocerte y ayudarte a encontrar a la mascota que realmente encaje contigo, según tus gustos y estilo de vida." },
  ],
};

export const getPetById = (id: number) => pets.find((p) => p.id === id)!;
