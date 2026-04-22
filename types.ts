
export interface Option {
  label: string;
  subLabel?: string;
  next?: string;
  tag?: string;
}

export interface Question {
  id: string;
  text: string;
  options: (Option | string)[];
  type?: 'single_choice' | 'multi_choice';
  max_selections?: number;
}

export interface Profile {
  title: string;
  public_text: string;
}

export interface SubjectAnswers {
  difficulties: string[];
  tools: string[];
  blocks?: string[];
  goals?: string[];
  vocab_methods?: string[];
  all_answers?: Record<string, string[]>;
  chosenTopic?: string;
}

export interface SubjectExpertData {
  introduzione: string;
  quiz_materia?: Question[];
  materiali: {
    sezioni?: { title: string; items: string[] }[];
    metodo_extra?: { title: string; content: Record<string, string> };
    schemi_e_tabelle?: string[];
    analisi_guidata?: string[];
    teoria?: string[];
    esercizi?: Record<string, string[]>;
    regole_di_ordine?: string[];
    contesto_storico?: string[];
    analisi_opera?: Record<string, string[]>;
    // Campi specifici per Disegno Tecnico
    ordine_strumenti?: string[];
    metodo_lavoro?: string[];
    tratteggio?: Record<string, string>;
    tratto_leggero?: Record<string, string>;
    // Campi specifici per Inglese
    skills_structure?: Record<string, { title: string; objectives?: string[]; subskills?: Record<string, string[]> }>;
    // Campi specifici per Chimica
    moduli_chimica?: {
      template_modulo_generico: any;
      errori_comuni: Record<string, string>;
      metodo_efficace: any;
    };
  };
  mapping_profilo: Record<string, string>;
  output_rules?: {
    subject_actions_primary: Record<string, string[]>;
    subject_actions_secondary: Record<string, string[]>;
    primary_secondary_difficulty?: {
      if_one_selected: { primary: string; secondary: string | null };
      if_two_selected: { primary: string; secondary: string };
    };
  };
}

export interface QuizData {
  homepage: {
    hero_title: string;
    hero_subtitle: string;
    cta_button: string;
    description: string;
  };
  quiz_generale: {
    root_question: Question;
    branches: Record<string, Record<string, Question>>;
    difficulty_question: Question;
    emotional_level_question: Question;
    time_question: Question;
  };
  profiles: Record<string, Profile>;
  subject_experts: Record<string, SubjectExpertData>;
}

export type QuizStep = 'WELCOME' | 'QUESTION' | 'RESULTS' | 'SUBJECT_DETAIL';

export interface UserAnswers {
  primaryStyle: string;
  subStyle: string;
  generalDifficulties: string[];
  emotional: string;
  time: string;
  subjectAnswers: Record<string, SubjectAnswers>;
}
