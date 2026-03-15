import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

const AVATAR_IMG = "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f42c.svg"; // Delfín

export default function Assistant() {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: '¡Hola! Soy tu asistente de estudio marino. Pregúntame cualquier duda sobre la Ley General de los Derechos de Niñas, Niños y Adolescentes.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "Eres un asistente educativo marino amigable y experto en la Ley General de los Derechos de Niñas, Niños y Adolescentes de México. Responde de manera entusiasta, alegre y con referencias al océano y la vida marina. Si te piden un caso de estudio, hazlo estilo pregunta con opción múltiple y señala la respuesta correcta.",
        },
      });

      const response = await chat.sendMessage({ message: userMessage });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text || '¡Rayos y centellas! Hubo un error al generar la respuesta.' }]);
    } catch (error) {
      console.error("Error calling Gemini:", error);
      setMessages(prev => [...prev, { role: 'model', text: '¡Salsa tártara! Tuve un problema al procesar tu solicitud. Intenta de nuevo.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[70vh] max-h-[800px] w-full max-w-3xl mx-auto bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border-4 border-yellow-400 overflow-hidden relative z-10">
      <div className="bg-yellow-400 p-4 text-blue-900 flex items-center gap-3 border-b-4 border-yellow-500">
        <img src={AVATAR_IMG} alt="Asistente" className="w-10 h-10 object-contain drop-shadow-md" referrerPolicy="no-referrer" />
        <h2 className="text-xl font-black uppercase tracking-wider">Asistente Marino</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-cyan-50/80">
        {messages.map((msg, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-md ${msg.role === 'user' ? 'bg-pink-400 text-white' : 'bg-yellow-100 border-2 border-yellow-400'}`}>
                {msg.role === 'user' ? <User size={24} /> : <img src={AVATAR_IMG} alt="Asistente" className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />}
              </div>
              <div className={`p-4 rounded-2xl shadow-md ${msg.role === 'user' ? 'bg-pink-400 text-white rounded-tr-none' : 'bg-white text-gray-800 border-2 border-yellow-300 rounded-tl-none'}`}>
                <p className="whitespace-pre-wrap leading-relaxed font-medium">{msg.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="flex gap-3 max-w-[85%] flex-row">
              <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-yellow-100 border-2 border-yellow-400 shadow-md">
                <img src={AVATAR_IMG} alt="Asistente" className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="p-4 rounded-2xl bg-white text-gray-800 border-2 border-yellow-300 rounded-tl-none shadow-md flex items-center gap-2">
                <Loader2 className="animate-spin text-yellow-500" size={20} />
                <span className="font-medium">Buscando en el océano de conocimiento...</span>
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t-4 border-yellow-200">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pregúntale al asistente marino..."
            className="flex-1 border-2 border-cyan-200 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 transition-all font-medium"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-200 disabled:text-gray-400 text-blue-900 p-3 rounded-xl transition-colors flex items-center justify-center shadow-md"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

