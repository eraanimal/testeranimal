import { PawPrint } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { JurorId, getPetById } from "@/data/pets";
import { profileRecommendations } from "@/config/profileRecommendations";

interface Props {
  jurorId: JurorId;
  onDismiss: () => void;
  onAdopt: () => void;
}

const ProfileRecommendationPopup = ({ jurorId, onDismiss, onAdopt }: Props) => {
  const recommendation = profileRecommendations[jurorId];
  const pet = getPetById(recommendation.petId);

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onDismiss(); }}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl sm:rounded-3xl p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <PawPrint className="h-6 w-6" aria-hidden="true" />
        </div>
        <DialogTitle className="pr-4 text-xl font-extrabold leading-snug md:text-2xl">
          {recommendation.title}
        </DialogTitle>
        <img src={pet.image} alt={pet.name} className="mx-auto h-32 w-32 rounded-2xl object-cover" />
        <DialogDescription className="text-base leading-relaxed text-foreground">
          {recommendation.message}
        </DialogDescription>
        <div className="mt-2 grid gap-3">
          <button onClick={onAdopt} className="rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground button-shadow">
            Adoptarlo
          </button>
          <button onClick={onDismiss} className="rounded-full border-2 border-primary px-5 py-3 font-bold text-primary">
            Ver mis otros match
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileRecommendationPopup;