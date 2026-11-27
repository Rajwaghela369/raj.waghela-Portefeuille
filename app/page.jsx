import Portrait from "../components/Portrait";
import Projects from "../components/Projects";
import Lab from "../components/Lab";
import Workflow from "../components/Workflow";
import RouteRail from "../components/RouteRail";
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="shell">
        <a className="brand" href="#main" aria-label="Raj Waghela home">
          <i className="emblem" aria-hidden="true">
            ✳
          </i>{" "}
          Raj Waghela
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#workflow">AI agents</a>
          <a href="#profile">About</a>
          <a className="contactnav" href="#contact">
            Contact
          </a>
        </nav>
      </header>
      <main id="main">
        <section className="hero shell" aria-labelledby="name">
          <div className="identity">
            <div className="overline">
              <span className="line"></span> Applied AI engineer
            </div>
            <h1 id="name">
              Raj
              <br />
              Waghela<span className="period">.</span>
            </h1>
            <p className="intro">
              I design agentic systems that show their evidence and know when to
              ask a human.
            </p>
            <div className="actions">
              <a className="btn primary" href="#work">
                Explore my work
              </a>
              <a className="textlink" href="#profile">
                About me
              </a>
            </div>
          </div>
          <Portrait />
        </section>
        <div className="metabar">
          <div className="shell meta-inner">
            <span>
              <b className="meta-icon">⌖</b> Magdeburg, Germany
            </span>
            <span>
              <b className="meta-icon">⌘</b> Agentic systems design
            </span>
            <span>
              <b className="meta-icon">◎</b> Human-in-the-loop AI
            </span>
          </div>
        </div>
        <section className="shell section agents-panel" id="workflow" aria-labelledby="agents-title">
          <div className="agents-intro">
            <h2 id="agents-title">AI agents<span className="period">.</span></h2>
            <p className="lead">Follow one context capsule as an Orchestrator plans, a Context Agent retrieves memory, and an Action Agent executes through MCP.</p>
          </div>
          <Workflow />
        </section>
        <section className="shell section" id="work">
          <div className="sectionhead">
            <div>
              <div className="overline">
                <span className="line"></span> Portfolio
              </div>
              <h2>
                Selected systems<span className="period">.</span>
              </h2>
            </div>
            <span className="side-note">Select a system to inspect</span>
          </div>
          <RouteRail />
          <Projects />
        </section>
        <section className="shell section" id="lab">
          <div className="sectionhead">
            <div>
              <div className="overline">
                <span className="line"></span> Interactive walkthrough
              </div>
              <h2>
                Decision trace<span className="period">.</span>
              </h2>
            </div>
          </div>
          <p className="lead">
            Try the approval loop behind CogniDeal. Pick an example and follow a
            proposed task back to its source.
          </p>
          <Lab />
          <RouteRail reverse />
        </section>
        <section className="shell section about" id="profile">
          <div>
            <div className="overline">
              <span className="line"></span> Background
            </div>
            <h2>
              About Raj<span className="period">.</span>
            </h2>
            <p className="lead">
              I’m an applied AI engineer in Magdeburg. My work spans sales
              research, document automation and on-premise language models.
            </p>
            <p className="muted">
              M.Sc. Data Science, Berliner Hochschule für Technik. B.Sc.
              Computer Science, University of Mumbai.
            </p>
          </div>
          <div className="roles">
            <article>
              <span className="overline">ECOVIS KSO</span>
              <h3>Software Engineer</h3>
              <p>
                Document agents, contract workflows and private LLM
                infrastructure for advisors.
              </p>
            </article>
            <article>
              <span className="overline">aiio GmbH</span>
              <h3>MarTech Specialist, CDP &amp; AI</h3>
              <p>
                Connected CRM and advertising data to research agents, lead
                scoring and customer intent analysis.
              </p>
            </article>
            <article>
              <span className="overline">Berliner Hochschule für Technik</span>
              <h3>Machine Learning Research Assistant</h3>
              <p>
                Built and explained student dropout prediction models for the
                DiSEA project.
              </p>
            </article>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="shell footgrid">
          <div>
            <div className="overline">
              <span className="line"></span> Contact
            </div>
            <h2>
              Get in touch<span className="period">.</span>
            </h2>
          </div>
          <div className="contacts">
            <a href="mailto:rajwaghela4244@gmail.com">
              rajwaghela4244@gmail.com
            </a>
            <a href="tel:+4915773682994">+49 157 7368 2994</a>
          </div>
        </div>
        <div className="shell footbase">
          <span>Raj Waghela · Magdeburg</span>
          <div>
            <a href="https://github.com/Rajwaghela369">GitHub</a>
            <a href="https://www.linkedin.com/in/raj-waghela-635a981b0/">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
