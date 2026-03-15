import { useState } from 'react';
import { motion } from 'motion/react';
import { examQuestions } from '../data/exam';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

const CHARACTERS = [
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f9ee.svg", // Esponja
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f420.svg", // Pez tropical
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f419.svg", // Pulpo
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f980.svg", // Cangrejo
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f422.svg", // Tortuga
  "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f40c.svg"  // Caracol
];

export default function Exam() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === examQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < examQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const restart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    let resultImg = "";
    let resultMsg = "";
    if (score >= 25) {
      resultImg = CHARACTERS[0]; // Esponja
      resultMsg = "¡Excelente trabajo! Eres un experto en la LGDNNA.";
    } else if (score >= 15) {
      resultImg = CHARACTERS[1]; // Pez
      resultMsg = "¡Buen intento! Sigue estudiando para mejorar.";
    } else {
      resultImg = CHARACTERS[2]; // Pulpo
      resultMsg = "Necesitas repasar más las tarjetas de estudio.";
    }

    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border-4 border-yellow-400 max-w-2xl mx-auto mt-8 relative z-10">
        <img src={resultImg} alt="Result Character" className="w-32 h-32 object-contain mb-4 drop-shadow-lg" referrerPolicy="no-referrer" />
        <h2 className="text-3xl font-black text-blue-800 mb-4 uppercase tracking-wider">¡Examen Terminado!</h2>
        <div className="text-6xl font-black text-red-500 mb-6 drop-shadow-md">
          {score} / {examQuestions.length}
        </div>
        <p className="text-xl font-bold text-gray-700 mb-8 text-center">
          {resultMsg}
        </p>
        <button 
          onClick={restart}
          className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-black py-3 px-8 rounded-xl text-lg transition-colors shadow-md border-2 border-yellow-500 uppercase"
        >
          Volver a intentar
        </button>
      </div>
    );
  }

  const question = examQuestions[currentQuestion];
  const characterImg = CHARACTERS[currentQuestion % CHARACTERS.length];

  return (
    <div className="w-full max-w-3xl mx-auto p-4 relative z-10">
      <div className="flex justify-between items-center mb-6 bg-white/80 backdrop-blur-sm p-4 rounded-2xl border-2 border-cyan-300 shadow-sm">
        <span className="font-black text-blue-800 uppercase">Pregunta {currentQuestion + 1} de {examQuestions.length}</span>
        <span className="font-black text-green-600 uppercase">Puntuación: {score}</span>
      </div>

      <motion.div 
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border-4 border-yellow-400 p-6 sm:p-8 mb-6 relative"
      >
        <img src={characterImg} alt="Character" className="absolute -top-10 -right-4 w-20 h-20 object-contain drop-shadow-md rotate-12" referrerPolicy="no-referrer" />
        
        <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-6 leading-relaxed pr-12">
          {question.question}
        </h3>

        <div className="flex flex-col gap-4">
          {question.options.map((option, index) => {
            let btnClass = "text-left p-4 rounded-xl border-2 transition-all font-bold text-lg ";
            let icon = null;

            if (!isAnswered) {
              btnClass += "border-cyan-200 hover:border-yellow-400 hover:bg-yellow-50 text-gray-700 bg-white";
            } else {
              if (index === question.correct) {
                btnClass += "border-green-500 bg-green-100 text-green-800 shadow-md";
                icon = <CheckCircle2 className="text-green-600 shrink-0" size={28} />;
              } else if (index === selectedOption) {
                btnClass += "border-red-500 bg-red-100 text-red-800 shadow-md";
                icon = <XCircle className="text-red-600 shrink-0" size={28} />;
              } else {
                btnClass += "border-gray-200 bg-gray-50 text-gray-400 opacity-60";
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={isAnswered}
                className={`flex items-center justify-between gap-4 ${btnClass}`}
              >
                <span>{option}</span>
                {icon}
              </button>
            );
          })}
        </div>
      </motion.div>

      {isAnswered && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end"
        >
          <button
            onClick={nextQuestion}
            className="bg-pink-500 hover:bg-pink-600 text-white font-black py-3 px-8 rounded-xl text-lg transition-colors shadow-lg border-2 border-pink-600 uppercase"
          >
            {currentQuestion < examQuestions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
