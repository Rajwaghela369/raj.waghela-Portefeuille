"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

const content = {
  en: {
    kicker: "REAL-WORLD PROBLEM SOLVER",
    title: "Live operations workbench",
    pause: "Pause",
    run: "Run",
    choose: "Choose a real-world problem",
    incoming: "Incoming problem",
    live: "Live input",
    working: "Working object",
    progress: "in progress",
    useful: "Useful outcome",
    outcomes: ["Fast coordination", "Reliable evidence", "Dynamic handling"],
    activeAgent: "Active agent",
    control: "Control layer",
    stagesLabel: "Problem-solving stages",
    active: "Active",
    handoffs: ["PLAN", "DATA", "CHECK", "REVIEW"],
    agents: [
      { name: "Orchestrator", role: "plans + routes", icon: "◎", position: "north" },
      { name: "Specialist", role: "works the domain", icon: "⌁", position: "east" },
      { name: "Reasoning", role: "adapts + checks", icon: "◇", position: "south" },
      { name: "Human gate", role: "reviews + decides", icon: "✓", position: "west" },
    ],
    scenarios: [
      {
        id: "documents",
        short: "Document intake",
        problem: "A growing document backlog is slowing down client work.",
        object: "46 mixed documents",
        result: "A structured, review-ready case file",
        proof: "Sources linked · exceptions flagged · no silent writes",
        steps: [
          ["Scope", "Orchestrator", "Break the backlog into a safe processing plan."],
          ["Extract", "Document agent", "Read, classify and connect the relevant fields."],
          ["Adapt", "Reasoning agent", "Handle missing data and route exceptions dynamically."],
          ["Verify", "Human gate", "Present a complete case file for final approval."],
        ],
      },
      {
        id: "research",
        short: "Sales research",
        problem: "A sales team needs a trustworthy account brief before the next call.",
        object: "Company + CRM context",
        result: "A grounded account brief with next actions",
        proof: "Claims sourced · uncertainty visible · outreach held",
        steps: [
          ["Scope", "Orchestrator", "Translate the business question into a focused research plan."],
          ["Retrieve", "Research agent", "Collect the signals that matter across connected sources."],
          ["Synthesize", "Reasoning agent", "Separate verified facts from useful inference."],
          ["Verify", "Human gate", "Deliver a concise brief and keep the final decision human."],
        ],
      },
      {
        id: "contracts",
        short: "Contract review",
        problem: "A contract must be checked quickly without overlooking critical clauses.",
        object: "38-page agreement",
        result: "A risk summary with traceable evidence",
        proof: "Clauses cited · risk level explained · approval required",
        steps: [
          ["Scope", "Orchestrator", "Define the review policy, limits and required output."],
          ["Inspect", "Contract agent", "Locate obligations, deadlines and unusual clauses."],
          ["Challenge", "Reasoning agent", "Cross-check risks and surface ambiguous language."],
          ["Verify", "Human gate", "Package every finding for a confident final decision."],
        ],
      },
    ],
  },
  de: {
    kicker: "LÖSUNGEN FÜR REALE PROBLEME",
    title: "Live-Arbeitsbereich",
    pause: "Pause",
    run: "Start",
    choose: "Reales Problem auswählen",
    incoming: "Eingehendes Problem",
    live: "Live-Eingang",
    working: "Arbeitsobjekt",
    progress: "wird bearbeitet",
    useful: "Nützliches Ergebnis",
    outcomes: ["Schnelle Koordination", "Nachvollziehbare Belege", "Dynamische Bearbeitung"],
    activeAgent: "Aktiver Agent",
    control: "Kontrollebene",
    stagesLabel: "Phasen der Problemlösung",
    active: "Aktiv",
    handoffs: ["PLAN", "DATEN", "PRÜFEN", "FREIGABE"],
    agents: [
      { name: "Orchestrator", role: "plant + koordiniert", icon: "◎", position: "north" },
      { name: "Fachagent", role: "bearbeitet die Domäne", icon: "⌁", position: "east" },
      { name: "Prüfagent", role: "passt an + prüft", icon: "◇", position: "south" },
      { name: "Menschliche Freigabe", role: "prüft + entscheidet", icon: "✓", position: "west" },
    ],
    scenarios: [
      {
        id: "documents",
        short: "Dokumenteneingang",
        problem: "Ein wachsender Dokumentenrückstand verlangsamt die Mandantenarbeit.",
        object: "46 gemischte Dokumente",
        result: "Eine strukturierte, prüfbereite Fallakte",
        proof: "Quellen verknüpft · Ausnahmen markiert · keine stillen Schreibvorgänge",
        steps: [
          ["Planen", "Orchestrator", "Den Rückstand in einen sicheren Verarbeitungsplan aufteilen."],
          ["Extrahieren", "Dokumenten-Agent", "Relevante Felder lesen, klassifizieren und verknüpfen."],
          ["Anpassen", "Prüfagent", "Fehlende Daten behandeln und Ausnahmen dynamisch weiterleiten."],
          ["Prüfen", "Menschliche Freigabe", "Eine vollständige Fallakte zur finalen Freigabe vorlegen."],
        ],
      },
      {
        id: "research",
        short: "Sales Research",
        problem: "Ein Vertriebsteam benötigt vor dem nächsten Gespräch ein verlässliches Account-Briefing.",
        object: "Unternehmens- + CRM-Kontext",
        result: "Ein belegtes Account-Briefing mit nächsten Schritten",
        proof: "Aussagen belegt · Unsicherheit sichtbar · Versand zurückgehalten",
        steps: [
          ["Planen", "Orchestrator", "Die Geschäftsfrage in einen fokussierten Rechercheplan übersetzen."],
          ["Abrufen", "Research-Agent", "Relevante Signale aus verbundenen Quellen sammeln."],
          ["Verdichten", "Prüfagent", "Belegte Fakten von nützlichen Schlussfolgerungen trennen."],
          ["Prüfen", "Menschliche Freigabe", "Ein kompaktes Briefing liefern und die finale Entscheidung beim Menschen lassen."],
        ],
      },
      {
        id: "contracts",
        short: "Vertragsprüfung",
        problem: "Ein Vertrag muss schnell geprüft werden, ohne kritische Klauseln zu übersehen.",
        object: "38-seitiger Vertrag",
        result: "Eine Risikozusammenfassung mit nachvollziehbaren Belegen",
        proof: "Klauseln zitiert · Risikostufe erklärt · Freigabe erforderlich",
        steps: [
          ["Planen", "Orchestrator", "Prüfrichtlinie, Grenzen und erforderliches Ergebnis definieren."],
          ["Untersuchen", "Vertrags-Agent", "Pflichten, Fristen und ungewöhnliche Klauseln finden."],
          ["Gegenprüfen", "Prüfagent", "Risiken abgleichen und mehrdeutige Formulierungen sichtbar machen."],
          ["Prüfen", "Menschliche Freigabe", "Alle Ergebnisse für eine sichere finale Entscheidung aufbereiten."],
        ],
      },
    ],
  },
};

export default function Workflow() {
  const { language } = useLanguage();
  const t = content[language];
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(true);
  const scenario = t.scenarios[scenarioIndex];
  const current = scenario.steps[step];

  useEffect(() => {
    if (!running) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setStep((value) => (value + 1) % scenario.steps.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [running, scenario.steps.length]);

  function selectScenario(index) {
    setScenarioIndex(index);
    setStep(0);
  }

  return (
    <figure className="solver" aria-labelledby="solver-title">
      <header className="solver-head">
        <div>
          <span className="solver-kicker"><i aria-hidden="true" /> {t.kicker}</span>
          <strong id="solver-title">{t.title}</strong>
        </div>
        <button className="solver-toggle" type="button" onClick={() => setRunning((value) => !value)} aria-pressed={running}>
          <span aria-hidden="true">{running ? "Ⅱ" : "▶"}</span> {running ? t.pause : t.run}
        </button>
      </header>

      <nav className="scenario-tabs" aria-label={t.choose}>
        {t.scenarios.map((item, index) => (
          <button key={item.id} type="button" onClick={() => selectScenario(index)} aria-current={scenarioIndex === index ? "true" : undefined}>
            <span>0{index + 1}</span>{item.short}
          </button>
        ))}
      </nav>

      <div className="solver-stage">
        <section className="problem-card" aria-label={t.incoming}>
          <span>{t.incoming}</span>
          <h3>{scenario.problem}</h3>
          <div className="problem-signal"><i /><i /><i /><b>{t.live}</b></div>
        </section>

        <div className={`agent-workbench step-${step}`} aria-label={`${t.active}: ${current[1]}`}>
          <div className="workbench-grid" aria-hidden="true" />
          <div className="work-object">
            <span>{t.working}</span>
            <strong>{scenario.object}</strong>
            <div className="object-lines" aria-hidden="true"><i /><i /><i /><i /></div>
            <small>{current[0]} {t.progress}</small>
          </div>
          <div className="agent-path" aria-hidden="true" />
          {t.agents.map((agent, index) => (
            <button
              className={`solver-agent ${agent.position} ${step === index ? "active" : ""} ${step > index ? "complete" : ""}`}
              type="button"
              key={agent.position}
              onClick={() => { setStep(index); setRunning(false); }}
              aria-label={`${agent.name}: ${agent.role}`}
            >
              <span className="solver-agent-core"><b>{agent.icon}</b><i /></span>
              <strong>{step === index ? current[1] : agent.name}</strong>
              <small>{agent.role}</small>
            </button>
          ))}
          <span className="work-packet" aria-hidden="true">{t.handoffs[step]}</span>
        </div>

        <section className="result-card" aria-label={t.useful}>
          <span>{t.useful}</span>
          <h3>{scenario.result}</h3>
          <ul>{t.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>

      <div className="solver-console" aria-live="polite" aria-atomic="true">
        <div className="console-action">
          <span>{t.activeAgent}</span>
          <strong>{current[1]}</strong>
          <p>{current[2]}</p>
        </div>
        <div className="console-proof">
          <span>{t.control}</span>
          <p>{scenario.proof}</p>
        </div>
        <nav className="solver-progress" aria-label={t.stagesLabel}>
          {scenario.steps.map((item, index) => (
            <button key={item[0]} type="button" onClick={() => { setStep(index); setRunning(false); }} aria-current={step === index ? "step" : undefined}>
              <i /><span>{item[0]}</span>
            </button>
          ))}
        </nav>
      </div>
    </figure>
  );
}
