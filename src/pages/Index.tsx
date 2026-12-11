import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pet, Match, JurorId, juryMatches, getPetById } from "@/data/pets";
import Header from "@/components/Header";
import WelcomeScreen from "@/components/WelcomeScreen";
import ProfileSelect from "@/components/ProfileSelect";
import MatchResults from "@/components/MatchResults";
import PetProfile from "@/components/PetProfile";
import ContactScreen from "@/components/ContactScreen";
import ProfileRecommendationPopup from "@/components/ProfileRecommendationPopup";

const Index = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [jurorId, setJurorId] = useState<JurorId | null>(null);
  const [selected, setSelected] = useState<{ pet: Pet; match: Match } | null>(null);
  const [showContact, setShowContact] = useState(false);
  const [showRecommendation, setShowRecommendation] = useState(false);

  const handleSelectProfile = (id: JurorId) => {
    setJurorId(id);
    setShowRecommendation(true);
  };

  const handleSelectPet = (pet: Pet) => {
    if (!jurorId) return;
    const match = juryMatches[jurorId].find((m) => m.petId === pet.id)!;
    setSelected({ pet, match });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <AnimatePresence>
        {showWelcome && <WelcomeScreen onEnter={() => setShowWelcome(false)} />}
      </AnimatePresence>

      <Header />

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          {!jurorId ? (
            <motion.div key="select">
              <ProfileSelect onSelect={handleSelectProfile} />
            </motion.div>
          ) : (
            <motion.div key="results">
              <MatchResults
                jurorId={jurorId}
                onSelectPet={(pet) => handleSelectPet(pet)}
                onBack={() => setJurorId(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {jurorId && showRecommendation && (
        <ProfileRecommendationPopup
          jurorId={jurorId}
          onDismiss={() => setShowRecommendation(false)}
          onAdopt={() => {
            setShowRecommendation(false);
            setShowContact(true);
          }}
        />
      )}

      <AnimatePresence>
        {selected && (
          <PetProfile
            pet={selected.pet}
            match={selected.match}
            onClose={() => setSelected(null)}
            onAdopt={() => setShowContact(true)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showContact && <ContactScreen onClose={() => setShowContact(false)} />}
      </AnimatePresence>
    </div>
  );
};

export default Index;
