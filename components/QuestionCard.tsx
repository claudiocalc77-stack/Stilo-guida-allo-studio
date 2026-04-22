
import React, { useState, useEffect } from 'react';
import { Question, Option } from '../types';

interface QuestionCardProps {
  question: Question;
  onSelect: (selections: (Option | string)[]) => void;
  progress: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onSelect, progress }) => {
  const [selectedItems, setSelectedItems] = useState<(Option | string)[]>([]);
  const isMulti = question.type === 'multi_choice';
  const maxSelections = question.max_selections || 1;

  // Reset selected items when question changes
  useEffect(() => {
    setSelectedItems([]);
  }, [question.id]);

  const toggleSelection = (option: Option | string) => {
    if (isMulti) {
      const isAlreadySelected = selectedItems.find(item => 
        typeof item === 'string' ? item === option : (typeof option !== 'string' && item.label === option.label)
      );

      if (isAlreadySelected) {
        setSelectedItems(prev => prev.filter(item => 
          typeof item === 'string' ? item !== option : (typeof option !== 'string' && item.label !== option.label)
        ));
      } else if (selectedItems.length < maxSelections) {
        setSelectedItems(prev => [...prev, option]);
      }
    } else {
      onSelect([option]);
    }
  };

  const handleContinue = () => {
    if (selectedItems.length > 0) {
      onSelect(selectedItems);
    }
  };

  const isSelected = (option: Option | string) => {
    return !!selectedItems.find(item => 
      typeof item === 'string' ? item === option : (typeof option !== 'string' && item.label === option.label)
    );
  };

  const getLabel = (option: Option | string) => typeof option === 'string' ? option : option.label;

  return (
    <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl shadow-slate-200 overflow-hidden border border-slate-100 p-8 md:p-12 transition-all">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Avanzamento</span>
          <span className="text-xs font-bold text-slate-400">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h2 className="text-3xl font-extrabold text-slate-900 mb-8 leading-tight">
        {question.text}
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {question.options.map((option, idx) => {
          const selected = isSelected(option);
          return (
            <button
              key={idx}
              onClick={() => toggleSelection(option)}
              className={`group relative w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all text-left ${
                selected 
                ? 'border-indigo-600 bg-indigo-50 shadow-md ring-2 ring-indigo-100' 
                : 'border-transparent bg-slate-50 hover:border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex flex-col">
                <span className={`text-lg font-semibold transition-colors ${selected ? 'text-indigo-800' : 'text-slate-700'}`}>
                  {getLabel(option)}
                </span>
                {typeof option !== 'string' && option.subLabel && (
                  <span className={`text-xs font-medium transition-colors ${selected ? 'text-indigo-600/70' : 'text-slate-400'}`}>
                    {option.subLabel}
                  </span>
                )}
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${selected ? 'bg-indigo-600 text-white' : 'bg-white text-slate-300'}`}>
                {isMulti ? (
                  selected ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  ) : (
                    <div className="w-3 h-3 rounded-sm border-2 border-slate-200" />
                  )
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {isMulti && (
        <button
          onClick={handleContinue}
          disabled={selectedItems.length === 0}
          className={`mt-10 w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg ${
            selectedItems.length > 0 
            ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0' 
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          Continua ({selectedItems.length}/{maxSelections})
        </button>
      )}
    </div>
  );
};

export default QuestionCard;
