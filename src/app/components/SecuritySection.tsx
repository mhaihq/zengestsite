import { Shield, ShieldCheck, Lock, GlobeLock, FileCheck, Server, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const items = [
  {
    icon: GlobeLock,
    title: "Progettato per supportare il GDPR",
    description: "Dati trattati su infrastruttura europea, con attenzione alla conformità al Regolamento Europeo sulla protezione dei dati.",
  },
  {
    icon: Lock,
    title: "Pseudonimizzazione automatica",
    description: "I riferimenti identificativi vengono pseudonimizzati prima dell'elaborazione AI. Il modello che scrive la nota lavora su etichette neutre, non sui nomi.",
  },
  {
    icon: Shield,
    title: "Crittografia in transito e a riposo",
    description: "I dati sono cifrati durante la trasmissione e quando vengono archiviati. Accesso esclusivo al professionista autorizzato.",
  },
  {
    icon: Server,
    title: "Infrastruttura europea",
    description: "Database, file e backup su AWS a Francoforte. Trascrizione e generazione delle note passano oggi da fornitori statunitensi con garanzie contrattuali, e le stiamo portando in Europa.",
  },
  {
    icon: FileCheck,
    title: "Le decisioni restano tue",
    description: "L'AI scrive bozze, non diagnosi: ogni nota la rileggi e la validi tu, come chiedono la Legge 132/2025 e le linee di indirizzo CNOP.",
  },
  {
    icon: ShieldCheck,
    title: "Nessun addestramento su dati clinici",
    description: "I dati dei tuoi pazienti non vengono usati per addestrare modelli pubblici o migliorare sistemi AI di terze parti.",
  },
];

export function SecuritySection() {
  return (
    <section className="relative -mt-8 md:-mt-11 rounded-t-[28px] md:rounded-t-[44px] pt-28 pb-24 md:pt-36 md:pb-32 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-24">

          {/* Left */}
          <div className="lg:max-w-xs shrink-0 lg:sticky lg:top-24 lg:self-start">
            <div className="inline-flex items-center rounded-full bg-[#0D9488] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white font-['DM_Sans'] mb-6">
              Sicurezza & Privacy
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#00122F] leading-[1.1] tracking-[-0.015em] mb-4">
              Costruito per i dati clinici. <span style={{ background: "linear-gradient(135deg, #3B6FD4 0%, #A7BCF5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Non adattato.</span>
            </h2>
            <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">
              ZenGest è progettato per trattare informazioni cliniche sensibili con attenzione, trasparenza e controllo da parte del professionista.
            </p>
            <Link
              to="/linee-guida-cnop-ia"
              className="group mt-8 block rounded-2xl bg-[#00122F] p-5 text-left shadow-md hover:shadow-lg transition-all"
            >
              <p className="font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-widest text-[#A7BCF5] mb-2">Novità · CNOP, novembre 2026</p>
              <p className="font-['DM_Sans'] text-sm font-semibold text-white leading-snug mb-3">
                Le linee di indirizzo dell'Ordine sull'AI, spiegate. Con il piano in 7 passi e la checklist già compilata.
              </p>
              <span className="inline-flex items-center gap-1.5 font-['DM_Sans'] text-xs font-semibold text-[#A7BCF5] group-hover:gap-2.5 transition-all">
                Leggi la guida <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          {/* Right grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl border border-slate-200 overflow-hidden shadow-sm bg-white">
              {items.map((item, index) => {
                const Icon = item.icon;
                const isLastRow = index >= items.length - 2;
                const isLeftCol = index % 2 === 0;
                return (
                  <div
                    key={item.title}
                    className={[
                      "p-5 md:p-8 flex flex-col gap-3",
                      !isLastRow ? "border-b border-slate-100" : "",
                      isLeftCol ? "md:border-r md:border-slate-100" : "",
                    ].join(" ")}
                  >
                    <div className="w-9 h-9 text-[#3B6FD4]">
                      <Icon strokeWidth={1.5} className="w-full h-full" />
                    </div>
                    <h3 className="font-['DM_Sans'] text-base font-semibold text-[#00122F]">
                      {item.title}
                    </h3>
                    <p className="font-['DM_Sans'] text-sm text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
