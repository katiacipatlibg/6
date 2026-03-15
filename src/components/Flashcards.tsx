import { useState } from 'react';
import { motion } from 'motion/react';
import { flashcards } from '../data/flashcards';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

const CHARACTERS = [
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f9ee.svg", // Esponja
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f420.svg", // Pez tropical
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f419.svg", // Pulpo
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f980.svg", // Cangrejo
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f422.svg", // Tortuga
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f40c.svg"  // Caracol
];

export default function Flashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 150);
  };

  const card = flashcards[currentIndex];
  const characterImg = CHARACTERS[currentIndex % CHARACTERS.length];

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-4">
      <div className="mb-4 text-lg font-bold text-blue-800 bg-yellow-200 px-4 py-1 rounded-full border-2 border-blue-800">
        Tarjeta {currentIndex + 1} de {flashcards.length}
      </div>
      
      <div 
        className="relative w-full aspect-[4/3] sm:aspect-[3/2] cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <motion.div
          className="w-full h-full relative"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        >
          {/* Front */}
          <div 
            className="absolute w-full h-full bg-white border-4 border-blue-500 rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center text-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="absolute top-4 left-4 text-blue-500 font-bold text-xl">{card.article}</div>
            <img src={characterImg} alt="Character" className="absolute top-4 right-4 w-16 h-16 object-contain opacity-90 drop-shadow-md" referrerPolicy="no-referrer" />
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mt-4">{card.front}</h3>
            <div className="absolute bottom-4 right-4 text-gray-400 flex items-center gap-1">
              <RotateCcw size={16} /> <span className="text-sm">Toca para voltear</span>
            </div>
          </div>

          {/* Back */}
          <div 
            className="absolute w-full h-full bg-yellow-100 border-4 border-red-500 rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center text-center" 
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="absolute top-4 left-4 text-red-500 font-bold text-xl">{card.article}</div>
            <img src={characterImg} alt="Character" className="absolute top-4 right-4 w-16 h-16 object-contain opacity-90 drop-shadow-md" referrerPolicy="no-referrer" />
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-4">{card.back}</h3>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between w-full mt-8 gap-4">
        <button 
          onClick={prevCard}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
        >
          <ChevronLeft size={24} /> Anterior
        </button>
        <button 
          onClick={nextCard}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
        >
          Siguiente <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
