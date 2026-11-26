import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";

// Colleague referral landing page: www.zengest.it/invito/ZEN-XXXXXX
// The link is shared by a paying ZenGest user (app: Settings → Billing). This page explains the
// offer and sends the colleague to app sign-up with ?promo=<code>; the app ties the code to the
// new account and applies the free months at checkout. Spec: zengest repo, docs/referrals.md.

const G = { background: "linear-gradient(135deg, #3B6FD4 0%, #A7BCF5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" } as const;

// Public lookup on the app backend: { valid: false } | { valid: true, firstName: string | null }
const API = "https://backend-api.zengest.it/api";
const APP_SIGN_UP = "https://app.zengest.it/sign-up/";

// Keep in sync with the app (backend/src/utils/referral.ts REFEREE_FREE_MONTHS).
const FREE_MONTHS = 3;
const CODE_PATTERN = /^ZEN-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/;

type Lookup = { state: "loading" } | { state: "valid"; firstName: string | null } | { state: "invalid" };

const POINTS = [
  {
    title: "Note cliniche scritte per te",
    text: "Registri la seduta, in presenza o online: ZenGest la trascrive e prepara la nota in SOAP, DAP, BIRP o con il tuo modello.",
  },
  {
    title: "Cartella clinica e Assistente Zen",
    text: "La storia di ogni paziente in un posto solo, e un assistente che ti risponde a partire da quella.",
  },
  {
    title: "Fatture senza pensieri",
    text: "Spese al Sistema Tessera Sanitaria, fattura elettronica allo SDI, ENPAP e marca da bollo calcolati.",
  },
];

function normalize(raw: string | undefined): string | null {
  const code = (raw ?? "").trim().toUpperCase().replace(/\s+/g, "");
  return CODE_PATTERN.test(code) ? code : null;
}

function Check() {
  return (
    <div className="w-5 h-5 rounded-full bg-[#3B6FD4]/10 flex items-center justify-center shrink-0 mt-0.5">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
        <path d="M2 5L4 7L8 3" stroke="#3B6FD4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Invito() {
  const params = useParams();
  const code = normalize(params.code);
  const [lookup, setLookup] = useState<Lookup>(code ? { state: "loading" } : { state: "invalid" });

  useEffect(() => {
    if (!code) return;
    let cancelled = false;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4000);
    fetch(`${API}/referrals/code/${encodeURIComponent(code)}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { valid?: boolean; firstName?: string | null } | null) => {
        if (cancelled) return;
        if (data && data.valid === false) setLookup({ state: "invalid" });
        // Valid, or the lookup itself failed: let the colleague through — the app checks the code again.
        else setLookup({ state: "valid", firstName: data?.firstName?.trim() || null });
      })
      .catch(() => {
        if (!cancelled) setLookup({ state: "valid", firstName: null });
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [code]);

  const signUpUrl = code ? `${APP_SIGN_UP}?promo=${encodeURIComponent(code)}` : APP_SIGN_UP;
  const who = lookup.state === "valid" && lookup.firstName ? lookup.firstName : "Un collega";

  return (
    <>
      <SEO
        title="Un collega ti ha invitato su ZenGest"
        description={`Con l'invito di un collega i primi ${FREE_MONTHS} mesi di ZenGest sono gratis.`}
        path="/invito"
        robots="noindex, nofollow"
      />

      <section
        className="px-6 pt-20 pb-16 md:pt-28 md:pb-24"
        style={{ background: "linear-gradient(160deg, #C8D9F0 0%, #D6E4F0 30%, #E8EEF5 55%, #EDE8DC 80%, #E8DFC8 100%)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          {lookup.state === "loading" ? (
            <div aria-busy="true" aria-label="Caricamento dell'invito" className="space-y-5">
              <div className="h-7 w-40 mx-auto rounded-full bg-white/60 animate-pulse" />
              <div className="h-14 md:h-20 w-full max-w-2xl mx-auto rounded-2xl bg-white/60 animate-pulse" />
              <div className="h-5 w-full max-w-xl mx-auto rounded-md bg-white/60 animate-pulse" />
              <div className="h-14 w-64 mx-auto rounded-xl bg-white/60 animate-pulse" />
            </div>
          ) : lookup.state === "valid" ? (
            <>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-white/90 shadow-sm font-['DM_Sans'] text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
                Invito da un collega
              </span>
              <h1 className="font-display mt-6 text-4xl sm:text-5xl md:text-6xl text-[#00122F] leading-[1.08] tracking-[-0.025em]">
                {who} ti ha regalato <span style={G}>{FREE_MONTHS} mesi</span> di ZenGest
              </h1>
              <p className="font-['DM_Sans'] mt-6 text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto">
                Il software per psicologi e psicoterapeuti che scrive le note delle sedute, tiene la cartella e
                manda le fatture. Con questo invito i primi {FREE_MONTHS} mesi sono gratis.
              </p>
              <a
                href={signUpUrl}
                className="mt-10 inline-flex items-center justify-center h-14 px-10 rounded-xl font-['DM_Sans'] font-semibold text-base text-white bg-[#00122F] hover:bg-[#00122F]/90 hover:scale-105 active:scale-95 motion-reduce:hover:scale-100 motion-reduce:active:scale-100 transition-all duration-200 shadow-md"
              >
                Attiva i {FREE_MONTHS} mesi gratis
              </a>
              <p className="font-['DM_Sans'] text-xs text-slate-500 mt-5 leading-relaxed max-w-md mx-auto">
                Crei l'account e scegli il piano: per {FREE_MONTHS} mesi non paghi nulla, poi il prezzo normale.
                Puoi disdire quando vuoi. Con il piano annuale, {FREE_MONTHS} mesi di sconto sul primo anno.
              </p>
              {code && (
                <p className="font-['DM_Sans'] text-[11px] text-slate-400 mt-3">
                  Codice invito <span className="font-semibold tracking-wider text-slate-500">{code}</span>
                </p>
              )}
            </>
          ) : (
            <>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#00122F] leading-[1.08] tracking-[-0.025em]">
                Questo invito non è più attivo
              </h1>
              <p className="font-['DM_Sans'] mt-6 text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto">
                Controlla il link con il collega che te l'ha mandato. Intanto puoi provare ZenGest gratis per 30
                giorni, senza carta.
              </p>
              <a
                href={APP_SIGN_UP}
                className="mt-10 inline-flex items-center justify-center h-14 px-10 rounded-xl font-['DM_Sans'] font-semibold text-base text-white bg-[#00122F] hover:bg-[#00122F]/90 hover:scale-105 active:scale-95 motion-reduce:hover:scale-100 motion-reduce:active:scale-100 transition-all duration-200 shadow-md"
              >
                Prova gratis
              </a>
            </>
          )}
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-[#00122F] text-center leading-[1.1] tracking-[-0.015em]">
            Cosa fa ZenGest
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {POINTS.map((point) => (
              <div key={point.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <div className="flex items-start gap-3">
                  <Check />
                  <div>
                    <h3 className="font-['DM_Sans'] text-base font-semibold text-[#00122F]">{point.title}</h3>
                    <p className="font-['DM_Sans'] mt-2 text-sm text-slate-500 leading-relaxed">{point.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="font-['DM_Sans'] mt-10 text-center text-sm text-slate-500">
            Cartella archiviata nell'Unione Europea · DPA incluso · I dati dei pazienti non addestrano modelli ·{" "}
            <a href="/sicurezza" className="underline underline-offset-2 hover:text-[#00122F]">Sicurezza</a>
            {" · "}
            <a href="/pricing" className="underline underline-offset-2 hover:text-[#00122F]">Prezzi</a>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
