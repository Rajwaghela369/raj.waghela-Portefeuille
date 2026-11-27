"use client";

import { useEffect, useRef, useState } from "react";

const CLOCK = 38;
const phases = [
  { start: 0, label: "Goal", event: "new objective", title: "A goal arrives at the Orchestrator Agent." },
  { start: 4, label: "Plan", event: "orchestrator · SKILL.md", title: "The Orchestrator reads its skill and prepares the retrieval task." },
  { start: 8, label: "Retrieve", event: "context agent · RAG", title: "The Context Agent retrieves matching notes from the vector database." },
  { start: 13, label: "GraphRAG", event: "context agent · memory graph", title: "The Context Agent follows linked evidence through graph memory." },
  { start: 18, label: "Handoff", event: "orchestrator ⇄ context", title: "The two agents meet and exchange one evidence capsule." },
  { start: 23, label: "MCP", event: "action agent · tool call", title: "The Action Agent connects to MCP and executes the selected tool." },
  { start: 29, label: "Deliver", event: "verified result", title: "The Action Agent delivers the result with its context attached." },
  { start: 34, label: "Reset", event: "relay ready", title: "The agents return to their stations for the next objective." },
];

const bases = {
  orchestrator: [170, 177],
  context: [380, 177],
  action: [590, 177],
};

const handoffs = {
  first: [[275, 235], [330, 235]],
  second: [[475, 235], [530, 235]],
};

function onRoute(points, fraction) {
  const lengths = points.slice(1).map(([x, y], index) => Math.hypot(x - points[index][0], y - points[index][1]));
  let remaining = Math.max(0, Math.min(1, fraction)) * lengths.reduce((sum, value) => sum + value, 0);
  for (let index = 0; index < lengths.length; index += 1) {
    if (remaining <= lengths[index]) {
      const amount = remaining / lengths[index];
      return points[index].map((value, axis) => value + (points[index + 1][axis] - value) * amount);
    }
    remaining -= lengths[index];
  }
  return points.at(-1);
}

function travel(start, end, amount, bend = 0) {
  return onRoute([start, [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2 + bend], end], amount);
}

function Unit({ accent }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy="5" rx="18" ry="6" fill="#081015" opacity=".74" />
      <path d="M-11 -4v6m22-6v6" stroke={accent} strokeWidth="4" />
      <rect x="-17" y="-30" width="34" height="24" rx="7" fill="#20323b" stroke={accent} strokeWidth="2.2" />
      <rect x="-12" y="-25" width="24" height="12" rx="3" fill="#0a171e" />
      <path d="M-6 -20v3m12-3v3M0-31v-6" stroke={accent} strokeWidth="3" />
      <circle cy="-39" r="3.2" fill={accent} />
      <path d="M-21 -24v9m42-9v9" stroke={accent} strokeWidth="3" />
    </g>
  );
}

function Agent({ part, name, role, accent }) {
  return (
    <g data-part={part}>
      <Unit accent={accent} />
      <text className="agent-label" y="22" textAnchor="middle">{name}</text>
      <text className="agent-role" y="34" textAnchor="middle">{role}</text>
    </g>
  );
}

function Satellite({ x, title, owner, color, children }) {
  return (
    <g transform={`translate(${x} 55)`} strokeLinejoin="round">
      <path d="M-49 -29H49V25H-49Z" fill="#17262b" stroke={color} />
      <path d="M-40 -20H40V16H-40Z" fill="#1e3136" stroke={color} opacity=".72" />
      {children}
      <text className="node-name" y="42" textAnchor="middle">{title}</text>
      <text className="owner-label" y="55" textAnchor="middle">{owner}</text>
    </g>
  );
}

function Architecture({ phase }) {
  const active = phases[phase].label;
  return (
    <>
      <g className="relay-track" fill="none" strokeLinecap="round">
        <path d="M52 177H137M203 177H347M413 177H557M623 177H713" stroke="#0a151b" strokeWidth="10" />
        <path d="M52 177H137M203 177H347M413 177H557M623 177H713" stroke="#6d817b" strokeWidth="1.5" strokeDasharray="4 5" />
      </g>
      <g className="ownership-lines" fill="none" strokeWidth="1.5" strokeDasharray="3 3">
        <path d="M118 112 151 142" className={["Goal", "Plan"].includes(active) ? "active" : ""} />
        <path d="M222 112 189 142" className={active === "Plan" ? "active" : ""} />
        <path d="M332 112 365 142" className={active === "Retrieve" ? "active" : ""} />
        <path d="M428 112 395 142" className={active === "GraphRAG" ? "active" : ""} />
        <path d="M590 112V139" className={active === "MCP" ? "active" : ""} />
      </g>
      <Satellite x={70} title="Goal" owner="Orchestrator" color="#e6bc8e">
        <circle r="16" fill="none" stroke="#efc594" /><circle r="8" fill="none" stroke="#efc594" /><circle r="2.5" fill="#efc594" />
      </Satellite>
      <Satellite x={222} title="SKILL.md" owner="Orchestrator" color="#e6bc8e">
        <path d="M-16 -18H7l11 11v19h-34Z" fill="#493d2c" stroke="#efc594" />
        <path d="M7-18v11h11m-27 5H8m-17 6H3" fill="none" stroke="#efc594" strokeWidth="1.5" />
      </Satellite>
      <Satellite x={332} title="Vector DB" owner="Context Agent" color="#82d6c9">
        <g transform="translate(0 -3)" fill="#26494a" stroke="#94dfd3">
          <path d="M-20 -13v18c0 11 40 11 40 0v-18Z" /><ellipse cy="-13" rx="20" ry="7" />
          <path d="M-20-6c0 10 40 10 40 0m-40 8c0 10 40 10 40 0" fill="none" />
        </g>
      </Satellite>
      <Satellite x={458} title="Graph memory" owner="Context Agent" color="#b6a8e3">
        <g className={active === "GraphRAG" ? "memory-graph traversing" : "memory-graph"}>
          <path d="M-27 5 0-14 27 5M0-14 8 13M-27 5 8 13 27 5" fill="none" stroke="#b6a8e3" />
          {[[-27,5],[0,-14],[27,5],[8,13]].map(([x,y], index) => <circle key={index} cx={x} cy={y} r="4" fill={index === 1 ? "#e8e0ff" : "#a99bd5"} />)}
        </g>
      </Satellite>
      <Satellite x={590} title="MCP tools" owner="Action Agent" color="#efa979">
        <g transform="translate(0 -4)" fill="#51453c" stroke="#ffbd8e">
          <rect x="-24" y="-15" width="48" height="10" rx="2" /><rect x="-24" y="-1" width="48" height="10" rx="2" />
          <circle cx="14" cy="-10" r="2.5" fill="#b8ffe4" /><circle cx="14" cy="4" r="2.5" fill="#b8ffe4" />
        </g>
      </Satellite>
      <g transform="translate(710 177)">
        <path d="m-19 -2 11 11 27-27" fill="none" stroke="#b8e5b1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <text className="node-name" y="30" textAnchor="middle">Result</text>
      </g>
      <g transform="translate(302 235)"><ellipse className={active === "Handoff" ? "meeting-ring active" : "meeting-ring"} rx="58" ry="38" /><text className="hub-label" y="44" textAnchor="middle">CONTEXT HANDOFF</text></g>
      <g transform="translate(502 235)"><ellipse className={active === "MCP" ? "meeting-ring active" : "meeting-ring"} rx="58" ry="38" /><text className="hub-label" y="44" textAnchor="middle">ACTION HANDOFF</text></g>
    </>
  );
}

function stateAt(time) {
  const phase = phases.findLastIndex(({ start }) => time >= start);
  const start = phases[phase].start;
  const end = phases[phase + 1]?.start ?? CLOCK;
  const progress = (time - start) / (end - start);
  const positions = { ...bases };

  if (phase === 1) positions.orchestrator = travel(bases.orchestrator, handoffs.first[0], progress, -18);
  if (phase === 2 || phase === 3) {
    positions.orchestrator = handoffs.first[0];
    positions.context = travel(bases.context, handoffs.first[1], phase === 2 ? progress : 1, -12);
  }
  if (phase === 4) {
    positions.orchestrator = handoffs.first[0];
    positions.context = handoffs.first[1];
  }
  if (phase === 5) {
    positions.context = travel(handoffs.first[1], handoffs.second[0], progress, 12);
    positions.action = travel(bases.action, handoffs.second[1], progress, -18);
  }
  if (phase === 6) positions.action = travel(handoffs.second[1], [682, 177], progress, -22);
  if (phase === 7) {
    positions.orchestrator = travel(handoffs.first[0], bases.orchestrator, progress, 12);
    positions.context = travel(handoffs.second[0], bases.context, progress, 12);
    positions.action = travel([682, 177], bases.action, progress, 8);
  }
  return { phase, progress, positions };
}

function capsuleAt({ phase, progress, positions }) {
  if (phase === 0) return travel([70, 106], positions.orchestrator, progress);
  if (phase === 1) return travel([222, 106], positions.orchestrator, progress);
  if (phase === 2) return travel([332, 106], positions.context, progress);
  if (phase === 3) return travel([458, 106], positions.context, progress);
  if (phase === 4) return travel(positions.orchestrator, positions.context, progress);
  if (phase === 5) return travel(positions.context, positions.action, progress);
  if (phase === 6) return travel(positions.action, [710, 177], progress);
  return bases.orchestrator;
}

export default function Workflow() {
  const diagram = useRef(null);
  const epoch = useRef(null);
  const phaseRef = useRef(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const svg = diagram.current;
    const lookup = (name) => svg.querySelector(`[data-part="${name}"]`);
    const agents = Object.fromEntries(["orchestrator", "context", "action"].map((name) => [name, lookup(name)]));
    const capsule = lookup("context-capsule");
    const beams = lookup("handoff-beams");
    let frame;
    if (epoch.current === null) epoch.current = performance.now();

    function draw(now) {
      const state = stateAt(((now - epoch.current) / 1000) % CLOCK);
      if (phaseRef.current !== state.phase) { phaseRef.current = state.phase; setPhase(state.phase); }
      for (const [name, element] of Object.entries(agents)) {
        const [x, y] = state.positions[name];
        element.setAttribute("transform", `translate(${x} ${y + Math.sin(now / 170 + x) * 1.25}) scale(.9)`);
      }
      const [x, y] = capsuleAt(state);
      capsule.setAttribute("transform", `translate(${x} ${y - 22})`);
      capsule.setAttribute("opacity", state.phase === 7 ? "0" : "1");
      beams.setAttribute("opacity", [4, 5].includes(state.phase) ? "1" : ".12");
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <figure className="workflow" aria-labelledby="workflow-title">
      <div className="wf-head">
        <span className="wf-title" id="workflow-title"><i aria-hidden="true" /> Agent relay</span>
        <span className="wf-meta">orchestrate / retrieve / act</span>
      </div>
      <svg ref={diagram} className="wf-map" viewBox="0 0 760 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="An Orchestrator Agent reads a skill, a Context Agent retrieves vector and graph memory, and an Action Agent executes with MCP. One context capsule moves between them.">
        <defs>
          <pattern id="relay-grid" width="48" height="24" patternUnits="userSpaceOnUse"><path d="M0 0 48 24M0 24 48 0" stroke="#88b9bf" strokeWidth=".55" opacity=".2" /></pattern>
          <radialGradient id="relay-floor"><stop stopColor="#29434b" /><stop offset="1" stopColor="#111d23" /></radialGradient>
        </defs>
        <rect width="760" height="300" fill="url(#relay-floor)" /><rect width="760" height="300" fill="url(#relay-grid)" />
        <Architecture phase={phase} />
        <g data-part="handoff-beams" className="handoff-beams" fill="none" stroke="#c8f7e6" strokeDasharray="4 4"><path d="M275 216H330M475 216H530" /></g>
        <Agent part="orchestrator" name="ORCHESTRATOR" role="plan" accent="#efbd89" />
        <Agent part="context" name="CONTEXT" role="retrieve" accent="#83ded0" />
        <Agent part="action" name="ACTION" role="execute" accent="#ffae7c" />
        <g data-part="context-capsule" className="handoff-packet"><rect x="-9" y="-7" width="18" height="14" rx="3" fill="#ecfff5" stroke="#7ee2c7" /><path d="M-4-2h8m-8 4h5" stroke="#447f72" strokeWidth="1.4" /></g>
      </svg>
      <figcaption className="wf-caption"><div><span className="wf-event">{phases[phase].event}</span><strong>{phases[phase].title}</strong></div></figcaption>
      <ol className="wf-steps" aria-label="Agent relay progress">{phases.map(({ label }, index) => <li key={label} aria-current={phase === index ? "step" : undefined}>{label}</li>)}</ol>
    </figure>
  );
}
