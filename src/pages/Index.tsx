import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pets, Pet } from "@/data/pets";
import SwipeCard from "@/components/SwipeCard";
import ActionButtons from "@/components/ActionButtons";
import Header from "@/components/Header";
import EmptyState from "@/components/EmptyState";
import MatchOverlay from "@/components/MatchOverlay";

const Index = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipedPets, setSwipedPets] = useState<{ pet: Pet; direction: "left" | "right" }[]>([]);
  const [matchedPet, setMatchedPet] = useState<Pet | null>(null);
  const [swipeAnimation, setSwipeAnimation] = useState<"left" | "right" | null>(null);

  const currentPets = pets.slice(currentIndex, currentIndex + 2);
  const canUndo = swipedPets.length > 0;

  const handleSwipe = useCallback(
    (direction: "left" | "right") => {
      if (currentIndex >= pets.length) return;

      const pet = pets[currentIndex];
      setSwipedPets((prev) => [...prev, { pet, direction }]);
      setSwipeAnimation(direction);

      setTimeout(() => {
        setSwipeAnimation(null);
        setCurrentIndex((prev) => prev + 1);

        // Random chance of match on like
        if (direction === "right" && Math.random() > 0.5) {
          setTimeout(() => setMatchedPet(pet), 300);
        }
      }, 400);
    },
    [currentIndex]
  );

  const handleUndo = useCallback(() => {
    if (swipedPets.length === 0) return;
    setSwipedPets((prev) => prev.slice(0, -1));
    setCurrentIndex((prev) => prev - 1);
  }, [swipedPets]);

  const handleReset = useCallback(() => {
    setCurrentIndex(0);
    setSwipedPets([]);
    setMatchedPet(null);
  }, []);

  const handleSuperLike = useCallback(() => {
    handleSwipe("right");
  }, [handleSwipe]);

  return (
    <div className="h-[100dvh] flex flex-col bg-background overflow-hidden">
      <Header />

      {/* Card Stack */}
      <div className="flex-1 relative px-4 pb-4">
        <div className="relative w-full h-full max-w-md mx-auto">
          {currentPets.length > 0 ? (
            <AnimatePresence>
              {currentPets.map((pet, index) => {
                const isTop = index === 0;
                return (
                  <motion.div
                    key={pet.id}
                    className="absolute inset-0"
                    style={{ zIndex: currentPets.length - index }}
                    animate={
                      isTop && swipeAnimation
                        ? {
                            x: swipeAnimation === "right" ? 500 : -500,
                            rotate: swipeAnimation === "right" ? 30 : -30,
                            opacity: 0,
                          }
                        : {}
                    }
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <SwipeCard
                      pet={pet}
                      onSwipe={handleSwipe}
                      isTop={isTop}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          ) : (
            <EmptyState onReset={handleReset} />
          )}
        </div>
      </div>

      {/* Action Buttons */}
      {currentPets.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="pb-8 pt-4 px-4"
        >
          <ActionButtons
            onNope={() => handleSwipe("left")}
            onLike={() => handleSwipe("right")}
            onUndo={handleUndo}
            onSuperLike={handleSuperLike}
            canUndo={canUndo}
          />
        </motion.div>
      )}

      {/* Match Overlay */}
      <MatchOverlay pet={matchedPet} onClose={() => setMatchedPet(null)} />
    </div>
  );
};

export default Index;
