
import React, { useState } from 'react';
import { APP_DATA } from './data';
import { QuizStep, UserAnswers, Question, Option, SubjectAnswers } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import QuestionCard from './components/QuestionCard';
import Results from './components/Results';
import SubjectDetail from './components/SubjectDetail';

const App: React.FC = () => {
  const [step, setStep] = useState<QuizStep>('WELCOME');
  const [currentQuestion, setCurrentQuestion] = useState<Question>(APP_DATA.quiz_generale.root_question);
  const [quizPath, setQuizPath] = useState<string[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  
  const [answers, setAnswers] = useState<UserAnswers>({
    primaryStyle: '',
    subStyle: '',
    generalDifficulties: [],
    emotional: '',
    time: '',
    subjectAnswers: {}
  });

  const startQuiz = () => {
    setStep('QUESTION');
    setCurrentQuestion(APP_DATA.quiz_generale.root_question);
    setQuizPath(['ROOT']);
  };

  const handleOptionSelect = (selections: (Option | string)[]) => {
    const lastPath = quizPath[quizPath.length - 1];
    const firstSelection = selections[0];

    if (lastPath === 'ROOT' && typeof firstSelection !== 'string' && firstSelection.next) {
      setAnswers(prev => ({ ...prev, primaryStyle: firstSelection.label }));
      const branchKey = firstSelection.next;
      const branchQuestions = APP_DATA.quiz_generale.branches[branchKey];
      const firstBranchQuestion = Object.values(branchQuestions)[0];
      setCurrentQuestion(firstBranchQuestion);
      setQuizPath(prev => [...prev, 'BRANCH']);
    } 
    else if (lastPath === 'BRANCH' && typeof firstSelection !== 'string' && firstSelection.next) {
      setAnswers(prev => ({ ...prev, subStyle: firstSelection.next! }));
      setCurrentQuestion(APP_DATA.quiz_generale.difficulty_question);
      setQuizPath(prev => [...prev, 'DIFF']);
    }
    else if (lastPath === 'DIFF') {
      const tags = selections.map(s => (typeof s === 'string' ? s : s.tag!));
      setAnswers(prev => ({ ...prev, generalDifficulties: tags }));
      setCurrentQuestion(APP_DATA.quiz_generale.emotional_level_question);
      setQuizPath(prev => [...prev, 'EMO']);
    }
    else if (lastPath === 'EMO' && typeof firstSelection !== 'string') {
      setAnswers(prev => ({ ...prev, emotional: firstSelection.label }));
      setCurrentQuestion(APP_DATA.quiz_generale.time_question);
      setQuizPath(prev => [...prev, 'TIME']);
    }
    else if (lastPath === 'TIME' && typeof firstSelection !== 'string') {
      setAnswers(prev => ({ ...prev, time: firstSelection.label }));
      setStep('RESULTS');
    }
  };

  const handleSubjectQuizComplete = (subjectKey: string, subjectAnswers: SubjectAnswers) => {
    setAnswers(prev => ({
      ...prev,
      subjectAnswers: {
        ...prev.subjectAnswers,
        [subjectKey]: subjectAnswers
      }
    }));
  };

  const navigateToSubject = (subjectKey: string) => {
    setSelectedSubject(subjectKey);
    setStep('SUBJECT_DETAIL');
  };

  const calculateProgress = () => {
    const totalSteps = 5;
    return (quizPath.length / totalSteps) * 100;
  };

  const restart = () => {
    setStep('WELCOME');
    setAnswers({
      primaryStyle: '',
      subStyle: '',
      generalDifficulties: [],
      emotional: '',
      time: '',
      subjectAnswers: {}
    });
    setQuizPath([]);
    setSelectedSubject(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onLogoClick={restart} />
      
      <main className="flex-grow flex flex-col">
        {step === 'WELCOME' && (
          <Hero 
            title={APP_DATA.homepage.hero_title}
            subtitle={APP_DATA.homepage.hero_subtitle}
            description={APP_DATA.homepage.description}
            ctaText={APP_DATA.homepage.cta_button}
            onStart={startQuiz}
          />
        )}

        {step === 'QUESTION' && (
          <div className="flex-grow flex items-center justify-center p-4">
            <QuestionCard 
              question={currentQuestion} 
              onSelect={handleOptionSelect}
              progress={calculateProgress()}
            />
          </div>
        )}

        {step === 'RESULTS' && (
          <Results 
            answers={answers} 
            onRestart={restart}
            onSubjectClick={navigateToSubject}
          />
        )}

        {step === 'SUBJECT_DETAIL' && selectedSubject && (
          <SubjectDetail 
            subjectKey={selectedSubject} 
            answers={answers}
            onBack={() => setStep('RESULTS')}
            onQuizComplete={(subjAnswers) => handleSubjectQuizComplete(selectedSubject, subjAnswers)}
          />
        )}
      </main>

      <footer className="py-8 px-4 text-center text-slate-400 text-sm">
        <p>© 2024 Stilo - Progetto per l'Orientamento allo Studio</p>
      </footer>
    </div>
  );
};

export default App;
