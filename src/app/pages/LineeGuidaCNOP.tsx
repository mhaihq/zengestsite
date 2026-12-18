import { ArrowRight, Check, Clock, Printer, Plus, CircleDot } from "lucide-react";
import { Link } from "react-router";
import { Footer } from "../components/Footer";
import { SEO, faqSchema, breadcrumbSchema } from "../components/SEO";
import { CNOP_ARTICLES, CNOP_CHECKLIST, CNOP_VERSION } from "../data/cnop";

const G = { background: "linear-gradient(135deg, #3B6FD4 0%, #A7BCF5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };
const G_LIGHT = { background: "linear-gradient(135deg, #A7BCF5 0%, #FFFFFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };

type Status = "si" | "parte" | "corso";

const STATUS_LABEL: Record<Status, string> = {
  si: "Sì",
  parte: "In parte",
  corso: "In corso",
};

const STATUS_CLASS: Record<Status, string> = {
  si: "bg-[#0D9488]/10 text-[#0D9488]",
  parte: "bg-amber-100 text-amber-700",
  corso: "bg-[#3B6FD4]/10 text-[#3B6FD4]",
};

// How ZenGest stands on each article. Honest on purpose: keep in sync with the code
// (see the zengest / zengest-ai repos) and with the DPA before changing any status.
const ZENGEST_BY_ARTICLE: { n: number; topic: string; status: Status; text: string }[] = [
  { n: 1, topic: "Supporto, mai sostituzione", status: "si", text: "ZenGest scrive bozze che rivedi tu. Non parla con il paziente, non fa diagnosi. L'Assistente consulta la cartella ma non invia messaggi e non modifica nulla da solo." },
  { n: 2, topic: "Minimizzazione", status: "parte", text: "La trascrizione viene pseudonimizzata prima che il modello scriva la nota. Il servizio di trascrizione però riceve l'audio originale, e i documenti che carichi vengono letti in originale prima di essere pseudonimizzati." },
  { n: 3, topic: "Decisione umana", status: "si", text: "Ogni nota è una bozza modificabile. Nessun contenuto entra in cartella senza che tu lo abbia letto." },
  { n: 4, topic: "Segreto e sicurezza", status: "si", text: "DPA ai sensi dell'Art. 28 incluso in tutti i piani, nessun addestramento sui dati clinici, cifratura in transito e a riposo, accessi registrati. L'accesso del nostro personale tecnico è dichiarato in Sicurezza." },
  { n: 5, topic: "Informare il paziente", status: "si", text: "Nell'app trovi il modulo di consenso già pronto e il testo per l'informativa, con fornitori e trasferimenti fuori UE. Il modulo digitale ha un firmatario per paziente: nelle sedute di coppia o famiglia fai firmare il PDF a ogni persona presente." },
  { n: 6, topic: "Limiti e trasparenza", status: "parte", text: "Descriviamo come funziona il sistema e i suoi limiti. Non abbiamo ancora pubblicato studi di validazione." },
  { n: 7, topic: "Dove finiscono i dati", status: "corso", text: "La cartella è su AWS a Francoforte. Trascrizione e bozze delle note passano oggi da fornitori negli Stati Uniti, con Clausole Contrattuali Standard. Stiamo portando questi passaggi in Europa." },
  { n: 8, topic: "Tracciabilità", status: "parte", text: "Fornitori e modelli sono elencati nel DPA e ogni cambio ti viene comunicato con 30 giorni di preavviso. Il modello non è ancora indicato sulla singola nota: annotalo nel tuo registro. In caso di violazione ti avvisiamo entro 48 ore." },
  { n: 9, topic: "Formazione", status: "si", text: "Guida all'uso, video e una guida dedicata al consenso, con le parole per spiegarlo al paziente." },
  { n: 10, topic: "Uso proporzionato", status: "si", text: "Decidi tu quando usare l'AI: puoi documentare una seduta senza registrarla, con una nota vocale dopo l'incontro o scrivendo a mano." },
];

const ACTION_PLAN = [
  { title: "Verifica il fornitore", body: "Leggi DPA e pagina Sicurezza: chi tratta i dati, dove, con quali garanzie, se li usa per addestrare l'AI." },
  { title: "Valuta la DPIA", body: "Con dati sulla salute psicologica trattati da un sistema AI, il rischio è tipicamente elevato. Se serve, completala prima di iniziare." },
  { title: "Aggiorna il registro", body: "Aggiungi ZenGest come Responsabile, con finalità, categorie di dati, conservazione e trasferimenti fuori UE." },
  { title: "Aggiorna informativa e consenso", body: "Tieni distinti il consenso alla prestazione e quello al trattamento dei dati. In coppia, famiglia o gruppo, raccoglilo da ognuno." },
  { title: "Parlane in seduta", body: "Sapere di essere registrati cambia il setting. Spiega al paziente cosa fa l'AI e cosa no, e che può rifiutare." },
  { title: "Rileggi ogni bozza", body: "Confronta la nota con quello che ricordi della seduta e cerca le ipotesi che contraddicono la tua." },
  { title: "Tieni traccia e aggiornati", body: "Annota strumento, versione, finalità e date d'uso. Rivaluta lo strumento quando cambiano condizioni o funzioni." },
];

const FAQ = [
  {
    question: "Le linee di indirizzo CNOP sull'IA sono obbligatorie?",
    answer: "Non introducono nuovi obblighi: sono indicazioni di buona pratica. Però traducono obblighi che esistono già, cioè GDPR, AI Act, Legge 132/2025 e Codice Deontologico. In caso di contestazione deontologica o legale è ragionevole aspettarsi che diventino il metro di riferimento, quindi conviene seguirle.",
  },
  {
    question: "Posso usare l'AI per scrivere le note delle sedute?",
    answer: "Sì, come supporto. Le linee di indirizzo considerano corretto usare l'AI per riorganizzare gli appunti di un incontro e produrre una bozza che il professionista verifica, modifica e valida. Non è corretto firmare o consegnare un testo generato dall'AI senza una tua elaborazione.",
  },
  {
    question: "Un software che scrive note cliniche è \"ad alto rischio\" secondo l'AI Act?",
    answer: "Non automaticamente. Secondo le linee di indirizzo, i sistemi che generano testi o riassunti delle sedute vanno valutati in base a finalità e funzioni. Sono invece ad alto rischio, per esempio, i sistemi di riconoscimento delle emozioni. ZenGest scrive bozze di documentazione, non fa diagnosi e non analizza la voce per riconoscere le emozioni.",
  },
  {
    question: "Devo chiedere il consenso al paziente?",
    answer: "Sì. La Legge 132/2025 (Art. 13) e il Codice Deontologico (Art. 24) chiedono di informare il paziente sull'uso dell'AI con un linguaggio chiaro, e per i dati sulla salute serve una base giuridica specifica. Le linee di indirizzo chiedono di tenere distinti il consenso alla prestazione psicologica e quello al trattamento dei dati: la sola firma del primo non basta.",
  },
  {
    question: "Cosa deve contenere l'informativa per il paziente?",
    answer: "Quali dati usa l'AI e per quali operazioni (registrazione, trascrizione, sintesi), la base giuridica, per quanto tempo restano i dati, quale fornitore li tratta e con quale ruolo, se escono dallo Spazio Economico Europeo e con quali garanzie, e i diritti del paziente. Con ZenGest trovi nell'app il modulo di consenso e il testo sui trasferimenti fuori UE, e nel DPA l'elenco dei fornitori.",
  },
  {
    question: "E nelle sedute di coppia, famiglia o gruppo?",
    answer: "Serve l'informazione e il consenso di ogni persona presente: registrare con l'autorizzazione di una sola persona è uno degli esempi non conformi citati dal documento. In ZenGest il modulo digitale ha un firmatario per paziente, quindi per le altre persone usa il PDF scaricabile e conservalo nella cartella.",
  },
  {
    question: "La pseudonimizzazione rende i dati anonimi?",
    answer: "No. Pseudonimizzare significa sostituire nomi e identificativi diretti, ma con il contesto giusto la persona può restare riconoscibile. I dati pseudonimizzati restano dati personali e vanno protetti come tali. ZenGest pseudonimizza la trascrizione prima che il modello scriva la nota, e la tratta comunque con le stesse tutele del resto della cartella.",
  },
  {
    question: "Se i dati sono in Europa, sono a posto?",
    answer: "Non basta. Le linee di indirizzo ricordano che la localizzazione in UE riduce il rischio ma non garantisce da sola la conformità, perché alcune leggi straniere, come il CLOUD Act statunitense, possono raggiungere i dati di fornitori americani ovunque si trovino. Per ZenGest: la cartella è su AWS a Francoforte, mentre trascrizione e bozze delle note passano oggi da fornitori negli Stati Uniti con Clausole Contrattuali Standard. Stiamo portando questi passaggi in Europa.",
  },
  {
    question: "Posso usare ChatGPT o Claude per i miei casi?",
    answer: "Per domande generali, senza dati dei pazienti, sì: in quel caso le verifiche sul fornitore non si applicano. Con dati dei pazienti servono un accordo per il trattamento dei dati, la verifica di dove vengono elaborati e se vengono usati per l'addestramento. Le versioni consumer di questi servizi non sono pensate per questo.",
  },
  {
    question: "Devo fare una DPIA?",
    answer: "Devi valutare se serve. Le linee di indirizzo indicano che l'uso di sistemi AI su informazioni sulla salute psicologica tipicamente presenta un rischio elevato, e in quel caso la DPIA va completata prima di iniziare. Per descrivere il trattamento trovi in Sicurezza e nel DPA fornitori, sedi, misure di sicurezza e tempi di conservazione.",
  },
  {
    question: "Cosa scrivo nel registro dei trattamenti?",
    answer: "ZenGest come Responsabile del trattamento, le finalità (trascrizione, bozze di note, assistente sul caso), le categorie di dati (dati sanitari, audio, trascrizioni, documenti), i tempi di conservazione e i trasferimenti verso gli Stati Uniti con le relative garanzie.",
  },
  {
    question: "Che cosa devo tracciare quando uso l'AI?",
    answer: "Quali sistemi usi, in che versione, per quali finalità e in quale fase del percorso. Serve a dimostrare, in caso di contestazione, come hai usato lo strumento e che la supervisione è rimasta tua. Con ZenGest l'elenco dei modelli è nel DPA e ogni cambio ti viene comunicato con 30 giorni di preavviso; il modello non è ancora indicato sulla singola nota.",
  },
  {
    question: "Cosa succede in caso di violazione dei dati?",
    answer: "Come Titolare valuti la violazione e, se presenta un rischio, la notifichi al Garante entro 72 ore; se il rischio è elevato, come tipicamente avviene per i dati sulla salute psicologica, informi anche i pazienti. ZenGest si impegna nel DPA ad avvisarti entro 48 ore e ad assisterti nella notifica.",
  },
  {
    question: "Il paziente può rifiutare l'uso dell'AI?",
    answer: "Sì, e il consenso si può revocare. Con ZenGest puoi comunque documentare la seduta senza registrarla, con una nota vocale dopo l'incontro o scrivendo la nota.",
  },
  {
    question: "Serve una formazione prima di usare l'AI?",
    answer: "Sì. L'AI Act (Art. 4) chiede un livello adeguato di competenza a chi usa sistemi AI, e le linee di indirizzo ne fanno un prerequisito, da aggiornare spesso perché i sistemi cambiano rapidamente. Conoscere limiti come allucinazioni e risposte compiacenti fa parte di questa competenza.",
  },
  {
    question: "ZenGest è \"conforme alle linee guida CNOP\"?",
    answer: "Le linee di indirizzo si rivolgono a psicologhe e psicologi, non certificano prodotti: nessun software può dirsi approvato dal CNOP. Possiamo darti tutte le informazioni per fare le verifiche che il documento ti chiede, e dirti con chiarezza dove siamo già allineati e dove stiamo ancora lavorando. Le trovi in questa pagina, in Sicurezza e nel DPA.",
  },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`font-['DM_Sans'] text-xs font-semibold uppercase tracking-widest mb-3 text-center ${light ? "text-[#A7BCF5]" : "text-slate-400"}`}>
      {children}
    </p>
  );
}

export function LineeGuidaCNOP() {
  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="AI e linee guida CNOP per psicologi: cosa cambia e cosa fare · ZenGest"
        useExactTitle={true}
        description="Le Linee di indirizzo CNOP sull'uso dell'intelligenza artificiale nella pratica psicologica spiegate in parole semplici: i 10 articoli, il piano in 7 passi, la checklist e le domande frequenti su consenso, DPIA, dati e note cliniche."
        path="/linee-guida-cnop-ia"
        keywords="linee di indirizzo CNOP intelligenza artificiale, linee guida CNOP IA, AI psicologi, consenso informato AI psicologo, DPIA psicologo, AI Act psicologi"
        jsonLd={[
          faqSchema(FAQ),
          breadcrumbSchema([
            { name: "Home", url: "https://zengest.it/" },
            { name: "Sicurezza", url: "https://zengest.it/sicurezza" },
            { name: "AI e linee guida CNOP", url: "https://zengest.it/linee-guida-cnop-ia" },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#00122F] px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(60% 55% at 50% 0%, rgba(59,111,212,0.45) 0%, rgba(0,18,47,0) 70%), radial-gradient(40% 40% at 85% 90%, rgba(13,148,136,0.25) 0%, rgba(0,18,47,0) 70%)" }}
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#A7BCF5] font-['DM_Sans'] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
            Linee di indirizzo CNOP sull'IA · novembre 2026
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white leading-[1.05] tracking-[-0.02em] mb-7">
            L'Ordine ha scritto come usare l'AI.{" "}
            <span style={G_LIGHT}>Ecco cosa cambia nel tuo studio.</span>
          </h1>
          <p className="font-['DM_Sans'] text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
            Dieci articoli, sette allegati, una checklist. Li abbiamo letti per te e tradotti in parole semplici: cosa chiedono, cosa devi fare tu e dove si trova ZenGest, articolo per articolo. Anche dove non ci siamo ancora.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="#piano" className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl font-['DM_Sans'] font-semibold text-sm text-[#00122F] bg-white hover:bg-slate-100 transition-all">
              Il piano in 7 passi <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#faq" className="inline-flex items-center justify-center h-12 px-8 rounded-xl font-['DM_Sans'] font-semibold text-sm text-white border border-white/20 hover:bg-white/10 transition-all">
              Le domande frequenti
            </a>
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto mt-16 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { big: "5.906", sub: "psicologi nell'indagine CNOP che ha preceduto il documento" },
            { big: "10", sub: "articoli, dalla supervisione umana alla sostenibilità" },
            { big: "1", sub: "regola di fondo: l'AI supporta, non sostituisce" },
            { big: "0", sub: "nuovi obblighi: traduce quelli che hai già" },
          ].map(s => (
            <div key={s.sub} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center">
              <p className="font-display text-3xl md:text-4xl text-white mb-1">{s.big}</p>
              <p className="font-['DM_Sans'] text-xs text-slate-400 leading-snug">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The ten articles */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-5xl mx-auto">
          <Eyebrow>In due minuti</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl text-[#00122F] text-center leading-[1.1] tracking-[-0.015em] mb-4">
            I dieci articoli, <span style={G}>in parole semplici.</span>
          </h2>
          <p className="font-['DM_Sans'] text-sm md:text-base text-slate-500 text-center max-w-xl mx-auto mb-12 leading-relaxed">
            Una sintesi con parole nostre. Per il testo completo fa fede il documento ufficiale dell'Ordine.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CNOP_ARTICLES.map(a => (
              <div key={a.n} className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#3B6FD4]/40 hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-display text-2xl text-[#3B6FD4] leading-none">{String(a.n).padStart(2, "0")}</span>
                  <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F]">{a.title}</p>
                </div>
                <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{a.body}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-[#F0F5FF] border border-[#3B6FD4]/20 p-6 flex flex-col justify-center">
              <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F] mb-2">E negli allegati</p>
              <p className="font-['DM_Sans'] text-sm text-slate-600 leading-relaxed">Esempi di usi corretti e scorretti, la checklist prima di adottare uno strumento, una traccia per l'anamnesi digitale del paziente e l'elenco dei principali sistemi AI con il Paese d'origine.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Action plan */}
      <section id="piano" className="px-6 py-20 md:py-28 bg-slate-50 scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>Cosa fare, in ordine</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl text-[#00122F] text-center leading-[1.1] tracking-[-0.015em] mb-12">
            Il tuo piano <span style={G}>in 7 passi.</span>
          </h2>
          <ol className="relative space-y-3">
            {ACTION_PLAN.map((s, i) => (
              <li key={s.title} className="flex gap-4 items-start bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                <div className="w-9 h-9 rounded-full bg-[#00122F] text-white flex items-center justify-center font-['DM_Sans'] text-sm font-semibold shrink-0">
                  {i + 1}
                </div>
                <div>
                  <p className="font-['DM_Sans'] text-base font-semibold text-[#00122F] mb-1">{s.title}</p>
                  <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ZenGest article by article */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <Eyebrow>Trasparenza</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl text-[#00122F] text-center leading-[1.1] tracking-[-0.015em] mb-4">
            ZenGest, <span style={G}>articolo per articolo.</span>
          </h2>
          <p className="font-['DM_Sans'] text-sm md:text-base text-slate-500 text-center max-w-2xl mx-auto mb-10 leading-relaxed">
            Le linee di indirizzo ti chiedono di verificare il fornitore. Ti rendiamo il lavoro facile: ecco dove siamo allineati, e dove stiamo ancora lavorando.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {(["si", "parte", "corso"] as Status[]).map(s => (
              <span key={s} className={`font-['DM_Sans'] text-xs font-semibold rounded-full px-3 py-1 ${STATUS_CLASS[s]}`}>{STATUS_LABEL[s]}</span>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden">
            {ZENGEST_BY_ARTICLE.map(row => (
              <div key={row.n} className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 md:gap-6 px-5 py-5 md:px-6">
                <div className="flex md:flex-col items-center md:items-start gap-3 md:gap-2">
                  <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F]">
                    <span className="text-[#3B6FD4] mr-1.5">Art. {row.n}</span>{row.topic}
                  </p>
                  <span className={`inline-flex items-center gap-1 font-['DM_Sans'] text-xs font-semibold rounded-full px-2.5 py-0.5 ${STATUS_CLASS[row.status]}`}>
                    {row.status === "si" ? <Check className="w-3 h-3" /> : row.status === "corso" ? <Clock className="w-3 h-3" /> : <CircleDot className="w-3 h-3" />}
                    {STATUS_LABEL[row.status]}
                  </span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{row.text}</p>
              </div>
            ))}
          </div>
          <p className="font-['DM_Sans'] text-xs text-slate-400 text-center mt-5">
            Fornitori, sedi e garanzie nel dettaglio: <Link to="/sicurezza" className="text-[#3B6FD4] hover:underline">Sicurezza</Link> e <Link to="/dpa" className="text-[#3B6FD4] hover:underline">DPA</Link>.
          </p>
        </div>
      </section>

      {/* Allegato D checklist, printable */}
      <section id="checklist" className="px-6 py-20 md:py-28 bg-[#00122F] scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <Eyebrow light>Allegato D, già compilato</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl text-white text-center leading-[1.1] tracking-[-0.015em] mb-4">
            La checklist sul fornitore. <span style={G_LIGHT}>Le risposte per ZenGest.</span>
          </h2>
          <p className="font-['DM_Sans'] text-sm md:text-base text-slate-300 text-center max-w-xl mx-auto mb-10 leading-relaxed">
            Stampala e allegala alla tua documentazione, o girala al tuo consulente privacy.
          </p>
          <div className="rounded-2xl bg-white divide-y divide-slate-100">
            {CNOP_CHECKLIST.map(item => (
              <div key={item.q} className="flex gap-3 px-5 py-4 md:px-6">
                <div className="w-5 h-5 rounded-md border-2 border-[#3B6FD4] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-[#3B6FD4]" strokeWidth={3} />
                </div>
                <div>
                  <p className="font-['DM_Sans'] text-sm font-semibold text-[#00122F] mb-1">{item.q}</p>
                  <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl font-['DM_Sans'] font-semibold text-sm text-white border border-white/20 hover:bg-white/10 transition-all"
            >
              <Printer className="w-4 h-4" /> Stampa o salva in PDF
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-6 py-20 md:py-28 scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>Domande frequenti</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl text-[#00122F] text-center leading-[1.1] tracking-[-0.015em] mb-12">
            Quello che ci chiedono <span style={G}>gli psicologi.</span>
          </h2>
          <div className="space-y-3">
            {FAQ.map(item => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white open:shadow-sm open:border-[#3B6FD4]/30 transition-all">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-['DM_Sans'] text-sm md:text-base font-semibold text-[#00122F]">{item.question}</span>
                  <Plus className="w-4 h-4 text-[#3B6FD4] shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="px-5 pb-5 md:px-6 font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto rounded-[28px] bg-gradient-to-br from-[#00122F] to-[#1B3A7A] px-8 py-14 md:px-16 md:py-16 text-center">
          <h2 className="font-display text-3xl md:text-5xl text-white leading-[1.1] tracking-[-0.015em] mb-5">
            L'AI nel tuo studio, <span style={G_LIGHT}>con le carte in regola.</span>
          </h2>
          <p className="font-['DM_Sans'] text-sm md:text-base text-slate-300 max-w-xl mx-auto mb-9 leading-relaxed">
            Bozze delle note che rivedi tu, modulo di consenso pronto, DPA incluso e fornitori dichiarati. Provalo gratis per 30 giorni.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://app.zengest.it/sign-up/" className="inline-flex items-center justify-center h-12 px-10 rounded-xl font-['DM_Sans'] font-semibold text-sm text-[#00122F] bg-white hover:scale-105 active:scale-95 transition-all">
              Prova gratis
            </a>
            <Link to="/guida-consenso" className="inline-flex items-center justify-center h-12 px-8 rounded-xl font-['DM_Sans'] font-semibold text-sm text-white border border-white/20 hover:bg-white/10 transition-all">
              Guida al consenso
            </Link>
          </div>
          <p className="font-['DM_Sans'] text-xs text-slate-400 mt-5">30 giorni gratuiti · 20 sedute di prova · Nessuna carta richiesta</p>
        </div>
        <p className="max-w-3xl mx-auto font-['DM_Sans'] text-xs text-slate-400 text-center mt-8 leading-relaxed">
          Riferimento: Consiglio Nazionale dell'Ordine degli Psicologi, "Linee di indirizzo sull'uso dell'Intelligenza Artificiale nella pratica psicologica", {CNOP_VERSION}. Questa pagina è una sintesi di ZenGest, non un testo ufficiale: ZenGest non è affiliato al CNOP né approvato dal CNOP. Per il documento completo consulta il sito dell'Ordine,{" "}
          <a href="https://www.psy.it" target="_blank" rel="noopener noreferrer" className="text-[#3B6FD4] hover:underline">psy.it</a>.
        </p>
      </section>

      <Footer />
    </div>
  );
}
