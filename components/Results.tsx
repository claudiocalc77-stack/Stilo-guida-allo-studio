
import React, { useEffect, useState } from 'react';
import { UserAnswers, Profile } from '../types';
import { APP_DATA } from '../data';
import { generateStudyPlan } from '../services/geminiService';

interface ResultsProps {
  answers: UserAnswers;
  onRestart: () => void;
  onSubjectClick: (subjectKey: string) => void;
}

const Results: React.FC<ResultsProps> = ({ answers, onRestart, onSubjectClick }) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [studyPlan, setStudyPlan] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const identifiedProfile = APP_DATA.profiles[answers.subStyle];
    if (identifiedProfile) {
      setProfile(identifiedProfile);
      
      const fetchPlan = async () => {
        setLoading(true);
        const plan = await generateStudyPlan(identifiedProfile, answers);
        setStudyPlan(plan);
        setLoading(false);
      };
      
      fetchPlan();
    }
  }, [answers]);

  if (!profile) return null;

  const subjects = [
    { key: 'latino', icon: '📜', label: 'Latino' },
    { key: 'matematica', icon: '📐', label: 'Matematica' },
    { key: 'storia_arte', icon: '🎨', label: "Storia dell'Arte" },
    { key: 'disegno_tecnico', icon: '📏', label: 'Disegno Tecnico' },
    { key: 'inglese', icon: '🇬🇧', label: 'Inglese' },
    { key: 'chimica', icon: '🧪', label: 'Chimica' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 w-full">
      <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200 overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 md:p-12 text-white text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-3xl mb-6 backdrop-blur-sm">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] opacity-80 mb-2">Il tuo profilo è</h2>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{profile.title}</h1>
          <p className="text-xl text-indigo-50/90 leading-relaxed max-w-2xl mx-auto">
            {profile.public_text}
          </p>
        </div>

        <div className="p-8 md:p-12">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
            <h3 className="text-2xl font-extrabold text-slate-900">Il tuo Percorso su Misura</h3>
            <div className="hidden sm:flex items-center space-x-2 text-indigo-600 font-bold text-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              <span>Creato da Gemini AI</span>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-6">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-800">Generazione del piano in corso...</p>
                <p className="text-slate-500">Stiamo analizzando le tue risposte per offrirti il meglio.</p>
              </div>
            </div>
          ) : (
            <div className="prose prose-slate prose-lg max-w-none mb-16">
              {studyPlan.split('\n').map((line, i) => {
                if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-extrabold text-slate-900 mt-8 mb-4">{line.replace('# ', '')}</h1>;
                if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-slate-800 mt-6 mb-3">{line.replace('## ', '')}</h2>;
                if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-slate-800 mt-4 mb-2">{line.replace('### ', '')}</h3>;
                if (line.startsWith('- ') || line.startsWith('* ')) return (
                  <li key={i} className="text-slate-700 mb-2 ml-4 list-disc pl-2">
                    {line.substring(2).split('**').map((part, pi) => pi % 2 === 1 ? <strong key={pi} className="text-indigo-700 font-bold">{part}</strong> : part)}
                  </li>
                );
                if (line.trim() === '') return <div key={i} className="h-4" />;
                return (
                  <p key={i} className="text-slate-700 leading-relaxed mb-4">
                    {line.split('**').map((part, pi) => pi % 2 === 1 ? <strong key={pi} className="text-indigo-700 font-bold">{part}</strong> : part)}
                  </p>
                );
              })}
            </div>
          )}

          {/* Subject Navigation Section */}
          <div className="border-t border-slate-100 pt-12 mb-12">
            <h4 className="text-xl font-bold text-slate-900 mb-6 text-center">Approfondisci per materia</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {subjects.map((sub) => (
                <button
                  key={sub.key}
                  onClick={() => onSubjectClick(sub.key)}
                  className="group flex flex-col items-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-600 hover:bg-indigo-50 transition-all hover:-translate-y-1 shadow-sm"
                >
                  <span className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">{sub.icon}</span>
                  <span className="text-sm font-bold text-slate-700 group-hover:text-indigo-700">{sub.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 border-t border-slate-100 pt-12">
            <button
              onClick={onRestart}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg"
            >
              Rifai il Quiz
            </button>
            <button
              onClick={() => window.print()}
              className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-lg hover:bg-slate-50 transition-colors"
            >
              Salva come PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
