import { motion } from "framer-motion";
import {
  ArrowLeft,
  Globe,
  Instagram,
  Mail,
  Phone,
  Linkedin,
  Music2,
} from "lucide-react";
import { eranimalContact } from "@/config/contact";

interface Props {
  onClose: () => void;
}

type Item = {
  key: keyof typeof eranimalContact;
  label: string;
  icon: any;
  href: (v: string) => string;
  accent: string;
};

const items: Item[] = [
  { key: "website", label: "Web", icon: Globe, href: (v) => v, accent: "text-primary" },
  { key: "instagram", label: "Instagram", icon: Instagram, href: (v) => v, accent: "text-accent" },
  { key: "email", label: "Email", icon: Mail, href: (v) => `mailto:${v}`, accent: "text-primary" },
  { key: "phone", label: "Teléfono", icon: Phone, href: (v) => `tel:${v}`, accent: "text-accent" },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin, href: (v) => v, accent: "text-primary" },
  { key: "tiktok", label: "TikTok", icon: Music2, href: (v) => v, accent: "text-accent" },
];

const ContactScreen = ({ onClose }: Props) => {
  const handleClick = (item: Item) => {
    const value = eranimalContact[item.key];
    if (!value) return;
    const href = item.href(value);
    if (item.key === "email" || item.key === "phone") {
      window.location.href = href;
    } else {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 260 }}
      className="fixed inset-0 z-50 bg-background overflow-y-auto"
    >
      <div className="max-w-2xl mx-auto px-5 py-6">
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Volver
        </button>

        <div className="text-center mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">
            Empieza tu adopción
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground">
            Contacta con Eranimal
          </h1>
          <p className="text-sm text-muted-foreground mt-4 max-w-md mx-auto">
            Elige el canal que prefieras y te acompañaremos en todo el proceso.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {items.map((item, i) => {
            const Icon = item.icon;
            const value = eranimalContact[item.key];
            const disabled = !value;
            return (
              <motion.button
                key={item.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.1 }}
                whileHover={disabled ? undefined : { y: -2 }}
                whileTap={disabled ? undefined : { scale: 0.98 }}
                onClick={() => handleClick(item)}
                disabled={disabled}
                className={`flex items-center gap-4 p-4 rounded-2xl bg-white border-2 border-border card-shadow text-left transition-colors ${
                  disabled ? "opacity-60 cursor-not-allowed" : "hover:border-primary"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 ${item.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-base font-bold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {value || "Próximamente"}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default ContactScreen;