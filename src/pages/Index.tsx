import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingHearts from "@/components/FloatingHearts";
import miImagen from "@/assets/mi-imagen.png";
import miImagen1 from "@/assets/mi-imagen1.png";
import miImagen2 from "@/assets/mi-imagen2.png";
import miImagen3 from "@/assets/mi-imagen3.png";
import miImagen4 from "@/assets/mi-imagen4.png";
import miImagen5 from "@/assets/mi-imagen5.png";
import miImagen6 from "@/assets/mi-imagen6.png";
import miImagen7 from "@/assets/mi-imagen7.png";
import SuccessScreen from "@/components/SuccessScreen";

const Index = () => {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState<{ top?: string; left?: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const yesRef = useRef<HTMLButtonElement | null>(null);
  // Cap the growth so that once runaway starts (noCount >= 7)
  // the "Sí" button only grows one more time and then stops.
  const maxYesGrowthCount = 7;
  const yesScale = 1 + Math.min(noCount, maxYesGrowthCount) * 0.25;
  // Use padding/fontSize instead of CSS transform scale so layout updates
  const basePaddingX = 32; // matches tailwind px-8
  const baseFontSize = 20; // approximate for text-xl
  const yesPadding = basePaddingX * yesScale;
  const yesFont = baseFontSize * yesScale;
  // Shrink the No button slightly with each click (not too much)
  const baseNoPaddingX = 24; // smaller than Sí (was 32)
  const baseNoFont = 18; // smaller than Sí (was 20)
  const shrinkStep = 0.03; // amount to shrink per click
  const maxShrink = 0.85; // don't shrink below this scale
  const noScale = Math.max(maxShrink, 1 - noCount * shrinkStep);
  const noPadding = baseNoPaddingX * noScale;
  const noFont = baseNoFont * noScale;
  const noTexts = [
    "No 😢",
    "¿En serio? 🥺",
    "Eso dolió poquito 😢",
    "Dime que es broma 😳",
    "Te estás equivocando 😏",
    "Piénsalo otra vez 😭",
    "Última oportunidad 😤",
    "Atrápame 😜",
  ];
  const noLabel = noTexts[Math.min(noCount, noTexts.length - 1)];
  const isRunaway = noCount >= 7;

  const images = [miImagen, miImagen1, miImagen2, miImagen3, miImagen4, miImagen5, miImagen6, miImagen7];
  const currentImage = images[Math.min(noCount, images.length - 1)];

  const moveNoButton = useCallback(() => {
    const margin = 80;
    const maxW = window.innerWidth - margin;
    const maxH = window.innerHeight - margin;
    const yesRect = yesRef.current?.getBoundingClientRect();
    const minDistance = 180; // minimum distance in pixels from the center of the Yes button

    let attempt = 0;
    let newLeft: number | undefined;
    let newTop: number | undefined;
    const tries = 30;

    while (attempt < tries) {
      const left = margin / 2 + Math.random() * (maxW - margin);
      const top = margin / 2 + Math.random() * (maxH - margin);

      if (yesRect) {
        const yesCenterX = yesRect.left + yesRect.width / 2;
        const yesCenterY = yesRect.top + yesRect.height / 2;
        // approximate runaway button center using typical button size (adjust if needed)
        const candidateCenterX = left + 80; // approximate half width
        const candidateCenterY = top + 28; // approximate half height
        const dx = candidateCenterX - yesCenterX;
        const dy = candidateCenterY - yesCenterY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist >= minDistance) {
          newLeft = left;
          newTop = top;
          break;
        }
      } else {
        newLeft = left;
        newTop = top;
        break;
      }

      attempt++;
    }

    if (newLeft === undefined || newTop === undefined) {
      newLeft = margin / 2 + Math.random() * (maxW - margin);
      newTop = margin / 2 + Math.random() * (maxH - margin);
    }

    setNoPosition({ top: `${newTop}px`, left: `${newLeft}px` });
  }, []);

  const handleNo = () => {
    const next = noCount + 1;
    setNoCount(next);
    if (next >= 7) {
      moveNoButton();
    }
  };

  const handleMouseEnterNo = () => {
    if (isRunaway) {
      moveNoButton();
    }
  };

  // For mobile: move on touch start
  const handleTouchStartNo = (e: React.TouchEvent) => {
    if (isRunaway) {
      e.preventDefault();
      moveNoButton();
    }
  };

  const handleReset = () => {
    setAccepted(false);
    setNoCount(0);
    setNoPosition(null);
  };

  if (accepted) {
    return <SuccessScreen onReset={handleReset} />;
  }

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center min-h-screen bg-background overflow-hidden"
    >
      <FloatingHearts />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.h1
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground mb-12 drop-shadow-lg"
        >
          ¿Quieres ser mío?
        </motion.h1>

        <motion.div
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 120 }}
          className="mb-6"
        >
          <img
            src={currentImage}
            alt="Mi imagen"
            className="h-[155px] w-auto mx-auto rounded-lg object-cover"
            style={{ height: "155px" }}
          />
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
          {/* Botón Sí */}
          <motion.button
            ref={yesRef}
            layout
            animate={{ paddingLeft: yesPadding, paddingRight: yesPadding, fontSize: yesFont }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            onClick={() => setAccepted(true)}
            className="min-w-[160px] py-4 rounded-2xl bg-success text-success-foreground font-bold shadow-lg hover:shadow-xl transition-shadow cursor-pointer select-none"
            whileHover={{ paddingLeft: yesPadding * 1.05, paddingRight: yesPadding * 1.05, fontSize: yesFont * 1.05 }}
            whileTap={{ paddingLeft: yesPadding * 0.95, paddingRight: yesPadding * 0.95, fontSize: yesFont * 0.95 }}
            style={{ paddingLeft: yesPadding, paddingRight: yesPadding, fontSize: yesFont }}
          >
            Sí 💙
          </motion.button>

          {/* Botón No - inline or runaway */}
          {!isRunaway && (
            <motion.button
              layout
              onClick={handleNo}
              className="min-w-[120px] py-4 rounded-2xl bg-destructive text-destructive-foreground font-bold shadow-lg hover:shadow-xl transition-shadow cursor-pointer select-none"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              animate={{ paddingLeft: noPadding, paddingRight: noPadding, fontSize: noFont }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              style={{ paddingLeft: noPadding, paddingRight: noPadding, fontSize: noFont }}
            >
              {noLabel}
            </motion.button>
          )}
        </div>
      </div>

      {/* Runaway No button */}
      <AnimatePresence>
        {isRunaway && (
          <motion.button
            key="runaway-no"
            onClick={handleNo}
            onMouseEnter={handleMouseEnterNo}
            onTouchStart={handleTouchStartNo}
            animate={
              noPosition
                ? { top: noPosition.top, left: noPosition.left, paddingLeft: noPadding, paddingRight: noPadding, fontSize: noFont }
                : { paddingLeft: noPadding, paddingRight: noPadding, fontSize: noFont }
            }
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="fixed z-50 min-w-[120px] py-4 rounded-2xl bg-destructive text-destructive-foreground font-bold shadow-lg cursor-pointer select-none"
            style={noPosition ? { position: "fixed", paddingLeft: noPadding, paddingRight: noPadding, fontSize: noFont, minWidth: 120 } : { paddingLeft: noPadding, paddingRight: noPadding, fontSize: noFont, minWidth: 120 }}
          >
            {noLabel}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
