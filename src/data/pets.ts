import pet1 from "@/assets/pets/pet1.jpg";
import pet2 from "@/assets/pets/pet2.jpg";
import pet3 from "@/assets/pets/pet3.jpg";
import pet4 from "@/assets/pets/pet4.jpg";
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
    name: "Charlie",
    age: "2 years",
    breed: "Golden Retriever",
    distance: "2 miles away",
    shelter: "Happy Paws Shelter",
    description: "Charlie is a playful and loving pup who adores belly rubs and long walks in the park. He's great with kids and other dogs!",
    image: pet1,
    traits: ["Playful", "Friendly", "Trained"],
  },
  {
    id: 2,
    name: "Luna",
    age: "1 year",
    breed: "Bengal Cat",
    distance: "4 miles away",
    shelter: "Feline Friends Rescue",
    description: "Luna is a curious and affectionate cat who loves to explore. She enjoys sunny spots and gentle cuddles.",
    image: pet2,
    traits: ["Curious", "Gentle", "Indoor"],
  },
  {
    id: 3,
    name: "Max",
    age: "3 years",
    breed: "Beagle",
    distance: "1 mile away",
    shelter: "Second Chance Shelter",
    description: "Max is an energetic and loyal companion who loves outdoor adventures. He's well-trained and great with families.",
    image: pet3,
    traits: ["Energetic", "Loyal", "Good with kids"],
  },
  {
    id: 4,
    name: "Nova",
    age: "4 months",
    breed: "Siberian Husky",
    distance: "6 miles away",
    shelter: "Northern Rescue",
    description: "Nova is a fluffy bundle of joy with the most beautiful blue eyes. She's learning fast and loves playtime!",
    image: pet4,
    traits: ["Puppy", "Active", "Smart"],
  },
  {
    id: 5,
    name: "Shadow",
    age: "1.5 years",
    breed: "Black Labrador",
    distance: "3 miles away",
    shelter: "Loving Hearts Animal Rescue",
    description: "Shadow is a gentle soul with soulful eyes. He's calm, affectionate, and makes the perfect cuddle buddy.",
    image: pet5,
    traits: ["Calm", "Affectionate", "Gentle"],
  },
];
