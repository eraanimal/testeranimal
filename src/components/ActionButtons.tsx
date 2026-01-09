import { motion } from "framer-motion";
import { X, RotateCcw, Bookmark, Star, PawPrint } from "lucide-react";

interface ActionButtonsProps {
  onNope: () => void;
  onLike: () => void;
  onUndo: () => void;
  onSuperLike: () => void;
  canUndo: boolean;
}

const ActionButtons = ({ onNope, onLike, onUndo, onSuperLike, canUndo }: ActionButtonsProps) => {
  return (
    <div className="flex items-center justify-center gap-4">
      {/* Undo Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onUndo}
        disabled={!canUndo}
        className={`action-button border-2 ${
          canUndo 
            ? "border-accent bg-accent/10 text-accent hover:bg-accent/20" 
            : "border-muted bg-muted/50 text-muted-foreground cursor-not-allowed"
        }`}
      >
        <RotateCcw className="w-6 h-6" />
      </motion.button>

      {/* Nope Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onNope}
        className="action-button-large border-2 border-nope bg-nope/10 text-nope hover:bg-nope nope-shadow hover:text-nope-foreground transition-colors"
      >
        <X className="w-8 h-8" strokeWidth={3} />
      </motion.button>

      {/* Super Like Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onSuperLike}
        className="action-button border-2 border-superlike bg-superlike/10 text-superlike hover:bg-superlike hover:text-superlike-foreground transition-colors"
      >
        <Star className="w-6 h-6" fill="currentColor" />
      </motion.button>

      {/* Like Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onLike}
        className="action-button-large border-2 border-like bg-like/10 text-like hover:bg-like like-shadow hover:text-like-foreground transition-colors"
      >
        <PawPrint className="w-8 h-8" fill="currentColor" />
      </motion.button>

      {/* Save Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="action-button border-2 border-info bg-info/10 text-info hover:bg-info/20"
      >
        <Bookmark className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default ActionButtons;
