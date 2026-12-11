import { describe, expect, it } from "vitest";
import { profileRecommendations } from "./profileRecommendations";
import { getPetById, juryMatches } from "@/data/pets";

describe("Profile recommendations", () => {
  it.each([
    ["gabriel", "Sky"],
    ["elena", "Foc"],
    ["sergi", "Marla"],
    ["publico", "Tom"],
  ] as const)("recommends the requested dog for %s", (profile, name) => {
    const recommendation = profileRecommendations[profile];
    expect(getPetById(recommendation.petId).name).toBe(name);
    expect(juryMatches[profile].some((match) => match.petId === recommendation.petId)).toBe(true);
  });
});