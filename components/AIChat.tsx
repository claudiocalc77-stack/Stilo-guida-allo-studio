
import React, { useState, useRef, useEffect } from 'react';
import { UserAnswers, Profile, SubjectAnswers } from '../types';
import { getSubjectHelp } from '../services/geminiService';

interface AIChatProps {
  subjectKey: string;
  profile: Profile;
  generalAnswers: UserAnswers;
  subjectAnswers: SubjectAnswers;
}

const AIChat: React.FC<AIChatProps> = ({ subjectKey, profile, generalAnswers, subjectAnswers }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      if (subjectKey === 'chimica' && subjectAnswers.chosenTopic) {
        setMessages([{ role: 'model', text: `Sto preparando il tuo modulo personalizzato su **${subjectAnswers.chosenTopic}**...` }]);
        handleInitialGeneration();
      } else {
        setMessages([{ role: 'model', text: `Ciao! Sono il tuo tutor di **${subjectKey.replace('_', ' ')}**. Hai un esercizio o un concetto che vuoi affrontare insieme seguendo il tuo stile **${profile.title}**?` }]);
      }
    }
  }, [subjectKey, subjectAnswers.chosenTopic, profile.title]);

  const handleInitialGeneration = async () => {
    setIsLoading(true);
    const response = await getSubjectHelp(
      subjectKey,
      profile,
      generalAnswers,
      subjectAnswers,
      `Genera il modulo didattico completo per l'argomento: ${subjectAnswers.chosenTopic}. Segui la struttura: Introduzione, Spiegazione, Esempio, Esercizio.`,
      []
    );
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await getSubjectHelp(
      subjectKey,
      profile,
      generalAnswers,
      subjectAnswers,
      userMsg,
      messages
    );

    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[500px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
      <div className="bg-slate-800 px-6 py-4 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center animate-pulse">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Copilota Stilo AI</h4>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">In linea per {subjectKey}</p>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto p-6 space-y-4 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
              ? 'bg-indigo-600 text-white rounded-tr-none' 
              : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
            }`}>
              {msg.text.split('\n').map((line, li) => (
                <p key={li} className={li > 0 ? 'mt-2' : ''}>
                  {line.split('**').map((part, pi) => pi % 2 === 1 ? <strong key={pi} className="text-indigo-300">{part}</strong> : part)}
                </p>
              ))}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 text-slate-400 px-4 py-3 rounded-2xl rounded-tl-none border border-slate-700 text-xs italic flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
              <span>Stilo sta riflettendo...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-800/50 border-t border-slate-700">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Chiedi un consiglio o incolla un esercizio..."
            className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
