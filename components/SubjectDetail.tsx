
import React, { useState } from 'react';
import { UserAnswers, SubjectAnswers, Option } from '../types';
import { APP_DATA } from '../data';
import QuestionCard from './QuestionCard';
import AIChat from './AIChat';

interface SubjectDetailProps {
  subjectKey: string;
  answers: UserAnswers;
  onBack: () => void;
  onQuizComplete: (subjAnswers: SubjectAnswers) => void;
}

const SubjectDetail: React.FC<SubjectDetailProps> = ({ subjectKey, answers, onBack, onQuizComplete }) => {
  const expertData = APP_DATA.subject_experts[subjectKey];
  const subjectAnswers = answers.subjectAnswers[subjectKey];
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [tempAnswers, setTempAnswers] = useState<Record<string, string[]>>({});
  const [chosenTopic, setChosenTopic] = useState('');

  if (!expertData) return null;

  // Handle Chemistry Topic Selection
  if (subjectKey === 'chimica' && !subjectAnswers) {
    const handleTopicSubmit = () => {
      if (!chosenTopic.trim()) return;
      onQuizComplete({
        difficulties: [],
        tools: [],
        chosenTopic: chosenTopic.trim()
      });
    };

    return (
      <div className="flex-grow flex flex-col items-center justify-center p-4 animate-in fade-in duration-500">
        <div className="max-w-2xl w-full mb-8">
           <button 
            onClick={onBack}
            className="flex items-center space-x-2 text-indigo-600 font-bold hover:text-indigo-700 transition-colors group mb-4"
          >
            <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Annulla</span>
          </button>
          <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-xl shadow-emerald-100 mb-6">
            <h2 className="text-xl font-bold mb-2 flex items-center space-x-2">
              <span>Sblocco Sezione Chimica</span>
            </h2>
            <p className="text-emerald-100 text-sm">Inserisci l'argomento che vuoi studiare oggi. L'AI genererà un modulo su misura per te.</p>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
            <label className="block text-slate-700 font-bold mb-4">Quale argomento di Chimica vuoi affrontare?</label>
            <input 
              type="text"
              value={chosenTopic}
              onChange={(e) => setChosenTopic(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleTopicSubmit()}
              placeholder="Es: Bilanciamento reazioni, Legami chimici, Stechiometria..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all mb-6"
            />
            <button 
              onClick={handleTopicSubmit}
              disabled={!chosenTopic.trim()}
              className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors shadow-lg disabled:opacity-50"
            >
              Genera Modulo Personalizzato
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Handle Subject Quiz
  if (expertData.quiz_materia && !subjectAnswers) {
    const question = expertData.quiz_materia[currentQuizIdx];
    
    const handleSelect = (selections: (Option | string)[]) => {
      const tags = selections.map(s => typeof s === 'string' ? s : (s.tag || s.label));
      
      const newTempAnswers = {
        ...tempAnswers,
        [question.id]: tags
      };
      
      if (currentQuizIdx < expertData.quiz_materia!.length - 1) {
        setTempAnswers(newTempAnswers);
        setCurrentQuizIdx(prev => prev + 1);
      } else {
        // Finalize answers
        const finalSubAnswers: SubjectAnswers = {
          difficulties: newTempAnswers[expertData.quiz_materia![0].id] || [],
          tools: newTempAnswers[expertData.quiz_materia![1].id] || [],
          all_answers: newTempAnswers
        };
        onQuizComplete(finalSubAnswers);
      }
    };

    return (
      <div className="flex-grow flex flex-col items-center justify-center p-4 animate-in fade-in duration-500">
        <div className="max-w-2xl w-full mb-8">
           <button 
            onClick={onBack}
            className="flex items-center space-x-2 text-indigo-600 font-bold hover:text-indigo-700 transition-colors group mb-4"
          >
            <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Annulla</span>
          </button>
          <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100 mb-6">
            <h2 className="text-xl font-bold mb-2 flex items-center space-x-2">
              <span>Sblocco Sezione {subjectKey.replace('_', ' ')}</span>
            </h2>
            <p className="text-indigo-100 text-sm">Completa queste domande veloci per sbloccare il tuo percorso personalizzato per questa materia.</p>
          </div>
        </div>
        <QuestionCard 
          question={question}
          onSelect={handleSelect}
          progress={(currentQuizIdx + 1) / expertData.quiz_materia!.length * 100}
        />
      </div>
    );
  }

  // Nuova logica potenziata per le Azioni Prioritarie
  const getPersonalizedActions = () => {
    if (!subjectAnswers || !expertData.output_rules) return [];
    
    const results: string[] = [];
    
    if (expertData.output_rules.primary_secondary_difficulty) {
      // Logica specifica per Inglese (e future materie con primary/secondary diff)
      const diffs = subjectAnswers.difficulties;
      if (diffs.length > 0) {
        const primaryTag = diffs[0];
        if (expertData.output_rules.subject_actions_primary[primaryTag]) {
          results.push(...expertData.output_rules.subject_actions_primary[primaryTag]);
        }
      }
      if (diffs.length > 1) {
        const secondaryTag = diffs[1];
        if (expertData.output_rules.subject_actions_secondary[secondaryTag]) {
          results.push(...expertData.output_rules.subject_actions_secondary[secondaryTag]);
        }
      }
    } else {
      // 1. Azioni Primarie basate su TUTTE le difficoltà selezionate
      subjectAnswers.difficulties.forEach(tag => {
        if (expertData.output_rules?.subject_actions_primary[tag]) {
          results.push(...expertData.output_rules.subject_actions_primary[tag]);
        }
      });
    }

    // 2. Azioni Secondarie basate su TUTTI gli strumenti selezionati (se non già gestite sopra)
    // Questo risolve il problema delle azioni mancanti quando i tag non coincidono
    expertData.quiz_materia?.[1]?.options.forEach(opt => {
      const tag = typeof opt === 'string' ? opt : opt.tag;
      const label = typeof opt === 'string' ? opt : opt.label;
      
      if (tag && subjectAnswers.tools.includes(label)) {
        if (expertData.output_rules?.subject_actions_secondary[tag]) {
           results.push(...expertData.output_rules.subject_actions_secondary[tag]);
        }
      }
    });

    return Array.from(new Set(results));
  };

  const profileStyle = answers.primaryStyle.toUpperCase();
  const profileStrategy = expertData.mapping_profilo[profileStyle] || expertData.mapping_profilo['VISIVO'];
  const identifiedProfile = APP_DATA.profiles[answers.subStyle];
  const personalizedActions = getPersonalizedActions();

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center space-x-2 text-indigo-600 font-bold hover:text-indigo-700 transition-colors group"
      >
        <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>Torna ai risultati generali</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Colonna Principale: Materiali e Strategie */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200 overflow-hidden border border-slate-100 p-8 md:p-12">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg shadow-indigo-100">
                {subjectKey === 'latino' && '📜'}
                {subjectKey === 'matematica' && '📐'}
                {subjectKey === 'storia_arte' && '🎨'}
                {subjectKey === 'disegno_tecnico' && '📏'}
                {subjectKey === 'inglese' && '🇬🇧'}
                {subjectKey === 'chimica' && '🧪'}
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-slate-900 capitalize">{subjectKey.replace('_', ' ')}</h1>
                <p className="text-slate-500 font-medium">{expertData.introduzione}</p>
              </div>
            </div>

            {/* Banner Azioni Prioritarie & Metodo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="p-6 rounded-3xl bg-indigo-50 border border-indigo-100 shadow-sm">
                <h3 className="text-indigo-900 font-bold mb-3 flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  <span>Metodo Consigliato</span>
                </h3>
                <p className="text-indigo-800 text-sm font-medium leading-relaxed">
                  Basato sul tuo profilo **{answers.primaryStyle}**: <br/>
                  <span className="text-indigo-600 font-extrabold text-lg mt-1 inline-block">"{profileStrategy}"</span>
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm">
                <h3 className="text-slate-900 font-bold mb-3 flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                  <span>Azioni Prioritarie</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {personalizedActions.length > 0 ? (
                    personalizedActions.map((action, i) => (
                      <span key={i} className="px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-lg text-[10px] font-bold shadow-sm uppercase tracking-wide">
                        {action}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-xs italic">
                      {subjectKey === 'chimica' ? `Argomento: ${subjectAnswers?.chosenTopic}` : 'Completa il quiz disciplinare per sbloccare le azioni.'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-16">
              {/* SEZIONE 1: ANALISI E TEORIA (Universale) */}
              <section className="space-y-8">
                <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                  <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black">01</span>
                  <h4 className="text-2xl font-bold text-slate-900">Analisi e Teoria</h4>
                </div>

                {/* Protocollo Analisi Guidata (Latino / Storia Arte) */}
                {expertData.materiali.analisi_guidata && (
                  <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                    <h5 className="font-bold text-slate-900 mb-6 flex items-center space-x-2">
                      <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                      <span>Protocollo Analisi Guidata</span>
                    </h5>
                    <div className="space-y-4">
                      {expertData.materiali.analisi_guidata.map((item, i) => (
                        <div key={i} className="flex items-center space-x-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-transform hover:scale-[1.01]">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">{i+1}</div>
                          <span className="text-slate-700 font-semibold text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Contesto Storico (Arte) / Teoria (Matematica) */}
                {(expertData.materiali.contesto_storico || expertData.materiali.teoria) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(expertData.materiali.contesto_storico || expertData.materiali.teoria || []).map((item, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 flex items-center space-x-3">
                        <div className="w-2 h-2 rounded-full bg-indigo-400" />
                        <span className="text-indigo-900 text-sm font-semibold">{item as string}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Skills Structure (Inglese) */}
                {expertData.materiali.skills_structure && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(expertData.materiali.skills_structure).map(([key, skill], i) => (
                      <div key={i} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <h5 className="font-bold text-indigo-900 mb-4 flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-indigo-500" />
                          <span>{skill.title}</span>
                        </h5>
                        {skill.objectives && (
                          <ul className="space-y-2">
                            {skill.objectives.map((obj, j) => (
                              <li key={j} className="text-sm text-slate-600 flex items-start space-x-2">
                                <svg className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {skill.subskills && (
                          <div className="mt-4 space-y-4">
                            {Object.entries(skill.subskills).map(([subKey, items], j) => (
                              <div key={j} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                <h6 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{subKey.replace('_', ' ')}</h6>
                                <ul className="space-y-1">
                                  {items.map((item, k) => (
                                    <li key={k} className="text-xs text-slate-700 font-medium flex items-center space-x-2">
                                      <div className="w-1 h-1 rounded-full bg-slate-300" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* SEZIONE 2: ESECUZIONE E PRATICA (Universale) */}
              <section className="space-y-8">
                <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                  <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black">02</span>
                  <h4 className="text-2xl font-bold text-slate-900">Esecuzione e Pratica</h4>
                </div>

                {/* Analisi dell'Opera (Arte) / Esercizi (Matematica) */}
                {(expertData.materiali.analisi_opera || expertData.materiali.esercizi) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(expertData.materiali.analisi_opera || expertData.materiali.esercizi || {}).map(([key, items], idx) => (
                      <div key={idx} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm">
                        <h5 className="font-bold text-indigo-900 mb-4 capitalize border-b border-indigo-100 pb-2">{key.replace('_', ' ')}</h5>
                        <ul className="space-y-3">
                          {(items as string[]).map((item, i) => (
                            <li key={i} className="flex items-start space-x-3 text-sm text-slate-600">
                              <svg className="w-4 h-4 text-indigo-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                              <span className="leading-tight">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Metodo Extra (Latino - 9 Righe) */}
                {expertData.materiali.metodo_extra && (
                  <div className="p-8 rounded-[2.5rem] bg-amber-50 border border-amber-100 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-amber-200">
                           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </div>
                        <h4 className="text-amber-900 font-bold text-2xl">{expertData.materiali.metodo_extra.title}</h4>
                      </div>
                      <span className="px-4 py-1.5 bg-amber-400 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">Strategia Top</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {Object.entries(expertData.materiali.metodo_extra.content).map(([diff, text], i) => (
                        <div key={i} className="flex flex-col p-5 bg-white rounded-3xl shadow-sm border border-amber-200 transition-all hover:-translate-y-1">
                          <span className="text-amber-500 font-black uppercase text-[10px] tracking-widest mb-3">{diff}</span>
                          <span className="text-amber-900 font-bold text-xs leading-relaxed">{text as string}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* SEZIONE 3: TECNICA E STRUMENTI (Specifico Disegno) */}
              {subjectKey === 'disegno_tecnico' && (
                <section className="space-y-8">
                  <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                    <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black">03</span>
                    <h4 className="text-2xl font-bold text-slate-900">Tecnica e Strumenti</h4>
                  </div>
                  
                  {expertData.materiali.ordine_strumenti && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {expertData.materiali.ordine_strumenti.map((item, i) => (
                        <div key={i} className="p-4 rounded-xl bg-slate-900 text-indigo-300 border border-slate-800 flex items-center space-x-3 shadow-lg">
                          <div className="w-2 h-2 rounded-full bg-indigo-500" />
                          <span className="text-xs font-bold uppercase tracking-wider">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {expertData.materiali.tratteggio && (
                      <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm">
                        <h5 className="font-bold text-indigo-900 mb-4 capitalize">Tratteggio e Valori</h5>
                        <ul className="space-y-4">
                          {Object.entries(expertData.materiali.tratteggio).map(([k, v], i) => (
                            <li key={i} className="flex flex-col space-y-1">
                              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{k}</span>
                              <span className="text-sm text-slate-700 font-medium leading-tight">{v}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {expertData.materiali.tratto_leggero && (
                      <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm">
                        <h5 className="font-bold text-indigo-900 mb-4 capitalize">Esercizi Tratto Leggero</h5>
                        <ul className="space-y-4">
                          {Object.entries(expertData.materiali.tratto_leggero).map(([k, v], i) => (
                            <li key={i} className="flex flex-col space-y-1">
                              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{k}</span>
                              <span className="text-sm text-slate-700 font-medium leading-tight">{v}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* SEZIONE 4: ORDINE E REGOLE (Universale) */}
              {(expertData.materiali.regole_di_ordine || expertData.materiali.schemi_e_tabelle || expertData.materiali.moduli_chimica) && (
                <section className="space-y-8">
                  <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                    <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black">04</span>
                    <h4 className="text-2xl font-bold text-slate-900">
                      {subjectKey === 'chimica' ? 'Metodo e Strumenti' : 'Ordine e Riepilogo'}
                    </h4>
                  </div>
                  
                  {expertData.materiali.moduli_chimica && (
                    <div className="space-y-8 mt-8">
                      <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-100">
                         <h5 className="font-bold text-emerald-900 mb-4 flex items-center space-x-2">
                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                           <span>Metodo Efficace per Chimica</span>
                         </h5>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                               <p className="text-sm text-emerald-800 font-medium"><strong>Associazioni Mentali:</strong> {expertData.materiali.moduli_chimica.metodo_efficace.associazioni_mentali}</p>
                               <p className="text-sm text-emerald-800 font-medium"><strong>Alternanza:</strong> {expertData.materiali.moduli_chimica.metodo_efficace.alternanza_teoria_pratica}</p>
                            </div>
                            <div className="bg-white p-4 rounded-2xl border border-emerald-200">
                               <h6 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">Strumenti Essenziali</h6>
                               <ul className="space-y-1">
                                  {expertData.materiali.moduli_chimica.metodo_efficace.strumenti_essenziali.map((s: string, i: number) => (
                                    <li key={i} className="text-xs text-emerald-700 flex items-center space-x-2">
                                      <div className="w-1 h-1 rounded-full bg-emerald-400" />
                                      <span>{s}</span>
                                    </li>
                                  ))}
                               </ul>
                            </div>
                         </div>
                      </div>

                      <div className="p-8 rounded-3xl bg-rose-50 border border-rose-100">
                         <h5 className="font-bold text-rose-900 mb-4 flex items-center space-x-2">
                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                           <span>Attenzione agli Errori Comuni</span>
                         </h5>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {Object.entries(expertData.materiali.moduli_chimica.errori_comuni).map(([k, v], i) => (
                              <div key={i} className="p-4 bg-white rounded-2xl border border-rose-200">
                                <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest block mb-1">{k.replace('_', ' ')}</span>
                                <p className="text-xs text-rose-800 font-medium">{v as string}</p>
                              </div>
                            ))}
                         </div>
                      </div>
                    </div>
                  )}

                  {expertData.materiali.regole_di_ordine && (
                    <div className="p-10 rounded-[3rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-indigo-500/20 transition-all" />
                      <h4 className="text-xl font-bold mb-8 flex items-center space-x-3">
                        <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" /></svg>
                        <span>Regole di Ordine e Pulizia</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {expertData.materiali.regole_di_ordine.map((rule, i) => (
                          <div key={i} className="text-[11px] text-slate-400 font-medium leading-relaxed border-l border-slate-700 pl-4 py-1">
                            {rule}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {expertData.materiali.schemi_e_tabelle && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {expertData.materiali.schemi_e_tabelle.map((item, i) => (
                        <div key={i} className="flex items-start space-x-3 p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:border-indigo-200 transition-colors">
                          <svg className="w-4 h-4 text-indigo-500 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                          <span className="text-slate-800 font-bold text-sm leading-tight">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar: Tutor AI e Suggerimenti */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <AIChat 
              subjectKey={subjectKey}
              profile={identifiedProfile!}
              generalAnswers={answers}
              subjectAnswers={subjectAnswers}
            />
            
            <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-100 transform hover:scale-[1.02] transition-transform cursor-default">
              <h5 className="font-bold text-lg mb-4 flex items-center space-x-2">
                <svg className="w-6 h-6 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>Pro‑Tip AI</span>
              </h5>
              <p className="text-indigo-100 text-xs leading-relaxed font-medium">
                Incolla un esercizio difficile o una frase da analizzare nel chat-box. Non risolverò al posto tuo, ma ti guiderò verso la soluzione usando il tuo stile **{answers.primaryStyle}**.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectDetail;
