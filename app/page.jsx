"use client";

import Portrait from "../components/Portrait";
import Projects from "../components/Projects";
import Workflow from "../components/Workflow";
import RouteRail from "../components/RouteRail";
import { LanguageProvider, useLanguage } from "../components/LanguageContext";

const copy = {
  en: {
    skip: "Skip to content",
    home: "Raj Waghela home",
    navigation: "Main navigation",
    work: "Work",
    agents: "AI agents",
    about: "About",
    contact: "Contact",
    role: "Applied AI engineer",
    hero: "As a developer of agentic AI systems, I build solutions that work fast, reliably and dynamically. That makes me an innovative problem solver.",
    explore: "Explore my work",
    aboutMe: "About me",
    location: "Magdeburg, Germany",
    systems: "Agentic systems design",
    human: "Human-in-the-loop AI",
    applied: "Applied agentic AI",
    problems: "Problems become systems",
    evidence: "I design agentic systems that show their evidence and know when to ask a human.",
    portfolio: "Portfolio",
    selected: "Selected systems",
    inspect: "Select a system to inspect",
    background: "Background",
    aboutRaj: "About Raj",
    bio: "I’m an applied AI engineer in Magdeburg. My work spans sales research, document automation and on-premise language models.",
    education: "M.Sc. Data Science, Berliner Hochschule für Technik. B.Sc. Computer Science, University of Mumbai.",
    softwareEngineer: "Software Engineer",
    martechRole: "MarTech Specialist, CDP & AI",
    ecovis: "Document agents, contract workflows and private LLM infrastructure for advisors.",
    aiio: "Connected CRM and advertising data to research agents, lead scoring and customer intent analysis.",
    bhtRole: "Machine Learning Research Assistant",
    bht: "Built and explained student dropout prediction models for the DiSEA project.",
    getInTouch: "Get in touch",
    language: "Language",
  },
  de: {
    skip: "Zum Inhalt springen",
    home: "Startseite von Raj Waghela",
    navigation: "Hauptnavigation",
    work: "Projekte",
    agents: "KI-Agenten",
    about: "Über mich",
    contact: "Kontakt",
    role: "Entwickler für angewandte KI",
    hero: "Als Entwickler für agentische KI-Systeme baue ich Lösungen, die schnell, zuverlässig und dynamisch arbeiten. Das macht mich zu einem innovativen Problemlöser.",
    explore: "Meine Projekte ansehen",
    aboutMe: "Über mich",
    location: "Magdeburg, Deutschland",
    systems: "Design agentischer Systeme",
    human: "KI mit menschlicher Kontrolle",
    applied: "Angewandte agentische KI",
    problems: "Aus Problemen werden Systeme",
    evidence: "Ich entwickle agentische Systeme, die ihre Belege offenlegen und wissen, wann sie einen Menschen einbeziehen müssen.",
    portfolio: "Portfolio",
    selected: "Ausgewählte Systeme",
    inspect: "System zum Erkunden auswählen",
    background: "Hintergrund",
    aboutRaj: "Über Raj",
    bio: "Ich bin Applied AI Engineer in Magdeburg. Meine Arbeit umfasst Sales Research, Dokumentenautomatisierung und lokale Sprachmodelle.",
    education: "M.Sc. Data Science, Berliner Hochschule für Technik. B.Sc. Informatik, University of Mumbai.",
    softwareEngineer: "Softwareentwickler",
    martechRole: "MarTech-Spezialist, CDP & KI",
    ecovis: "Dokumenten-Agenten, Vertragsworkflows und private LLM-Infrastruktur für Berater.",
    aiio: "Verknüpfung von CRM- und Werbedaten mit Research-Agenten, Lead Scoring und Analyse von Kundenabsichten.",
    bhtRole: "Wissenschaftlicher Mitarbeiter für Machine Learning",
    bht: "Entwicklung und Erklärung von Modellen zur Vorhersage von Studienabbrüchen für das DiSEA-Projekt.",
    getInTouch: "Lass uns sprechen",
    language: "Sprache",
  },
};

function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  const t = copy[language];
  return (
    <div className="lang-switch" role="group" aria-label={t.language}>
      <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
      <span aria-hidden="true">/</span>
      <button type="button" onClick={() => setLanguage("de")} aria-pressed={language === "de"}>DE</button>
    </div>
  );
}

function PageContent() {
  const { language } = useLanguage();
  const t = copy[language];
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="shell">
        <a className="brand" href="#main" aria-label={t.home}>
          <i className="emblem" aria-hidden="true">✳</i>{" "}Raj Waghela
        </a>
        <nav aria-label={t.navigation}>
          <a href="#work">{t.work}</a>
          <a href="#workflow">{t.agents}</a>
          <a href="#profile">{t.about}</a>
          <a className="contactnav" href="#contact">{t.contact}</a>
          <LanguageSwitch />
        </nav>
      </header>
      <main id="main">
        <section className="hero shell" aria-labelledby="name">
          <div className="identity">
            <div className="overline"><span className="line"></span> {t.role}</div>
            <h1 id="name">Raj<br />Waghela<span className="period">.</span></h1>
            <p className="intro">{t.hero}</p>
            <div className="actions">
              <a className="btn primary" href="#work">{t.explore}</a>
              <a className="textlink" href="#profile">{t.aboutMe}</a>
            </div>
          </div>
          <Portrait />
        </section>
        <div className="metabar">
          <div className="shell meta-inner">
            <span><b className="meta-icon">⌖</b> {t.location}</span>
            <span><b className="meta-icon">⌘</b> {t.systems}</span>
            <span><b className="meta-icon">◎</b> {t.human}</span>
          </div>
        </div>
        <section className="shell section agents-panel" id="workflow" aria-labelledby="agents-title">
          <div className="agents-intro">
            <div className="overline"><span className="line"></span> {t.applied}</div>
            <h2 id="agents-title">{t.problems}<span className="period">.</span></h2>
            <p className="lead">{t.evidence}</p>
          </div>
          <Workflow />
        </section>
        <section className="shell section" id="work">
          <div className="sectionhead">
            <div>
              <div className="overline"><span className="line"></span> {t.portfolio}</div>
              <h2>{t.selected}<span className="period">.</span></h2>
            </div>
            <span className="side-note">{t.inspect}</span>
          </div>
          <RouteRail />
          <Projects />
        </section>
        <section className="shell section about" id="profile">
          <div>
            <div className="overline"><span className="line"></span> {t.background}</div>
            <h2>{t.aboutRaj}<span className="period">.</span></h2>
            <p className="lead">{t.bio}</p>
            <p className="muted">{t.education}</p>
          </div>
          <div className="roles">
            <article>
              <span className="overline">ECOVIS KSO</span>
              <h3>{t.softwareEngineer}</h3>
              <p>{t.ecovis}</p>
            </article>
            <article>
              <span className="overline">aiio GmbH</span>
              <h3>{t.martechRole}</h3>
              <p>{t.aiio}</p>
            </article>
            <article>
              <span className="overline">Berliner Hochschule für Technik</span>
              <h3>{t.bhtRole}</h3>
              <p>{t.bht}</p>
            </article>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="shell footgrid">
          <div>
            <div className="overline"><span className="line"></span> {t.contact}</div>
            <h2>{t.getInTouch}<span className="period">.</span></h2>
          </div>
          <div className="contacts">
            <a href="mailto:rajwaghela4244@gmail.com">rajwaghela4244@gmail.com</a>
            <a href="tel:+4915773682994">+49 157 7368 2994</a>
          </div>
        </div>
        <div className="shell footbase">
          <span>Raj Waghela · Magdeburg</span>
          <div>
            <a href="https://github.com/Rajwaghela369">GitHub</a>
            <a href="https://www.linkedin.com/in/raj-waghela-635a981b0/">LinkedIn</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default function Page() {
  return (
    <LanguageProvider>
      <PageContent />
    </LanguageProvider>
  );
}
