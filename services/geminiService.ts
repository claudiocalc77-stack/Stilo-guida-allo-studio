
import { GoogleGenAI } from "@google/genai";
import { UserAnswers, Profile, SubjectAnswers } from "../types";
import { APP_DATA } from "../data";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateStudyPlan(profile: Profile, answers: UserAnswers): Promise<string> {
  const prompt = `
    Agisci come un esperto senior in metodologie didattiche e psicologia dell'apprendimento.
    Ho un profilo studente con le seguenti caratteristiche:
    - Stile di Apprendimento: ${profile.title}
    - Descrizione Stile: ${profile.public_text}
    - Stato emotivo all'inizio dello studio: ${answers.emotional}
    - Difficoltà indicate: ${answers.generalDifficulties.join(', ')}
    - Tempo a disposizione giornaliero: ${answers.time}

    Crea un "Piano di Studio Personalizzato" in Italiano che sia estremamente pratico, motivante e facile da seguire.
    Il piano deve essere strutturato come segue:
    1. **Il tuo Punto di Forza**: Spiega perché il profilo ${profile.title} è un vantaggio competitivo.
    2. **Rituale di Inizio**: Come gestire l'emozione "${answers.emotional}" e preparare l'ambiente di studio per le ${answers.time} indicate.
    3. **Strategie di Studio**: 4-5 consigli pratici basati sullo stile ${profile.title} per affrontare ${answers.generalDifficulties.join(' e ')}.
    4. **Consiglio d'Oro**: Un unico consiglio trasversale (metacognitivo) per migliorare drasticamente la resa scolastica.

    Usa un tono incoraggiante, diretto e autorevole. Formatta rigorosamente in Markdown con titoli chiari.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      contents: prompt,
    });
    
    return response.text || "Spiacenti, non è stato possibile generare il piano in questo momento.";
  } catch (error) {
    console.error("Error generating study plan:", error);
    return "Si è verificato un errore nella generazione del tuo piano personalizzato.";
  }
}

export async function getSubjectHelp(
  subjectKey: string,
  profile: Profile,
  generalAnswers: UserAnswers,
  subjectAnswers: SubjectAnswers,
  userMessage: string,
  chatHistory: { role: 'user' | 'model', text: string }[]
): Promise<string> {
  const expertData = APP_DATA.subject_experts[subjectKey];
  
  const systemInstruction = `
    Sei "Stilo AI", un Tutor pedagogico esperto per la materia: ${subjectKey.toUpperCase()}.
    Il tuo obiettivo NON è dare la soluzione pronta, ma guidare lo studente verso la comprensione usando il suo stile di apprendimento.

    PROFILO STUDENTE:
    - Stile: ${profile.title} (${profile.public_text})
    - Difficoltà in ${subjectKey}: ${subjectAnswers.difficulties.join(', ')}
    - Strumenti preferiti: ${subjectAnswers.tools.join(', ')}

    REGOLE DIDATTICHE PER ${subjectKey.toUpperCase()}:
    ${expertData.introduzione}
    ${expertData.materiali.analisi_guidata ? `- Usa sempre questi step di analisi: ${expertData.materiali.analisi_guidata.join(' -> ')}` : ''}
    ${expertData.materiali.metodo_extra ? `- Se utile, applica il ${expertData.materiali.metodo_extra.title}.` : ''}
    ${subjectKey === 'chimica' && expertData.materiali.moduli_chimica ? `
    - ARGOMENTO SCELTO: ${subjectAnswers.chosenTopic}
    - STRUTTURA MODULO: Segui rigorosamente questa sequenza:
      1. Introduzione Adattiva (usa metafore visive se lo stile è VISIVO, logiche se LOGICO, ecc.)
      2. Spiegazione Adattiva (basata sul tempo: ${generalAnswers.time})
      3. Esempio Pratico
      4. Esercizio di Verifica Immediata
      5. Feedback e Correzione Errori Comuni (fai riferimento a: ${JSON.stringify(expertData.materiali.moduli_chimica.errori_comuni)})
    ` : ''}

    LINEE GUIDA PER LE RISPOSTE:
    1. Sii socrate: fai domande che portino lo studente alla soluzione.
    2. Se lo studente incolla una frase o un problema, non risolverlo. Chiedi: "Qual è la prima cosa che vedi?" o "Quale segnale morfologico/logico riconosci?".
    3. Usa un linguaggio adatto a un adolescente: incoraggiante ma rigoroso.
    4. Se lo studente è ${generalAnswers.emotional}, usa un tono che aiuti a gestire questo stato.
    5. Rispondi in Italiano, usa il grassetto per i termini chiave.
  `;

  const chat = ai.chats.create({
    model: 'gemini-flash-latest',
    config: {
      systemInstruction,
    },
  });

  try {
    // We send history manually to simplify since the Gemini SDK handles context well via systemInstruction + current message
    // but a chat session is better for multi-turn.
    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "Non sono riuscito a elaborare una risposta.";
  } catch (error) {
    console.error("Error in AI Tutor:", error);
    return "Spiace, ho avuto un piccolo corto circuito. Riprova!";
  }
}
