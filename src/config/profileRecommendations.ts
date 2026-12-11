import type { JurorId } from "@/data/pets";

export const profileRecommendations: Record<JurorId, { petId: number; title: string; message: string }> = {
  gabriel: {
    petId: 2,
    title: "David Martín · mejor recomendación Sky",
    message: "«David, Sky ya tiene el espíritu aventurero. Solo falta que pongas tus conocimientos tecnológicos a trabajar en su nueva patita biónica, ya que le atropelló un coche y la tiene torcita. ¿Aceptas el reto?»",
  },
  elena: {
    petId: 3,
    title: "Gemma Solé · Fock",
    message: "«Gemma, Fock es una inversión de alta rentabilidad emocional. Eso sí, ve preparando una ronda de financiación para snacks y premios».",
  },
  sergi: {
    petId: 6,
    title: "Jordi Colet · Marla",
    message: "«Jordi, ¿una cerveza en la Plaça de la Font o una escapada a la montaña? Marla tiene tres años y es compatible con ambos planes. Tú eliges».",
  },
  publico: {
    petId: 9,
    title: "Público · Tom",
    message: "«Tom tiene cinco años, pero todavía no ha recibido la notificación de que ha dejado de ser un cachorro. Experto en mimos y en tomarse la vida con calma».",
  },
};