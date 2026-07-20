import { motion } from "framer-motion";
import {
  ArrowLeft,
  Globe,
  Instagram,
  Mail,
  Linkedin,
  Youtube,
  MessageCircle,
  Music2,
} from "lucide-react";
import { eranimalContact } from "@/config/contact";

interface Props {
  onClose: () => void;
}

type Item = {
  label: string;
  value: string;
  href: string;
  icon: any;
  external: boolean;
  accent: string;
};

const items: Item[] = [
  {
    label: "WhatsApp",
    value: eranimalContact.whatsapp,
    href: eranimalContact.whatsappUrl,
    icon: MessageCircle,
    external: true,
    accent: "text-primary",
  },
  {
    label: "Email",
    value: eranimalContact.email,
    href: `mailto:${eranimalContact.email}`,
    icon: Mail,
    external: false,
    accent: "text-accent",
  },
  {
    label: "Web",
    value: eranimalContact.website,
    href: eranimalContact.website,
    icon: Globe,
    external: true,
    accent: "text-primary",
  },
  {
    label: "LinkedIn",
    value: eranimalContact.linkedin,
    href: eranimalContact.linkedin,
    icon: Linkedin,
    external: true,
    accent: "text-accent",
  },
  {
    label: "YouTube",
    value: eranimalContact.youtube,
    href: eranimalContact.youtube,
    icon: Youtube,
    external: true,
    accent: "text-primary",
  },
  {
    label: "Instagram",
    value: eranimalContact.instagram,
    href: eranimalContact.instagram,
    icon: Instagram,
    external: true,
    accent: "text-accent",
  },
  {
    label: "TikTok",
    value: eranimalContact.tiktok,
    href: eranimalContact.tiktok,
    icon: Music2,
    external: true,
    accent: "text-primary",
  },
];

const ContactScreen = ({ onClose }: Props) => {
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
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.1 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border-2 border-border card-shadow text-left transition-colors hover:border-primary"
              >
                <div
                  className={`w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 ${item.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-bold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground truncate">{item.value}</p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default ContactScreen;