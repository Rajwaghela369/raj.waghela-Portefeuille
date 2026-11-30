"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext";

const projectSets = {
  en: [
  {
    id: "cognideal",
    type: "Sales intelligence",
    name: "CogniDeal",
    summary: "From meeting transcripts to evidence-backed next steps.",
    problem:
      "Sales teams need to tell which commitments were actually made in a meeting.",
    design:
      "A 13-stage LangGraph workflow extracts claims and checks them against transcript passages or CRM records. Six model roles handle tasks including extraction, validation and summarisation.",
    result:
      "Unsupported claims are rejected. A person approves a proposed task before it is created.",
    links: [
      ["Live project", "https://cognideal-ai.raj-waghela.de/"],
    ],
  },
  {
    id: "scanapp",
    type: "Document processing",
    name: "ScanApp",
    summary: "Invoice routing with a review queue for uncertain cases.",
    problem:
      "Advisors had to separate large batches of scanned invoices by client and document type.",
    design:
      "Rules and LLM agents classify each scan. A confidence score routes uncertain documents to a human reviewer. The model runs on company infrastructure.",
    result: "Processing a 200-page batch fell from 30 minutes to 15 minutes.",
    links: [],
  },
  {
    id: "contractloft",
    type: "Contract operations",
    name: "ContractLoft",
    summary: "Contract fields, calculations and reporting in one workspace.",
    problem:
      "Advisors needed a practical way to track information and obligations across contracts.",
    design:
      "An agent extracts contract fields. Deterministic rules validate the data and calculate derived values. An assistant answers questions, prepares Excel reports and tracks tasks.",
    result: "The application serves 10–20 users at ECOVIS KSO.",
    links: [],
  },
  ],
  de: [
    {
      id: "cognideal",
      type: "Sales Intelligence",
      name: "CogniDeal",
      summary: "Von Meeting-Transkripten zu belegbaren nächsten Schritten.",
      problem: "Vertriebsteams müssen erkennen, welche Zusagen in einem Meeting tatsächlich gemacht wurden.",
      design: "Ein 13-stufiger LangGraph-Workflow extrahiert Aussagen und prüft sie anhand von Transkriptpassagen oder CRM-Datensätzen. Sechs Modellrollen übernehmen Aufgaben wie Extraktion, Validierung und Zusammenfassung.",
      result: "Nicht belegte Aussagen werden verworfen. Eine Person bestätigt eine vorgeschlagene Aufgabe, bevor sie erstellt wird.",
      links: [
        ["Live-Projekt", "https://cognideal-ai.raj-waghela.de/"],
      ],
    },
    {
      id: "scanapp",
      type: "Dokumentenverarbeitung",
      name: "ScanApp",
      summary: "Rechnungsrouting mit einer Prüfwarteschlange für unsichere Fälle.",
      problem: "Berater mussten große Stapel gescannter Rechnungen nach Mandant und Dokumenttyp trennen.",
      design: "Regeln und LLM-Agenten klassifizieren jeden Scan. Ein Konfidenzwert leitet unsichere Dokumente an einen menschlichen Prüfer weiter. Das Modell läuft auf der Unternehmensinfrastruktur.",
      result: "Die Verarbeitung eines 200-seitigen Stapels sank von 30 auf 15 Minuten.",
      links: [],
    },
    {
      id: "contractloft",
      type: "Vertragsprozesse",
      name: "ContractLoft",
      summary: "Vertragsdaten, Berechnungen und Reporting in einem Arbeitsbereich.",
      problem: "Berater benötigten eine praktische Lösung, um Informationen und Verpflichtungen über mehrere Verträge hinweg zu verfolgen.",
      design: "Ein Agent extrahiert Vertragsfelder. Deterministische Regeln validieren die Daten und berechnen abgeleitete Werte. Ein Assistent beantwortet Fragen, erstellt Excel-Berichte und verfolgt Aufgaben.",
      result: "Die Anwendung unterstützt 10–20 Nutzer bei ECOVIS KSO.",
      links: [],
    },
  ],
};

const ui = {
  en: {
    inspect: "Inspect system",
    close: "Close system notes",
    problem: "Problem",
    design: "System design",
    outcome: "Outcome",
  },
  de: {
    inspect: "System ansehen",
    close: "Systemdetails schließen",
    problem: "Problem",
    design: "Systemdesign",
    outcome: "Ergebnis",
  },
};
function Art({ index }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current,
      g = c.getContext("2d");
    if (!g) return;
    const W = 680,
      H = 270;
    c.width = W;
    c.height = H;
    const tones = ["#ee966e", "#8ec1b6", "#a5a0d3"],
      ink = tones[index];
    g.strokeStyle = ink;
    g.fillStyle = ink;
    g.lineWidth = 1.3;
    function line(points) {
      g.beginPath();
      points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
    }
    function dot(x, y, r) {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    if (index === 0) {
      // An evidence network, folded around a knot.
      const points = [];
      for (let ring = 0; ring < 3; ring++)
        for (let j = 0; j < 11; j++) {
          const a = (j * 2 * Math.PI) / 11 + ring * 0.25,
            rad = 42 + ring * 41;
          points.push([
            340 + Math.cos(a) * rad * 1.48,
            136 + Math.sin(a) * rad * 0.85,
          ]);
        }
      for (let i = 0; i < 33; i++) {
        const [x, y] = points[i];
        g.globalAlpha = 0.34;
        line([[x, y], points[Math.floor(i / 11) * 11 + ((i + 1) % 11)]]);
        if (i < 22) {
          line([[x, y], points[i + 11]]);
          line([
            [x, y],
            points[11 * (Math.floor(i / 11) + 1) + ((i + 1) % 11)],
          ]);
        }
        g.globalAlpha = 1;
        dot(x, y, i % 3 === 0 ? 4 : 2.3);
      }
      for (let a = 0; a < 3; a++) {
        g.globalAlpha = 0.65;
        g.beginPath();
        g.ellipse(
          340,
          136,
          180 - a * 32,
          36 + a * 6,
          -0.4 + a * 0.45,
          0,
          Math.PI * 2,
        );
        g.stroke();
      }
    } else if (index === 1) {
      for (let j = 0; j < 12; j++) {
        let y = 163 - j * 7;
        g.globalAlpha = 0.19 + j * 0.053;
        g.fillStyle = "#11201f";
        g.beginPath();
        g.moveTo(171, y + 12);
        g.lineTo(350, y - 61);
        g.lineTo(505, y - 6);
        g.lineTo(328, y + 69);
        g.closePath();
        g.fill();
        g.stroke();
        if (j === 11) {
          g.globalAlpha = 0.8;
          for (let k = 0; k < 7; k++)
            line([
              [225 + k * 13, y + 13 + k * 4.5],
              [333 + k * 13, y - 32 + k * 4.5],
            ]);
        }
      }
    } else {
      for (let row = 0; row < 18; row++) {
        const pts = [];
        for (let col = 0; col < 40; col++) {
          const x = (col / 39) * 2 - 1,
            y = (row / 17) * 2 - 1;
          const z =
            Math.exp(-((x - 0.1) ** 2 + (y + 0.07) ** 2) * 3.2) * 86 +
            Math.sin(4 * x + 2 * y) * 13;
          pts.push([340 + x * 145 + y * 76, 155 + y * 50 - x * 18 - z]);
        }
        g.globalAlpha = 0.3 + row / 26;
        line(pts);
      }
      for (let col = 0; col < 29; col++) {
        const pts = [];
        for (let row = 0; row < 31; row++) {
          const x = (col / 28) * 2 - 1,
            y = (row / 30) * 2 - 1;
          const z =
            Math.exp(-((x - 0.1) ** 2 + (y + 0.07) ** 2) * 3.2) * 86 +
            Math.sin(4 * x + 2 * y) * 13;
          pts.push([340 + x * 145 + y * 76, 155 + y * 50 - x * 18 - z]);
        }
        g.globalAlpha = 0.47;
        line(pts);
      }
    }
  }, [index]);
  return (
    <span className={"art art" + index} aria-hidden="true">
      <canvas ref={ref} />
    </span>
  );
}
export default function Projects() {
  const { language } = useLanguage();
  const projects = projectSets[language];
  const t = ui[language];
  const [activeId, setActive] = useState(null);
  const active = projects.find((project) => project.id === activeId) || null;
  const dialog = useRef(null);
  useEffect(() => {
    if (active && !dialog.current.open) dialog.current.showModal();
  }, [active]);
  const close = () => dialog.current.close();
  return (
    <>
      <div className="casegrid">
        {projects.map((p, i) => (
          <button className="case" onClick={() => setActive(p.id)} key={p.id}>
            <Art index={i} />
            <span className="casebody">
              <span className="overline">{p.type}</span>
              <strong>{p.name}</strong>
              <span className="caseinfo">{p.summary}</span>
              <span className="inspect">
                {t.inspect} <b>＋</b>
              </span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="case-name"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialog.current) {
            const r = dialog.current.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              close();
          }
        }}
      >
        {active && (
          <>
            <div className="dialogtop">
              <span className="overline">{active.type}</span>
              <button
                className="iconbtn"
                onClick={close}
                aria-label={t.close}
              >
                ×
              </button>
            </div>
            <h2 id="case-name">
              {active.name}
              <span className="period">.</span>
            </h2>
            {[
              [t.problem, active.problem],
              [t.design, active.design],
              [t.outcome, active.result],
            ].map(([label, value]) => (
              <div className="noterow" key={label}>
                <h3>{label}</h3>
                <p>{value}</p>
              </div>
            ))}
            <div className="dialoglinks">
              {active.links.map(([label, url]) => (
                <a key={label} href={url} target="_blank" rel="noreferrer" onClick={close}>
                  {label}
                </a>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
