import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, CheckSquare, Briefcase, MessageSquare, Sparkles } from 'lucide-react';
import Flashcards from './components/Flashcards';
import Exam from './components/Exam';
import Cases from './components/Cases';
import Assistant from './components/Assistant';

type Tab = 'flashcards' | 'exam' | 'cases' | 'assistant';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('flashcards');
  const [bubbles, setBubbles] = useState<{ id: number; left: string; size: string; delay: string; duration: string }[]>([]);

  useEffect(() => {
    // Generate random bubbles
    const newBubbles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      size: `${Math.random() * 40 + 10}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 4 + 6}s`
    }));
    setBubbles(newBubbles);
  }, []);

  const tabs = [
    { id: 'flashcards', label: 'Tarjetas', icon: <BookOpen size={20} />, color: 'bg-yellow-400 text-blue-900' },
    { id: 'exam', label: 'Examen', icon: <CheckSquare size={20} />, color: 'bg-pink-400 text-white' },
    { id: 'cases', label: 'Casos', icon: <Briefcase size={20} />, color: 'bg-green-400 text-green-900' },
    { id: 'assistant', label: 'Asistente', icon: <MessageSquare size={20} />, color: 'bg-cyan-400 text-blue-900' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-300 via-blue-400 to-blue-600 font-sans text-gray-800 relative overflow-hidden pb-16">
      {/* Animated Bubbles */}
      {bubbles.map(bubble => (
        <div 
          key={bubble.id}
          className="bubble animate-float"
          style={{
            left: bubble.left,
            width: bubble.size,
            height: bubble.size,
            animationDelay: bubble.delay,
            animationDuration: bubble.duration
          }}
        />
      ))}

      {/* Decorative background elements (Sand at the bottom) */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-yellow-200/40 rounded-t-[100%] filter blur-xl z-0 pointer-events-none" />

      <header className="pt-8 pb-6 px-4 text-center relative z-10">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-flex items-center justify-center gap-3 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border-4 border-yellow-400 mb-4"
        >
          <Sparkles className="text-yellow-500" />
          <h1 className="text-2xl sm:text-3xl font-black text-blue-800 uppercase tracking-wider" style={{ textShadow: '1px 1px 0px #FDE047' }}>
            LGDNNA Submarina
          </h1>
          <Sparkles className="text-yellow-500" />
        </motion.div>
        <p className="text-blue-900 font-bold max-w-xl mx-auto bg-white/60 px-4 py-2 rounded-xl backdrop-blur-sm inline-block">
          Aprende sobre la Ley General de los Derechos de Niñas, Niños y Adolescentes de forma divertida.
        </p>
      </header>

      <nav className="flex justify-center px-4 mb-8 relative z-10">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 bg-white/80 backdrop-blur-md p-2 rounded-3xl shadow-md border-2 border-cyan-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl font-bold transition-all duration-300 ${
                activeTab === tab.id 
                  ? `${tab.color} shadow-lg scale-105 border-2 border-white/50` 
                  : 'bg-white/50 text-blue-800 hover:bg-white'
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="container mx-auto px-4 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'flashcards' && <Flashcards />}
            {activeTab === 'exam' && <Exam />}
            {activeTab === 'cases' && <Cases />}
            {activeTab === 'assistant' && <Assistant />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Watermark */}
      <div className="fixed bottom-4 right-4 z-50 pointer-events-none opacity-60">
        <span className="font-black text-2xl text-blue-900 tracking-widest uppercase" style={{ textShadow: '2px 2px 0px rgba(255,255,255,0.8)' }}>
          Miss Karu
        </span>
      </div>

      {/* Background Sea Characters */}
      <div className="fixed bottom-0 left-4 z-0 opacity-40 pointer-events-none w-32 h-40 bg-[url('https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f9ee.svg')] bg-contain bg-no-repeat bg-bottom" />
      <div className="fixed bottom-0 right-32 z-0 opacity-40 pointer-events-none w-28 h-40 bg-[url('https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f420.svg')] bg-contain bg-no-repeat bg-bottom" />
      <div className="fixed bottom-10 left-40 z-0 opacity-30 pointer-events-none w-24 h-32 bg-[url('https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f419.svg')] bg-contain bg-no-repeat bg-bottom" />
      <div className="fixed bottom-4 right-10 z-0 opacity-30 pointer-events-none w-28 h-36 bg-[url('https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f980.svg')] bg-contain bg-no-repeat bg-bottom" />
      <div className="fixed top-20 left-10 z-0 opacity-20 pointer-events-none w-24 h-32 bg-[url('https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f422.svg')] bg-contain bg-no-repeat bg-bottom" />
    </div>
  );
}

