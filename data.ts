
import { QuizData } from './types';

export const APP_DATA: QuizData = {
  "homepage": {
    "hero_title": "Scopri il tuo stile di apprendimento",
    "hero_subtitle": "Rispondi a poche domande e ottieni un percorso di studio personalizzato.",
    "cta_button": "Inizia il quiz",
    "description": "Ogni studente è unico. Questo strumento ti aiuta a capire come studi meglio e ti propone strategie personalizzate basate sul tuo profilo cognitivo, le tue difficoltà e il tempo a tua disposizione."
  },
  "quiz_generale": {
    "root_question": {
      "id": "Q1",
      "text": "Come preferisci imparare?",
      "options": [
        { "label": "Visivo", "subLabel": "Immagini, mappe e colori", "next": "VISIVO_BRANCH" },
        { "label": "Verbale", "subLabel": "Leggere, scrivere e ascoltare", "next": "VERBALE_BRANCH" },
        { "label": "Pratico", "subLabel": "Esercizi, problemi e azione", "next": "PRATICO_BRANCH" },
        { "label": "Sociale", "subLabel": "Confronto, gruppo e tutor", "next": "SOCIALE_BRANCH" },
        { "label": "Logico-sequenziale", "subLabel": "Passaggi, regole e ordine", "next": "LOGICO_BRANCH" }
      ]
    },
    "branches": {
      "VISIVO_BRANCH": {
        "Q2V": {
          "id": "Q2V",
          "text": "Quali strumenti visivi ti aiutano di più?",
          "options": [
            { "label": "Mappe concettuali", "next": "V_CONCETTUALE" },
            { "label": "Schemi", "next": "V_STRUTTURATO" },
            { "label": "Diagrammi", "next": "V_ANALITICO" },
            { "label": "Colori ed evidenziatori", "next": "V_MNEMONICO" }
          ]
        }
      },
      "VERBALE_BRANCH": {
        "Q2VE": {
          "id": "Q2VE",
          "text": "Cosa ti aiuta di più a capire?",
          "options": [
            { "label": "Leggere", "next": "VE_RICETTIVO" },
            { "label": "Riscrivere", "next": "VE_PRODUTTIVO" },
            { "label": "Ascoltare", "next": "VE_UDITIVO" }
          ]
        }
      },
      "PRATICO_BRANCH": {
        "Q2P": {
          "id": "Q2P",
          "text": "Quale attività ti aiuta di più?",
          "options": [
            { "label": "Esercizi guidati", "next": "P_GUIDATO" },
            { "label": "Problemi da risolvere", "next": "P_PROBLEMATORE" },
            { "label": "Applicazioni reali", "next": "P_ESPERIENZIALE" }
          ]
        }
      },
      "SOCIALE_BRANCH": {
        "Q2S": {
          "id": "Q2S",
          "text": "Con chi studi meglio?",
          "options": [
            { "label": "Un compagno", "next": "S_COLLABORATIVO" },
            { "label": "Un gruppo", "next": "S_GRUPPO" },
            { "label": "Un tutor", "next": "S_GUIDATO" }
          ]
        }
      },
      "LOGICO_BRANCH": {
        "Q2L": {
          "id": "Q2L",
          "text": "Cosa ti aiuta a capire un argomento complesso?",
          "options": [
            { "label": "Passaggi numerati", "next": "L_SEQUENZIALE" },
            { "label": "Regole chiare", "next": "L_REGOLISTICO" },
            { "label": "Esempi passo-passo", "next": "L_ESEMPLIFICATIVO" }
          ]
        }
      }
    },
    "difficulty_question": {
      "id": "Q_DIFF",
      "text": "Quali sono le tue difficoltà principali? (max 2)",
      "type": "multi_choice",
      "max_selections": 2,
      "options": [
        { "label": "Memoria", "tag": "DIFF_MEMORIA" },
        { "label": "Comprensione", "tag": "DIFF_COMPRENSIONE" },
        { "label": "Organizzazione", "tag": "DIFF_ORGANIZZAZIONE" },
        { "label": "Attenzione", "tag": "DIFF_ATTENZIONE" },
        { "label": "Ansia", "tag": "DIFF_EMOTIVA" }
      ]
    },
    "emotional_level_question": {
      "id": "Q_EMO",
      "text": "Come ti senti quando inizi a studiare?",
      "options": [
        { "label": "Motivato", "tag": "ENERGIA_ALTA" },
        { "label": "Neutro", "tag": "ENERGIA_STABILE" },
        { "label": "Stanco", "tag": "ENERGIA_BASSA" },
        { "label": "Stressato", "tag": "STRESS" },
        { "label": "Ansioso", "tag": "ANSIA" }
      ]
    },
    "time_question": {
      "id": "Q_TIME",
      "text": "Quanto tempo puoi dedicare allo studio ogni giorno?",
      "options": [
        { "label": "Meno di 30 minuti", "tag": "TEMPO_BREVE" },
        { "label": "30–60 minuti", "tag": "TEMPO_MEDIO" },
        { "label": "1–2 ore", "tag": "TEMPO_STRUTTURATO" },
        { "label": "Più di 2 ore", "tag": "TEMPO_AVANZATO" }
      ]
    }
  },
  "profiles": {
    "V_CONCETTUALE": { "title": "Visivo-concettuale", "public_text": "Vedi le idee come mappe: collegamenti, nodi, percorsi. Consiglio: crea mappe concettuali semplici e colorate." },
    "V_STRUTTURATO": { "title": "Visivo-strutturato", "public_text": "Hai bisogno di ordine: schemi, tabelle, punti chiave. Consiglio: usa schemi a blocchi per ogni lezione." },
    "V_ANALITICO": { "title": "Visivo-analitico", "public_text": "Ragioni per diagrammi, flussi e processi. Consiglio: rappresenta ogni procedura con un diagramma." },
    "V_MNEMONICO": { "title": "Visivo-mnemonico", "public_text": "I colori sono la tua memoria. Consiglio: usa un codice colore coerente." },
    "VE_RICETTIVO": { "title": "Verbale-ricettivo", "public_text": "Impari leggendo testi chiari e ben spiegati. Consiglio: leggi prima, poi sintetizza in 5 righe." },
    "VE_PRODUTTIVO": { "title": "Verbale-produttivo", "public_text": "Capisci davvero quando riscrivi con parole tue. Consiglio: crea mini-riassunti per ogni paragrafo." },
    "VE_UDITIVO": { "title": "Verbale-uditivo", "public_text": "Ascoltare ti aiuta più di leggere. Consiglio: registra brevi audio o ripeti ad alta voce." },
    "P_GUIDATO": { "title": "Pratico-guidato", "public_text": "Hai bisogno di un esempio prima di iniziare. Consiglio: cerca esercizi svolti e imita la struttura." },
    "P_PROBLEMATORE": { "title": "Pratico-problematore", "public_text": "Impari risolvendo problemi e sfide. Consiglio: dividi ogni problema in piccoli passi." },
    "P_ESPERIENZIALE": { "title": "Pratico-esperienziale", "public_text": "Hai bisogno di applicazioni reali. Consiglio: collega ogni concetto a un esempio concreto." },
    "S_COLLABORATIVO": { "title": "Sociale-collaborativo", "public_text": "Dai il meglio quando studi con un compagno. Consiglio: alterna spiegazione e ascolto." },
    "S_GRUPPO": { "title": "Sociale-di-gruppo", "public_text": "Il gruppo ti dà energia e motivazione. Consiglio: studia in gruppi piccoli con obiettivi brevi." },
    "S_GUIDATO": { "title": "Sociale-guidato", "public_text": "Ti aiuta avere una guida. Consiglio: chiedi chiarimenti mirati e procedi passo-passo." },
    "L_SEQUENZIALE": { "title": "Logico-sequenziale", "public_text": "Hai bisogno di ordine e passaggi numerati. Consiglio: numerare i passaggi ti aiuta a non perderti." },
    "L_REGOLISTICO": { "title": "Logico-regolistico", "public_text": "Le regole sono la tua bussola. Consiglio: crea una lista di regole personali." },
    "L_ESEMPLIFICATIVO": { "title": "Logico-esemplificativo", "public_text": "Hai bisogno di esempi concreti. Consiglio: studia esempi semplici e poi prova a crearne di tuoi." }
  },
  "subject_experts": {
    "latino": {
      "introduzione": "Questa sezione è una pagina disciplinare completa dedicata al corso di Latino. Utilizza i risultati per generare percorsi, materiali ed esercizi personalizzati.",
      "quiz_materia": [
        {
          "id": "LAT_D1",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali aspetti del latino ti creano più difficoltà? (max 2)",
          "options": [
            { "label": "Riconoscere le forme", "tag": "DIFF_RECON_FORMS" },
            { "label": "Memorizzare declinazioni", "tag": "DIFF_MEMORIA" },
            { "label": "Analizzare la frase", "tag": "DIFF_COMPRENSIONE" },
            { "label": "Gestire i complementi", "tag": "DIFF_COMPLEMENTI" },
            { "label": "Tradurre con sicurezza", "tag": "DIFF_TRADUZIONE" }
          ]
        },
        {
          "id": "LAT_D2",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali strumenti ti aiutano di più? (max 2)",
          "options": [
            { "label": "Schemi e tabelle", "tag": "TOOL_SCHEMI" },
            { "label": "Esempi svolti", "tag": "TOOL_ESEMPI" },
            { "label": "Analisi guidata", "tag": "TOOL_GUIDATA" },
            { "label": "Traduzioni commentate", "tag": "TOOL_COMMENTATE" },
            { "label": "Mappe dei casi", "tag": "TOOL_MAPPE" }
          ]
        }
      ],
      "materiali": {
        "sezioni": [],
        "schemi_e_tabelle": [
          "Definizione essenziale",
          "Segnali morfologici",
          "Segnali sintattici",
          "Eccezioni",
          "Esempi modello",
          "Tabella riassuntiva: Elemento; Caratteristiche; Come riconoscerlo; Errori comuni"
        ],
        "analisi_guidata": [
          "Individuazione del verbo: modo, tempo, persona, diatesi",
          "Ricerca del soggetto",
          "Analisi dei complementi",
          "Individuazione delle subordinate",
          "Verifica della coerenza logica",
          "Traduzione ragionata"
        ],
        "metodo_extra": {
          "title": "Metodo delle 9 Righe",
          "content": { "semplice": "Frasi brevi, un solo verbo, struttura lineare", "medio": "Subordinate semplici, participi, ablativi assoluti", "difficile": "Periodi complessi, costrutti particolari, più subordinate" }
        }
      },
      "mapping_profilo": { 
        "VISIVO": "Mappe dei casi; tabelle declinazioni; schemi del periodo", 
        "VERBALE": "Parafrasi; glossari; riassunti commentati", 
        "PRATICO": "Versioni guidate; esercizi graduati", 
        "SOCIALE": "Traduzioni in coppia; confronto soluzioni", 
        "LOGICO": "Regole sintattiche; analisi del periodo passo‑passo" 
      },
      "output_rules": {
        "subject_actions_primary": {
          "DIFF_RECON_FORMS": ["Tabella dei segnali morfologici", "Esercizi di riconoscimento"],
          "DIFF_MEMORIA": ["Mappe declinazioni", "Ripetizione spaziata", "Flashcard strutturate"],
          "DIFF_COMPRENSIONE": ["Analisi guidata passo‑passo", "Esempi modello commentati"],
          "DIFF_COMPLEMENTI": ["Mappa dei complementi", "Esempi d'uso"],
          "DIFF_TRADUZIONE": ["Checklist di traduzione", "Protocollo analisi"]
        },
        "subject_actions_secondary": {
          "TOOL_SCHEMI": ["Uso di tabelle riassuntive"],
          "TOOL_ESEMPI": ["Confronto con esempi svolti"],
          "TOOL_GUIDATA": ["Sessioni di analisi guidata"],
          "TOOL_COMMENTATE": ["Studio di traduzioni d'autore"],
          "TOOL_MAPPE": ["Creazione di mappe visuali"]
        }
      }
    },
    "matematica": {
      "introduzione": "Sezione disciplinare tecnica per Matematica. Utilizza il profilo cognitivo e le difficoltà indicate per costruire percorsi di teoria, esercizi e controllo del risultato.",
      "quiz_materia": [
        {
          "id": "MAT_D1",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Dove incontri più difficoltà? (max 2)",
          "options": [
            { "label": "Capire la teoria", "tag": "DIFF_TEORIA" },
            { "label": "Applicare le formule", "tag": "DIFF_FORMULE" },
            { "label": "Risolvere problemi", "tag": "DIFF_PROBLEMI" },
            { "label": "Mantenere ordine nei passaggi", "tag": "DIFF_PASSAGGI" },
            { "label": "Controllare il risultato", "tag": "DIFF_CONTROLLO" }
          ]
        },
        {
          "id": "MAT_D2",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali strumenti ti aiutano di più? (max 2)",
          "options": [
            { "label": "Esempi svolti", "tag": "TOOL_ESEMPI" },
            { "label": "Schemi delle formule", "tag": "TOOL_SCHEMI" },
            { "label": "Passaggi numerati", "tag": "TOOL_PASSAGGI" },
            { "label": "Problemi graduati", "tag": "TOOL_GRADUATI" },
            { "label": "Spiegazioni scritte", "tag": "TOOL_SCRITTE" }
          ]
        }
      ],
      "materiali": {
        "sezioni": [],
        "teoria": [
          "Definizione",
          "Proprietà fondamentali",
          "Esempi modello",
          "Errori tipici",
          "Mini‑mappa concettuale"
        ],
        "esercizi": {
          "controllo_testo": [
            "Identificare dati e richieste",
            "Individuare operazioni necessarie",
            "Rilevare informazioni superflue"
          ],
          "passaggi_essenziali": [
            "Un passaggio per riga",
            "Nessun salto logico",
            "Verifica intermedia"
          ]
        },
        "regole_di_ordine": [
          "Lasciare una riga vuota tra i passaggi",
          "Usare simboli leggibili",
          "Operazioni in verticale quando utile"
        ]
      },
      "mapping_profilo": {
        "VISIVO": "Grafici; mappe delle formule; schemi",
        "VERBALE": "Spiegazioni scritte; definizioni",
        "PRATICO": "Esercizi graduati; applicazioni reali",
        "SOCIALE": "Risoluzione collaborativa; peer review",
        "LOGICO": "Passaggi numerati; dimostrazioni"
      },
      "output_rules": {
        "subject_actions_primary": {
          "DIFF_TEORIA": ["Spiegazioni alternative", "Esempi passo‑passo"],
          "DIFF_FORMULE": ["Mappe formule", "Esercizi applicativi"],
          "DIFF_PROBLEMI": ["Problemi graduati", "Strategie di scomposizione"],
          "DIFF_PASSAGGI": ["Template passaggi numerati", "Checklist di controllo"],
          "DIFF_CONTROLLO": ["Metodi di verifica", "Esercizi con controllo guidato"]
        },
        "subject_actions_secondary": {
          "TOOL_ESEMPI": ["Analisi di problemi risolti"],
          "TOOL_SCHEMI": ["Creazione di prontuari"],
          "TOOL_PASSAGGI": ["Scomposizione in step"],
          "TOOL_GRADUATI": ["Allenamento progressivo"],
          "TOOL_SCRITTE": ["Sintesi dei concetti"]
        }
      }
    },
    "storia_arte": {
      "introduzione": "Sezione disciplinare per Storia dell’Arte. Offre percorsi che combinano contesto storico, analisi d’opera e tecniche espressive.",
      "quiz_materia": [
        {
          "id": "ARTE_D1",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali aspetti ti risultano più difficili? (max 2)",
          "options": [
            { "label": "Memorizzare periodi", "tag": "DIFF_MEMORIA" },
            { "label": "Analizzare un’opera", "tag": "DIFF_ANALISI_OPERA" },
            { "label": "Capire il contesto storico", "tag": "DIFF_CONTESTO" },
            { "label": "Usare i termini tecnici", "tag": "DIFF_TERMINI" },
            { "label": "Confrontare opere", "tag": "DIFF_CONFRONTO" }
          ]
        },
        {
          "id": "ARTE_D2",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali strumenti ti aiutano di più? (max 2)",
          "options": [
            { "label": "Immagini e confronti", "tag": "TOOL_IMMAGINI" },
            { "label": "Schemi e mappe", "tag": "TOOL_SCHEMI" },
            { "label": "Riassunti", "tag": "TOOL_RIASSUNTI" },
            { "label": "Glossari", "tag": "TOOL_GLOSSARI" },
            { "label": "Linee del tempo", "tag": "TOOL_TIMELINE" }
          ]
        }
      ],
      "materiali": {
        "sezioni": [],
        "contesto_storico": [
          "Periodo storico",
          "Condizioni sociali e politiche",
          "Innovazioni tecniche",
          "Correnti artistiche",
          "Artisti principali"
        ],
        "analisi_opera": {
          "raffigurazione": ["Soggetto", "Organizzazione della scena", "Simboli e significati"],
          "linguaggio_espressivo": ["Tecnica", "Luce", "Colore", "Composizione", "Prospettiva"],
          "finalita": ["Funzione", "Messaggio", "Destinatari"]
        }
      },
      "mapping_profilo": {
        "VISIVO": "Confronti visivi; mappe; gallerie annotate",
        "VERBALE": "Analisi scritte; commenti critici",
        "PRATICO": "Casi studio; esercizi di analisi",
        "SOCIALE": "Discussioni guidate; presentazioni di gruppo",
        "LOGICO": "Schemi causa‑effetto; timeline strutturate"
      },
      "output_rules": {
        "subject_actions_primary": {
          "DIFF_MEMORIA": ["Linee del tempo semplificate", "Confronti visivi"],
          "DIFF_ANALISI_OPERA": ["Checklist di analisi", "Esempi commentati"],
          "DIFF_CONTESTO": ["Schemi contestuali", "Mappe concettuali"],
          "DIFF_TERMINI": ["Glossari visivi", "Flashcard terminologia"],
          "DIFF_CONFRONTO": ["Tabelle di confronto opera vs opera"]
        },
        "subject_actions_secondary": {
          "TOOL_IMMAGINI": ["Gallerie di confronto"],
          "TOOL_SCHEMI": ["Mappe di sintesi"],
          "TOOL_RIASSUNTI": ["Schede opera sintetiche"],
          "TOOL_GLOSSARI": ["Dizionari d'arte visivi"],
          "TOOL_TIMELINE": ["Cronologie interattive"]
        }
      }
    },
    "disegno_tecnico": {
      "introduzione": "Sezione pratica per Disegno Tecnico. Fornisce esercizi progressivi, checklist strumenti e percorsi per migliorare tratto e precisione.",
      "quiz_materia": [
        {
          "id": "DT_D1",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali aspetti ti creano più difficoltà? (max 2)",
          "options": [
            { "label": "Tratto troppo pesante", "tag": "DIFF_TRATTO" },
            { "label": "Linee tremolanti", "tag": "DIFF_TREMOLIO" },
            { "label": "Misure imprecise", "tag": "DIFF_MISURE" },
            { "label": "Mancanza di ordine", "tag": "DIFF_ORDINE" },
            { "label": "Proporzioni", "tag": "DIFF_PROPORZIONI" }
          ]
        },
        {
          "id": "DT_D2",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali esercizi ti aiutano di più? (max 2)",
          "options": [
            { "label": "Tratteggi paralleli", "tag": "EX_TRAT_PAR" },
            { "label": "Scale tonali", "tag": "EX_SCALE" },
            { "label": "Tratteggio incrociato", "tag": "EX_CROSS" },
            { "label": "Disegno continuo", "tag": "EX_CONTINUO" },
            { "label": "Linee fantasma", "tag": "EX_FANTASMA" }
          ]
        }
      ],
      "materiali": {
        "sezioni": [],
        "ordine_strumenti": [
          "Matite temperate",
          "Righe e squadre pulite",
          "Compasso stabile",
          "Foglio fissato",
          "Gomma pulita"
        ],
        "metodo_lavoro": [
          "Controllare l’allineamento",
          "Verificare misure due volte",
          "Tracciare linee senza fretta",
          "Mantenere postura rilassata"
        ],
        "tratteggio": {
          "paralleli": "Linee parallele in varie direzioni per regolarità",
          "incrociato": "Cross‑hatching per valori tonali",
          "scale_tonali": "5 rettangoli con densità crescente",
          "flusso": "Tratteggi che seguono la curvatura dell'oggetto"
        },
        "tratto_leggero": {
          "riscaldamento": "Cerchi, spirali, onde per sciogliere la mano",
          "linee_fantasma": "Gesto nell'aria prima del contatto",
          "pressione_decrescente": "Linee che sfumano da marcate a leggere",
          "micro_tratteggi": "Tratteggi quasi invisibili per controllo fine",
          "disegno_continuo": "Disegno a linea unica per fluidità"
        }
      },
      "mapping_profilo": {
        "VISIVO": "Esempi visivi; schemi proporzioni",
        "VERBALE": "Istruzioni scritte passo‑passo",
        "PRATICO": "Esercizi tecnici progressivi",
        "SOCIALE": "Sessioni in coppia per feedback",
        "LOGICO": "Procedure misurazione; checklist"
      },
      "output_rules": {
        "subject_actions_primary": {
          "DIFF_TRATTO": ["Esercizi pressione decrescente", "Micro‑tratteggi"],
          "DIFF_TREMOLIO": ["Linee fantasma", "Tratteggi paralleli a ritmo lento"],
          "DIFF_MISURE": ["Checklist misurazione", "Verifica doppia delle quote"],
          "DIFF_ORDINE": ["Template tavola", "Sequenza operativa"],
          "DIFF_PROPORZIONI": ["Esercizi proporzionali", "Griglie di riferimento"]
        },
        "subject_actions_secondary": {
          "EX_TRAT_PAR": ["Routine di riscaldamento"],
          "EX_SCALE": ["Esercizi di densità"],
          "EX_CROSS": ["Esercizi di ombreggiatura"],
          "EX_CONTINUO": ["Esercizi di fluidità"],
          "EX_FANTASMA": ["Esercizi di programmazione del gesto"]
        }
      }
    },
    "inglese": {
      "introduzione": "Questa sezione disciplinare dedicata all’Inglese si attiva solo dopo il quiz iniziale. Utilizza il profilo cognitivo, le difficoltà e il tempo disponibile per costruire un percorso personalizzato sulle quattro abilità linguistiche fondamentali: Reading, Writing, Listening e Speaking, integrate con Vocabulary e Grammar.",
      "quiz_materia": [
        {
          "id": "ENG_D1",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali aspetti dell’inglese ti risultano più difficili? (max 2)",
          "options": [
            { "label": "Comprendere testi scritti", "tag": "DIFF_READING" },
            { "label": "Scrivere frasi o testi corretti", "tag": "DIFF_WRITING" },
            { "label": "Capire l’inglese parlato", "tag": "DIFF_LISTENING" },
            { "label": "Parlare in modo fluido", "tag": "DIFF_SPEAKING" },
            { "label": "Memorizzare vocaboli", "tag": "DIFF_VOCABOLARIO" },
            { "label": "Usare correttamente la grammatica", "tag": "DIFF_GRAMMAR" }
          ]
        },
        {
          "id": "ENG_D2",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quali attività ti aiutano di più a migliorare? (max 2)",
          "options": [
            { "label": "Leggere testi brevi", "tag": "TOOL_READING" },
            { "label": "Scrivere frasi o brevi testi", "tag": "TOOL_WRITING" },
            { "label": "Ascoltare podcast o video", "tag": "TOOL_LISTENING" },
            { "label": "Parlare ad alta voce", "tag": "TOOL_SPEAK_ALOUD" },
            { "label": "Fare dialoghi o role-play", "tag": "TOOL_ORAL_PRACTICE" },
            { "label": "Ripassare vocaboli e modi di dire", "tag": "TOOL_VOCABULARY" }
          ]
        },
        {
          "id": "ENG_D3",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Cosa ti blocca maggiormente quando studi inglese? (max 2)",
          "options": [
            { "label": "Non capisco alcune parole", "tag": "BLOCK_VOCAB" },
            { "label": "Mi perdo nella grammatica", "tag": "BLOCK_GRAMMAR" },
            { "label": "Non riesco a seguire l’audio", "tag": "BLOCK_AUDIO" },
            { "label": "Mi vergogno a parlare", "tag": "BLOCK_SPEAKING" },
            { "label": "Non so come organizzare lo studio", "tag": "BLOCK_ORGANIZATION" }
          ]
        },
        {
          "id": "ENG_D4",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quale abilità vorresti migliorare per prima? (max 2)",
          "options": [
            { "label": "Comprensione scritta", "tag": "GOAL_READING" },
            { "label": "Produzione scritta", "tag": "GOAL_WRITING" },
            { "label": "Comprensione orale", "tag": "GOAL_LISTENING" },
            { "label": "Produzione orale", "tag": "GOAL_SPEAKING" },
            { "label": "Vocabolario", "tag": "GOAL_VOCAB" },
            { "label": "Grammatica", "tag": "GOAL_GRAMMAR" }
          ]
        },
        {
          "id": "ENG_D5",
          "type": "multi_choice",
          "max_selections": 2,
          "text": "Quale metodo preferisci per imparare nuovi vocaboli? (max 2)",
          "options": [
            { "label": "Flashcard", "tag": "VOCAB_FLASHCARD" },
            { "label": "Ripetizione spaziata", "tag": "VOCAB_SRS" },
            { "label": "Leggere e sottolineare", "tag": "VOCAB_READING" },
            { "label": "Ascoltare e annotare", "tag": "VOCAB_LISTENING" },
            { "label": "Usare i vocaboli in frasi", "tag": "VOCAB_WRITING" }
          ]
        }
      ],
      "materiali": {
        "skills_structure": {
          "reading": {
            "title": "Reading",
            "objectives": [
              "Leggere testi brevi e vari.",
              "Evidenziare parole nuove e modi di dire.",
              "Consultare la word list dopo la lettura.",
              "Tradurre ciò che non si conosce e ripassare."
            ]
          },
          "writing": {
            "title": "Writing",
            "objectives": [
              "Usare i vocaboli imparati per creare frasi corrette.",
              "Scrivere brevi testi su un argomento.",
              "Rileggere e correggere gli errori.",
              "Ripassare le regole grammaticali collegate agli errori."
            ]
          },
          "listening": {
            "title": "Listening",
            "objectives": [
              "Ascoltare contenuti adatti al proprio livello.",
              "Prendere appunti su parole chiave.",
              "Riascoltare le parti difficili."
            ]
          },
          "speaking": {
            "title": "Speaking",
            "subskills": {
              "speak_aloud": [
                "Preparare un discorso breve.",
                "Ripeterlo più volte.",
                "Ripeterlo senza appunti.",
                "Verificare incertezze finali."
              ],
              "oral_practice": [
                "Parlare usando vocaboli e strutture studiate.",
                "Annotare parole mancanti.",
                "Ripetere finché il dialogo è fluido."
              ]
            }
          },
          "vocabulary": {
            "title": "Vocabulary",
            "objectives": [
              "Leggere la word list dopo ogni attività.",
              "Tradurre parole sconosciute.",
              "Tradurre modi di dire.",
              "Ripassare periodicamente."
            ]
          },
          "grammar": {
            "title": "Grammar",
            "objectives": [
              "Usare vocaboli in frasi corrette.",
              "Creare esempi personali.",
              "Controllare errori e regole collegate.",
              "Mantenere un dialogo reale."
            ]
          }
        }
      },
      "mapping_profilo": {
        "VISIVO": "Flashcard, mappe lessicali, schemi grammaticali, video con sottotitoli.",
        "VERBALE": "Letture guidate, scrittura di frasi, spiegazioni grammaticali testuali.",
        "PRATICO": "Dialoghi simulati, esercizi applicativi, role‑play.",
        "SOCIALE": "Conversazioni in coppia, speaking a turni, attività collaborative.",
        "LOGICO": "Strutture grammaticali, pattern linguistici, esercizi strutturati."
      },
      "output_rules": {
        "primary_secondary_difficulty": {
          "if_one_selected": { "primary": "selection_1", "secondary": null },
          "if_two_selected": { "primary": "selection_1", "secondary": "selection_2" }
        },
        "subject_actions_primary": {
          "DIFF_READING": ["Testi graduati", "Strategie di scanning e skimming", "Word list mirata"],
          "DIFF_WRITING": ["Template di frasi", "Correzione guidata", "Esempi modello"],
          "DIFF_LISTENING": ["Ascolti rallentati", "Trascrizione parziale", "Riascolto mirato"],
          "DIFF_SPEAKING": ["Speak aloud guidato", "Dialoghi strutturati", "Role‑play progressivi"],
          "DIFF_VOCABOLARIO": ["Flashcard", "Ripetizione spaziata", "Liste tematiche"],
          "DIFF_GRAMMAR": ["Regole semplificate", "Esercizi mirati", "Frasi modello"]
        },
        "subject_actions_secondary": {
          "DIFF_READING": ["Mini‑letture aggiuntive"],
          "DIFF_WRITING": ["Esercizi di riscrittura"],
          "DIFF_LISTENING": ["Ascolti brevi supplementari"],
          "DIFF_SPEAKING": ["Micro‑dialoghi"],
          "DIFF_VOCABOLARIO": ["Ripassi rapidi"],
          "DIFF_GRAMMAR": ["Esempi extra"]
        }
      }
    },
    "chimica": {
      "introduzione": "In questa sezione puoi richiedere un modulo didattico personalizzato su qualsiasi argomento di Chimica. L'AI costruirà il percorso basandosi sul tuo stile di apprendimento e sulle tue necessità del momento.",
      "materiali": {
        "moduli_chimica": {
          "template_modulo_generico": {
            "introduzione": {
              "VISIVO": "Schema o immagine mentale dell'argomento (atomi, elettroni, reazioni, grafici energetici).",
              "VERBALE": "Spiegazione lineare e chiara del concetto chimico.",
              "LOGICO": "Presentazione della struttura logica dell'argomento (cause → effetti → applicazioni).",
              "PRATICO": "Mini-applicazione immediata (identifica, bilancia, classifica).",
              "SOCIALE": "Mini-dialogo guidato per introdurre l'argomento."
            },
            "spiegazione_adattamenti": {
              "STRESS": "Versione molto semplificata e breve dell'argomento.",
              "BLOCCO": "Spiegazione passo-passo con micro-step ed esempi guidati.",
              "DISTRAZIONE": "Spiegazione breve, concreta e visiva.",
              "MOTIVATO": "Spiegazione completa con approfondimenti, eccezioni e applicazioni reali."
            },
            "esempio": {
              "VISIVO": "Schema o rappresentazione grafica (orbitali, frecce di reazione, diagrammi energetici).",
              "VERBALE": "Descrizione lineare dell'esempio.",
              "LOGICO": "Step numerati per risolvere o analizzare il problema.",
              "PRATICO": "Applicazione immediata dell'argomento (bilancia, calcola, identifica).",
              "SOCIALE": "Domande-risposte guidate sull'esempio."
            },
            "esercizio": {
              "LOW_TIME": "Esercizio molto breve (1 bilanciamento, 1 classificazione, 1 calcolo).",
              "MID_TIME": "Esercizio standard (2–3 applicazioni).",
              "HIGH_TIME": "Esercizi multipli o più complessi (problemi stechiometrici, analisi di reazioni, mini-test)."
            }
          },
          "errori_comuni": {
            "studio_irregolare": "La chimica è cumulativa: saltare lo studio crea buchi logici.",
            "ripasso_troppo_tardi": "Senza pre-attivazione mentale, la lezione sembra più difficile.",
            "separare_teoria_pratica": "La chimica richiede integrazione continua tra concetti ed esercizi.",
            "assenza_linguaggio_chimico": "Simboli, formule e nomenclatura sono la base operativa.",
            "non_analizzare_errori": "Gli errori non analizzati diventano permanenti."
          },
          "metodo_efficace": {
            "associazioni_mentali": "Trasforma concetti astratti in immagini, storie, analogie.",
            "alternanza_teoria_pratica": "30 minuti teoria → 30 minuti esercizi.",
            "strumenti_essenziali": [
              "tavola periodica ragionata",
              "mappe logiche",
              "quaderni di esercizi divisi per tipologia",
              "flashcard per nomenclatura e regole"
            ],
            "progressione_pratica": "5 esercizi facili → 3 medi → 1 difficile.",
            "competenze_da_sviluppare": {
              "logiche": ["riconoscere pattern nelle reazioni", "scomporre problemi in micro-passaggi"],
              "mnemoniche": ["nomenclatura", "regole di solubilità", "serie elettrochimica", "stati di ossidazione"]
            }
          }
        }
      },
      "mapping_profilo": {
        "VISIVO": "Schemi atomici, orbitali colorati, diagrammi di flusso delle reazioni.",
        "VERBALE": "Definizioni precise, nomenclature spiegate, riassunti testuali.",
        "PRATICO": "Bilanciamento reazioni, calcoli stechiometrici, esperimenti virtuali.",
        "SOCIALE": "Discussione di problemi, spiegazione a un compagno, quiz di gruppo.",
        "LOGICO": "Meccanismi di reazione, deduzioni logiche, passaggi matematici."
      }
    }
  }
};
