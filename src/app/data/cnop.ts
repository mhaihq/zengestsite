// Content tied to the CNOP "Linee di indirizzo sull'uso dell'IA nella pratica psicologica"
// (v1.0, 20 Nov 2026). Used by /sicurezza and /linee-guida-cnop-ia.
// Keep every answer in sync with the DPA and with what the product code actually does:
// these pages are what psychologists check us against.

export const CNOP_VERSION = "Versione 1.0, 20 novembre 2026";

// Answers to the provider-side checks in Allegato D.
export const CNOP_CHECKLIST = [
  {
    q: "Il sistema supporta il professionista o lo sostituisce?",
    a: "Lo supporta. È pensato per psicologi e psicoterapeuti: trascrive, scrive bozze di note e risponde a domande sul caso. Non fa diagnosi, non parla con il paziente e non invia comunicazioni né modifica la cartella da solo.",
  },
  {
    q: "Quali dati del paziente servono?",
    a: "L'audio della seduta, per la trascrizione. Il modello che scrive la nota riceve la trascrizione pseudonimizzata. I documenti che carichi vengono letti dal modello AI nella versione originale e poi pseudonimizzati: carica solo quelli che servono.",
  },
  {
    q: "I dati vengono usati per addestrare l'AI?",
    a: "No. L'esclusione vale per ZenGest e per i fornitori ed è scritta nel DPA (Art. 12).",
  },
  {
    q: "Chi è il fornitore e dove vengono elaborati i dati?",
    a: "Unozen S.r.l. (Torino), Responsabile del trattamento ai sensi dell'Art. 28 GDPR. L'archivio è su AWS a Francoforte. Trascrizione, bozze delle note e lettura dei documenti passano oggi da fornitori negli Stati Uniti, con Clausole Contrattuali Standard e/o EU-US Data Privacy Framework. L'elenco completo è nel DPA (Art. 7 e 8).",
  },
  {
    q: "Per quanto tempo restano i dati?",
    a: "Audio, trascrizioni, note e documenti restano nel tuo archivio per la durata del contratto. Al termine, o su tua richiesta, li restituiamo o li cancelliamo entro 30 giorni (DPA Art. 11).",
  },
  {
    q: "Quali misure di sicurezza adotta?",
    a: "Cifratura in transito (TLS) e a riposo (AES-256), controllo degli accessi e log degli accessi. In caso di violazione dei dati ti avvisiamo entro 48 ore e ti assistiamo nella notifica al Garante (DPA Art. 9).",
  },
  {
    q: "Quali sono i limiti dell'AI?",
    a: "Può sbagliare termini e nomi, attribuire frasi alla persona sbagliata, aggiungere dettagli non emersi e assecondare l'impostazione della domanda. Per questo ogni output è una bozza che rileggi tu.",
  },
  {
    q: "Cosa scrivo nel registro dei trattamenti?",
    a: "ZenGest come Responsabile, le finalità (trascrizione, bozze di note, assistente sul caso), le categorie di dati (dati sanitari, audio, trascrizioni), i tempi di conservazione e i trasferimenti verso gli Stati Uniti con le relative garanzie.",
  },
];

// The ten articles, in plain words. Paraphrased, not quoted.
export const CNOP_ARTICLES = [
  { n: 1, title: "Supporto, mai sostituzione", body: "L'AI aiuta, ma non conduce colloqui, non fa diagnosi e non decide piani di trattamento da sola. Con i sistemi che agiscono da soli serve una supervisione proporzionata." },
  { n: 2, title: "Meno dati possibile", body: "Inserisci solo ciò che serve. Pseudonimizzare non significa anonimizzare: con il contesto giusto una persona resta riconoscibile." },
  { n: 3, title: "La decisione resta tua", body: "Rileggi ogni output in modo critico. L'AI tende ad assecondare le tue ipotesi: cerca attivamente quelle alternative." },
  { n: 4, title: "Segreto e sicurezza", body: "Verifica chi può accedere ai contenuti e se il fornitore li usa per altro. Valuta la DPIA, aggiorna il registro dei trattamenti, proteggi account e dispositivi." },
  { n: 5, title: "Informare il paziente", body: "L'informativa dice quali dati usa l'AI, perché, per quanto tempo, quale fornitore li tratta e se escono dall'Europa. In coppia, famiglia o gruppo vale per ogni persona." },
  { n: 6, title: "Conoscere i limiti", body: "Allucinazioni, bias, risposte compiacenti, variabilità. Preferisci sistemi che spiegano come funzionano e rivalutali nel tempo." },
  { n: 7, title: "Dove finiscono i dati", body: "Prima il locale, poi i fornitori europei, poi i cloud configurabili in UE. I dati in Europa riducono il rischio, ma da soli non bastano." },
  { n: 8, title: "Tenere traccia", body: "Annota quali sistemi usi, in che versione, per cosa e in quale fase del percorso. Abbi una procedura per le violazioni dei dati." },
  { n: 9, title: "Formarsi", body: "Prima di adottare l'AI serve una competenza adeguata, da aggiornare spesso. E nell'anamnesi entra anche l'uso che il paziente fa dei chatbot." },
  { n: 10, title: "Usarla con misura", body: "Usa l'AI quando aggiunge valore e scegli lo strumento proporzionato al compito, anche per l'impatto ambientale." },
];
