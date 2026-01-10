
import React, { useState, useRef, useEffect } from 'react';
import { getBakeryAdvice } from '../services/geminiService';
import { Message } from '../types';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Buongiorno! Sono il Mastro Panificatore di ECFoP Velasca. Come posso aiutarti oggi con le tue curiosità culinarie?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await getBakeryAdvice(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Ops, si è rotto il lievito madre digitale. Riprova tra poco!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl mx-auto flex flex-col h-[600px] border border-orange-100">
      <div className="bg-orange-600 p-6 text-white flex items-center space-x-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
        </div>
        <div>
          <h2 className="text-xl font-bold">Velasca Bakery Assistant</h2>
          <p className="text-orange-100 text-sm">Chiedi consigli su pane e dolci</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              msg.role === 'user' 
              ? 'bg-orange-600 text-white rounded-tr-none' 
              : 'bg-white text-slate-800 shadow-sm rounded-tl-none border border-slate-100'
            }`}>
              <p className="text-sm md:text-base whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-slate-400 p-4 rounded-2xl rounded-tl-none border border-slate-100 animate-pulse text-sm">
              Il mastro sta pensando...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t bg-white">
        <form 
          className="flex space-x-2" 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Chiedi una ricetta o un consiglio..."
            className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 disabled:bg-slate-300 transition-colors"
          >
            Invia
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIAssistant;
