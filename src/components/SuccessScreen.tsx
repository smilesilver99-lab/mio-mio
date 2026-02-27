import { motion } from "framer-motion";
import ConfettiHearts from "./ConfettiHearts";
import FloatingHearts from "./FloatingHearts";
import miImagen8 from "@/assets/mi-imagen8.png";
import { ArrowLeft } from "lucide-react";

interface SuccessScreenProps {
  onReset: () => void;
}

const SuccessScreen = ({ onReset }: SuccessScreenProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative flex flex-col items-center justify-center min-h-screen bg-background-bright overflow-hidden"
    >
      <FloatingHearts count={20} />
      <ConfettiHearts count={40} />

      <div className="relative z-20 flex flex-col items-center text-center px-6">
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold text-foreground animate-glow mb-2 drop-shadow-lg"
        >
          ¡Sabía que dirías que <span className="inline-block text-5xl sm:text-7xl md:text-8xl">Sí</span>!
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 mb-8"
        >
          <img src={miImagen8} alt="Imagen éxito" className="h-[155px] w-auto mx-auto rounded-lg object-cover" style={{ height: 155 }} />
        </motion.div>

        

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-xl sm:text-2xl md:text-3xl text-foreground/90 font-semibold"
        >
          Ahora eres mío 💙✨
        </motion.p>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={onReset}
        className="fixed top-6 left-6 z-30 flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors text-sm font-semibold bg-foreground/10 hover:bg-foreground/20 rounded-full px-4 py-2 backdrop-blur-sm"
      >
        <ArrowLeft size={18} />
        Volver a intentarlo
      </motion.button>
    </motion.div>
  );
};

export default SuccessScreen;
