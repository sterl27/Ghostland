import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <div className="relative z-10 flex flex-col items-center pt-24 pb-12 text-center space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Badge variant="purple">Advanced AI Analysis</Badge>
      </motion.div>

      <motion.div 
        className="space-y-1"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 drop-shadow-2xl">
          Sad Sad<br />City
        </h1>
        <p className="text-xl tracking-[0.2em] text-neutral-400 uppercase font-light">
          Ghostland Observatory
        </p>
      </motion.div>
    </div>
  );
}
