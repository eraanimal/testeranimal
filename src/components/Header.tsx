import { PawPrint, User, MessageCircle } from "lucide-react";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors">
        <User className="w-5 h-5 text-foreground" />
      </button>

      <div className="flex items-center gap-2">
        <PawPrint className="w-8 h-8 text-primary" />
        <h1 className="text-2xl font-extrabold text-gradient">Eranimal</h1>
      </div>

      <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors relative">
        <MessageCircle className="w-5 h-5 text-foreground" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full text-[10px] font-bold text-accent-foreground flex items-center justify-center">
          3
        </span>
      </button>
    </header>
  );
};

export default Header;
