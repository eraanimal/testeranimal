import pet1 from "@/assets/pets/pet1.png";
import pet2 from "@/assets/pets/pet2.png";
import pet3 from "@/assets/pets/pet3.png";
import pet4 from "@/assets/pets/pet4.png";
import pet5 from "@/assets/pets/pet5.jpg";

export interface Pet {
  id: number;
  name: string;
  age: string;
  breed: string;
  distance: string;
  shelter: string;
  description: string;
  image: string;
  traits: string[];
}

export const pets: Pet[] = [
  {
    id: 1,
    name: "Maya",
    age: "3 años",
    breed: "Mastín Español",
    distance: "2 km",
    shelter: "Protectora Patitas Felices",
    description: "Maya es una perra tranquila y cariñosa que adora los paseos largos. Es muy buena con niños y otros perros.",
    image: pet1,
    traits: ["Tranquila", "Cariñosa", "Sociable"],
  },
  {
    id: 2,
    name: "Trina",
    age: "2 años",
    breed: "Gato Común Europeo",
    distance: "4 km",
    shelter: "Refugio Felino Amigos",
    description: "Trina es una gata curiosa y afectuosa que busca un hogar tranquilo. Le encanta tomar el sol y los mimos.",
    image: pet2,
    traits: ["Curiosa", "Cariñosa", "Tranquila"],
  },
  {
    id: 3,
    name: "Otto",
    age: "2 años",
    breed: "Mestizo",
    distance: "1 km",
    shelter: "Segunda Oportunidad",
    description: "Otto es un perro activo y leal que disfruta de las aventuras al aire libre. Está muy bien entrenado.",
    image: pet3,
    traits: ["Activo", "Leal", "Entrenado"],
  },
  {
    id: 4,
    name: "Mara",
    age: "5 años",
    breed: "Mestiza",
    distance: "3 km",
    shelter: "Rescate Animal Norte",
    description: "Mara es una perra alegre y juguetona con mucha energía. Tiene ojos únicos y un corazón enorme.",
    image: pet4,
    traits: ["Alegre", "Juguetona", "Especial"],
  },
  {
    id: 5,
    name: "Michi",
    age: "1 año",
    breed: "Gato Común Europeo",
    distance: "2 km",
    shelter: "Gatitos Abandonados",
    description: "Michi es un gatito dulce y tranquilo que busca una familia amorosa. Es muy limpio y ordenado.",
    image: pet5,
    traits: ["Dulce", "Tranquilo", "Limpio"],
  },
];
