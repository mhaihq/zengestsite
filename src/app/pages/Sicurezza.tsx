import { Shield, Lock, GlobeLock, Server, FileCheck, ShieldCheck, EyeOff, Key, Scale, UserCheck, Cpu, AlertTriangle } from "lucide-react";
import { Footer } from "../components/Footer";
import { SEO } from "../components/SEO";
import { Link } from "react-router";
import { CLINICAL_SUBPROCESSORS, EU_MIGRATION } from "../data/subprocessors";

const G = { background: "linear-gradient(135deg, #3B6FD4 0%, #A7BCF5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };

const FEARS = [
  {
    icon: EyeOff,
    fear: "I dati dei miei pazienti vengono usati per addestrare l'AI?",
    answer: "No. Nessun dato clinico — trascrizioni, note, diagnosi o qualsiasi contenuto inserito nel Servizio — viene utilizzato per addestrare modelli AI, né nostri né di terze parti. Questa garanzia è esplicita nel DPA, e con ogni fornitore AI l'uso dei dati per l'addestramento è escluso per contratto o disattivato nelle impostazioni dell'account.",
  },
  {
    icon: GlobeLock,
    fear: "I dati restano in Europa?",
    answer: "La cartella del paziente resta in Europa: database, file e backup sono su Amazon Web Services a Francoforte. Due passaggi oggi avvengono negli Stati Uniti: la trascrizione dell'audio (AssemblyAI) e la generazione della nota (OpenAI, con Anthropic come alternativa), che riceve solo la trascrizione già pseudonimizzata. Questi trasferimenti sono coperti da Clausole Contrattuali Standard e/o dall'EU-US Data Privacy Framework. Stiamo portando anche questi passaggi in Europa: trovi i dettagli più sotto.",
  },
  {
    icon: Lock,
    fear: "Chi può vedere i dati dei miei pazienti?",
    answer: "Nell'app, solo tu dal tuo account, in qualità di Titolare del Trattamento. ZenGest agisce come Responsabile del Trattamento ai sensi dell'Art. 28 GDPR: elabora i dati solo su tua istruzione e per le sole finalità del Servizio. Per trascrivere e scrivere le bozze i dati passano dai fornitori elencati più sotto. Il personale tecnico di ZenGest e di HANA Health, anche da fuori UE, può accedere all'infrastruttura solo per gestione e manutenzione, con obbligo di riservatezza. Gli accessi alla piattaforma sono registrati nei log di sistema.",
  },
  {
    icon: EyeOff,
    fear: "Il paziente è riconoscibile quando l'AI elabora le note?",
    answer: "Il modello che scrive la nota riceve la trascrizione pseudonimizzata: nomi, luoghi e altri identificativi sono sostituiti con etichette neutre durante la trascrizione. Il servizio di trascrizione, invece, elabora l'audio originale. Il riconoscimento automatico degli identificativi è molto accurato ma non infallibile, e i dati pseudonimizzati restano dati personali ai sensi del GDPR: per questo li trattiamo con le stesse tutele.",
  },
  {
    icon: Scale,
    fear: "Sono io il responsabile se l'AI produce un errore?",
    answer: "Tu mantieni piena responsabilità clinica, deontologica e legale per ogni decisione terapeutica. ZenGest genera esclusivamente bozze che richiedono la tua revisione e validazione prima di qualsiasi utilizzo — questo è il principio human-in-the-loop, esplicitato nel Codice Deontologico degli Psicologi e nei requisiti dell'EU AI Act. ZenGest non prende decisioni cliniche: le prendi tu.",
  },
  {
    icon: UserCheck,
    fear: "Devo informare i miei pazienti che uso ZenGest?",
    answer: "Sì. La L. 132/2025 (Art. 13) e il Codice Deontologico (Art. 24) chiedono di informare il paziente sull'uso dell'AI con un linguaggio chiaro. Come Titolare del Trattamento aggiorni la tua informativa privacy e ottieni il consenso informato esplicito ai sensi dell'Art. 9.2.a GDPR. Secondo le linee di indirizzo CNOP l'informativa indica quali dati usa l'AI e per cosa, il fornitore e il suo ruolo, i trasferimenti fuori dallo Spazio Economico Europeo con le relative garanzie, i tempi di conservazione e i diritti del paziente. Nelle sedute di coppia, famiglia o gruppo serve il consenso di ogni persona presente. Nell'app trovi un modulo di consenso già compilato e il testo da aggiungere all'informativa sui trasferimenti fuori UE. La firma del DPA al momento della registrazione formalizza il perimetro del trattamento.",
  },
  {
    icon: Shield,
    fear: "Come funziona la sicurezza tecnica dei dati?",
    answer: "I dati sono cifrati in transito (TLS 1.3) e a riposo (AES-256). L'accesso è protetto da autenticazione sicura. La registrazione audio resta salvata, cifrata, su AWS a Francoforte insieme alla seduta: oggi non viene cancellata automaticamente dopo la trascrizione. Ogni account è isolato: non esistono modalità di accesso condiviso non autorizzato.",
  },
  {
    icon: AlertTriangle,
    fear: "Quali sono i limiti dell'AI?",
    answer: "Il modello può sbagliare: può fraintendere un termine o un nome, attribuire una frase alla persona sbagliata, riassumere in modo impreciso o aggiungere un dettaglio che in seduta non è emerso. Tende anche ad assecondare l'impostazione di chi gli fa la domanda. Per questo ogni nota è una bozza: rileggila confrontandola con quello che ricordi della seduta, e usa l'Assistente per esplorare ipotesi, cercando anche quelle che contraddicono la tua.",
  },
  {
    icon: FileCheck,
    fear: "ZenGest è conforme al GDPR per i dati sanitari?",
    answer: "ZenGest è costruito per soddisfare i requisiti del GDPR Art. 9 per il trattamento di dati sanitari (categoria speciale). Pseudonimizzazione automatica, minimizzazione dei dati, archiviazione in UE, DPA incluso in tutti i piani, e garanzia contrattuale di zero addestramento su dati clinici. Il DPA è disponibile in formato firmabile per l'Art. 28 GDPR.",
  },
];

const ACT_ITEMS = [
  {
    label: "EU AI Act — Reg. 2024/1689",
    body: "Il Regolamento UE sull'Intelligenza Artificiale prevede obblighi specifici per i sistemi AI ad alto rischio, anche in ambito sanitario. ZenGest è uno strumento di supporto alla documentazione, senza finalità diagnostiche o terapeutiche: produce solo bozze che il professionista rivede e valida, e non analizza la voce per riconoscere le emozioni. È progettato secondo i principi del Regolamento: supervisione umana, trasparenza verso il professionista, tracciabilità e sicurezza informatica.",
    badge: "Supervisione umana",
  },
  {
    label: "GDPR Art. 9 — Dati sanitari",
    body: "I dati clinici dei pazienti sono dati di categoria speciale ai sensi dell'Art. 9 GDPR. ZenGest agisce come Responsabile del Trattamento (Art. 28): non può trattare i dati per finalità proprie, deve rispettare le istruzioni del Titolare (il professionista), e garantisce misure tecniche e organizzative adeguate. Il DPA è incluso in tutti i piani.",
    badge: "Art. 28 DPA incluso",
  },
  {
    label: "Legge 132/2025 — AI in Italia",
    body: "La prima legge italiana sull'intelligenza artificiale (L. 132/2025, in vigore dal 10 ottobre 2025) stabilisce all'Art. 13 che nelle professioni intellettuali l'AI può servire solo per attività strumentali e di supporto, con prevalenza del lavoro del professionista, che ne informa il cliente con un linguaggio chiaro, semplice ed esaustivo. ZenGest è costruito così: ogni output è una bozza che il professionista rivede e valida.",
    badge: "In vigore ottobre 2025",
  },
  {
    label: "Codice Deontologico Psicologi",
    body: "Il Codice Deontologico degli Psicologi Italiani affida al professionista la responsabilità degli strumenti che usa e delle valutazioni che ne trae (Art. 6), il segreto professionale (Art. 11) e il dovere di informare il paziente su prestazioni, modalità e limiti della riservatezza (Art. 24). ZenGest non produce diagnosi né valutazioni autonome: supporta la documentazione, ma ogni giudizio clinico resta nelle mani dello psicologo.",
    badge: "Responsabilità al professionista",
  },
  {
    label: "Linee di indirizzo CNOP sull'IA",
    body: "Il Consiglio Nazionale dell'Ordine degli Psicologi chiede di usare l'AI come supporto e mai in sostituzione, di minimizzare e pseudonimizzare i dati, di verificare chi li tratta e dove, di informarne il paziente e di tenere traccia degli strumenti usati. In questa pagina e nel DPA trovi le informazioni per la checklist dell'Allegato D: fornitori, sede dei dati, trasferimenti fuori UE, addestramento, sicurezza e limiti dell'AI.",
    badge: "Novembre 2026",
  },
];

const FLOW = [
  { step: "1", label: "Registrazione seduta", desc: "L'audio viene trasmesso cifrato (TLS) e salvato cifrato su AWS a Francoforte." },
  { step: "2", label: "Trascrizione e pseudonimizzazione", desc: "L'audio viene trascritto da AssemblyAI (USA), che sostituisce nomi, luoghi e altri identificativi con etichette neutre. L'audio resta salvato, cifrato, su AWS a Francoforte." },
  { step: "3", label: "Elaborazione AI", desc: "Il modello AI (OpenAI, con Anthropic come alternativa) riceve solo la trascrizione pseudonimizzata e genera una bozza di nota clinica." },
  { step: "4", label: "Revisione del professionista", desc: "Tu rivedi, correggi e validi ogni contenuto. Nessuna nota viene finalizzata senza il tuo intervento (human-in-the-loop)." },
  { step: "5", label: "Archiviazione cifrata", desc: "Il documento validato viene salvato cifrato (AES-256) nella cartella del paziente, accessibile dal tuo account." },
];

// Answers to the provider-side checks in CNOP's AI guidelines, Allegato D (v1.0, Nov 2026).
// Keep in sync with the DPA and with what the code does.
const CNOP_CHECKLIST = [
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
    a: "Può sbagliare termini e nomi, attribuire frasi alla persona sbagliata, aggiungere dettagli non emersi e assecondare l'impostazione della domanda. Li trovi descritti nelle domande più sopra: per questo ogni output è una bozza.",
  },
  {
    q: "Cosa scrivo nel registro dei trattamenti?",
    a: "ZenGest come Responsabile, le finalità (trascrizione, bozze di note, assistente sul caso), le categorie di dati (dati sanitari, audio, trascrizioni), i tempi di conservazione e i trasferimenti verso gli Stati Uniti con le relative garanzie.",
  },
];

export function Sicurezza() {
  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Sicurezza & Conformità · ZenGest"
        useExactTitle={true}
        description="Come ZenGest protegge i dati clinici dei tuoi pazienti. GDPR Art. 9, EU AI Act, pseudonimizzazione, zero addestramento su dati clinici, dati archiviati in UE. Risponde alle domande degli psicologi italiani."
        path="/sicurezza"
      />

      {/* Hero */}
      <section className="pt-24 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center rounded-full bg-[#0D9488] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white font-['DM_Sans'] mb-6">
            Sicurezza & Conformità
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#00122F] leading-[1.1] tracking-[-0.015em] mb-6">
            Costruito per i dati clinici.{" "}
            <span style={G}>Non adattato.</span>
          </h1>
          <p className="font-['DM_Sans'] text-base md:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto">
            I dati dei tuoi pazienti sono dati sanitari di categoria speciale ai sensi del GDPR Art. 9. Abbiamo costruito ZenGest attorno a questo presupposto — non come vincolo da soddisfare, ma come punto di partenza.
          </p>
        </div>
      </section>

      {/* Trust bar */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Dati a Francoforte", sub: "Database, file e backup in UE" },
              { label: "GDPR Art. 9", sub: "Dati sanitari by design" },
              { label: "Zero training", sub: "Mai usati per addestrare AI" },
              { label: "DPA incluso", sub: "In tutti i piani, Art. 28" },
            ].map(item => (
              <div key={item.label} className="bg-slate-50 rounded-2xl border border-slate-100 p-5 text-center">
                <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F] mb-1">{item.label}</p>
                <p className="font-['DM_Sans'] text-xs text-slate-400 leading-snug">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fears Q&A */}
      <section className="px-6 pb-20 bg-slate-50">
        <div className="max-w-3xl mx-auto pt-16">
          <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 text-center">Le domande che ci vengono fatte</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#00122F] text-center leading-snug tracking-[-0.01em] mb-12">
            Le preoccupazioni degli psicologi.<br />
            <span style={G}>Le nostre risposte.</span>
          </h2>
          <div className="space-y-4">
            {FEARS.map(item => {
              const Icon = item.icon;
              return (
                <div key={item.fear} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-[#3B6FD4]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[#3B6FD4]" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F] mb-2">{item.fear}</p>
                      <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pseudonimizzazione vs anonimizzazione */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 text-center">Una distinzione importante</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#00122F] text-center leading-snug tracking-[-0.01em] mb-8">
            Pseudonimizzazione, non anonimizzazione.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-[#3B6FD4]/10 flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#3B6FD4]" strokeWidth={1.8} />
                </div>
                <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F]">Pseudonimizzazione</p>
              </div>
              <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">I dati identificativi nel testo vengono sostituiti con etichette neutre. Il modello AI lavora sulle etichette, non sui nomi reali, mentre la cartella resta collegata al paziente nel tuo account. Il GDPR si applica in pieno: i diritti del paziente sono garantiti.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-slate-200/60 flex items-center justify-center">
                  <AlertTriangle className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.8} />
                </div>
                <p className="font-['DM_Sans'] text-sm font-semibold text-slate-400">Anonimizzazione</p>
              </div>
              <p className="font-['DM_Sans'] text-sm text-slate-400 leading-relaxed">Il dato diventa irriconducibile alla persona — ma con esso si perdono anche i diritti del paziente (accesso, cancellazione, portabilità) e la continuità clinica. Non applicabile a sistemi di cartella clinica attiva.</p>
            </div>
          </div>
          <div className="bg-[#F0F5FF] border border-[#3B6FD4]/20 rounded-2xl p-5">
            <p className="font-['DM_Sans'] text-sm text-slate-600 leading-relaxed">
              <span className="font-semibold text-[#00122F]">Perché è importante.</span> Il GDPR Art. 32 riconosce la pseudonimizzazione come misura tecnica adeguata per il trattamento di dati sanitari. ZenGest la applica in modo automatico prima che la trascrizione arrivi al modello AI che genera la nota: non come opzione, ma come comportamento predefinito del sistema.
            </p>
          </div>
        </div>
      </section>

      {/* How data flows */}
      <section className="px-6 pb-20 bg-slate-50">
        <div className="max-w-2xl mx-auto pt-16">
          <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 text-center">Cosa succede ai dati</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#00122F] text-center leading-snug tracking-[-0.01em] mb-12">
            Il flusso di una seduta.
          </h2>
          <div className="space-y-3">
            {FLOW.map((item) => (
              <div key={item.step} className="flex gap-4 items-start bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-[#3B6FD4] text-white flex items-center justify-center font-['DM_Sans'] text-sm font-semibold shrink-0">
                  {item.step}
                </div>
                <div>
                  <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F] mb-1">{item.label}</p>
                  <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory compliance */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 text-center">Quadro normativo</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#00122F] text-center leading-snug tracking-[-0.01em] mb-10">
            Le norme che si applicano.<br />
            <span style={G}>Come le rispettiamo.</span>
          </h2>
          <div className="space-y-4">
            {ACT_ITEMS.map(item => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F]">{item.label}</p>
                  <span className="font-['DM_Sans'] text-xs font-medium text-[#3B6FD4] bg-[#3B6FD4]/10 rounded-full px-2.5 py-0.5">{item.badge}</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-processors */}
      <section className="px-6 pb-20 bg-slate-50">
        <div className="max-w-3xl mx-auto pt-16">
          <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 text-center">Catena del trattamento</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#00122F] text-center leading-snug tracking-[-0.01em] mb-4">
            Chi tratta i dati, e come.
          </h2>
          <p className="font-['DM_Sans'] text-sm text-slate-500 text-center mb-8 leading-relaxed max-w-xl mx-auto">
            ZenGest si avvale di fornitori terzi per specifiche funzioni tecniche. Tutti operano come sub-responsabili del trattamento ai sensi dell'Art. 28 GDPR, e nessuno usa i dati per addestrare modelli AI.
          </p>
          <div className="rounded-2xl border border-slate-200 overflow-x-auto bg-white">
            <table className="w-full font-['DM_Sans'] text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400">Fornitore</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400">Funzione</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400">Sede dati</th>
                </tr>
              </thead>
              <tbody>
                {CLINICAL_SUBPROCESSORS.map((row, i) => (
                  <tr key={row.name} className={i < CLINICAL_SUBPROCESSORS.length - 1 ? "border-b border-slate-100" : ""}>
                    <td className="px-5 py-4 font-medium text-[#00122F] align-top">{row.name}</td>
                    <td className="px-5 py-4 text-slate-500 align-top">{row.function}</td>
                    <td className="px-5 py-4 text-slate-500 align-top">{row.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6">
            <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F] mb-3">In corso: elaborazione interamente in Europa</p>
            <div className="space-y-2">
              {EU_MIGRATION.map(item => (
                <p key={item} className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{item}</p>
              ))}
            </div>
            <p className="font-['DM_Sans'] text-xs text-slate-400 mt-4">Aggiorneremo questa pagina e il DPA a migrazione completata, con 30 giorni di preavviso a chi usa ZenGest.</p>
          </div>
          <p className="font-['DM_Sans'] text-xs text-slate-400 mt-4 text-center">
            L'elenco completo, con i fornitori per account e pagamenti e le garanzie per i trasferimenti, è nel{" "}
            <Link to="/dpa" className="text-[#3B6FD4] hover:underline">DPA (Art. 28 GDPR)</Link>.
          </p>
        </div>
      </section>

      {/* CNOP Allegato D checklist */}
      <section className="px-6 pt-20">
        <div className="max-w-3xl mx-auto">
          <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 text-center">Linee di indirizzo CNOP, Allegato D</p>
          <h2 className="font-display text-3xl md:text-4xl text-[#00122F] text-center leading-snug tracking-[-0.01em] mb-4">
            La checklist prima di adottarlo.
          </h2>
          <p className="font-['DM_Sans'] text-sm text-slate-500 text-center mb-8 leading-relaxed max-w-xl mx-auto">
            Le linee di indirizzo del CNOP sull'uso dell'AI suggeriscono alcune verifiche sul fornitore prima di usare un sistema con i dati dei pazienti. Ecco le risposte per ZenGest.
          </p>
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
            {CNOP_CHECKLIST.map(item => (
              <div key={item.q} className="px-5 py-4 md:px-6">
                <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F] mb-1">{item.q}</p>
                <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsibilities of the psychologist */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[#F0F5FF] border border-[#3B6FD4]/20 rounded-2xl p-8">
            <div className="flex gap-4 items-start">
              <UserCheck className="w-6 h-6 text-[#3B6FD4] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F] mb-3">Le responsabilità del professionista</p>
                <div className="space-y-2">
                  {[
                    "Informare i pazienti dell'uso di strumenti AI nella documentazione clinica.",
                    "Ottenere il consenso informato esplicito prima di usare ZenGest con i dati del paziente (Art. 9.2.a GDPR), da ogni persona presente nelle sedute di coppia, famiglia o gruppo.",
                    "Aggiornare la propria informativa privacy per includere il trattamento tramite ZenGest: fornitori, trasferimenti fuori UE e tempi di conservazione.",
                    "Verificare e validare ogni bozza generata dall'AI prima dell'utilizzo clinico.",
                    "Valutare se sia necessaria una DPIA ai sensi dell'Art. 35 GDPR per la propria pratica.",
                    "Inserire ZenGest nel registro delle attività di trattamento e tenere traccia di come lo usi.",
                  ].map(item => (
                    <div key={item} className="flex gap-2.5 items-start">
                      <div className="w-4 h-4 rounded-full bg-[#3B6FD4]/10 flex items-center justify-center shrink-0 mt-0.5">
                        <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5L4 7L8 3" stroke="#3B6FD4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <p className="font-['DM_Sans'] text-sm text-slate-600 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="font-['DM_Sans'] text-xs text-slate-400 mt-5">
                  ZenGest fornisce template di consenso e informativa già redatti. I dettagli legali sono nelle{" "}
                  <Link to="/termini" className="text-[#3B6FD4] hover:underline">Condizioni di Servizio</Link>{" "}e nel{" "}
                  <Link to="/dpa" className="text-[#3B6FD4] hover:underline">DPA</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl text-[#00122F] leading-snug tracking-[-0.01em] mb-4">
            Hai domande sulla conformità?
          </h2>
          <p className="font-['DM_Sans'] text-sm text-slate-400 mb-8">Siamo disponibili per rispondere a qualsiasi domanda tecnica o legale sulla gestione dei dati clinici.</p>
          <a
            href="mailto:hello@zengest.it"
            className="inline-flex items-center justify-center h-12 px-10 rounded-xl font-['DM_Sans'] font-semibold text-sm text-white bg-[#00122F] hover:bg-[#00122F]/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-md"
          >
            Scrivici
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
