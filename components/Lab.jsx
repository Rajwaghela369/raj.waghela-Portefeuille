"use client";
import { useEffect, useState } from "react";
const scenarios = {
  clear: {
    name: "Explicit commitment",
    quote:
      "I’ll send the revised proposal to Mara on Friday. Please add that to my follow-ups.",
    evidence: "“I’ll send the revised proposal to Mara on Friday.”",
  },
  uncertain: {
    name: "Missing commitment",
    quote:
      "Mara might want a revised proposal. We haven’t agreed on who will send it or when.",
  },
};
const states = {
  idle: [
    "Ready to read",
    "Run the example to extract a candidate task from the source.",
  ],
  read: [
    "Source loaded",
    "The example contains a request about a revised proposal. Check whether the speaker committed to an action.",
  ],
  review: [
    "Approval required",
    "Proposed task: send the revised proposal to Mara on Friday.",
  ],
  blocked: [
    "Insufficient evidence",
    "The speaker mentions a possibility. The source gives no commitment, owner or deadline, so the workflow stops here.",
  ],
  approved: [
    "Task approved",
    "The example task is recorded in this browser session.",
  ],
  declined: [
    "Proposal declined",
    "Review complete. The proposed task was discarded.",
  ],
};
const storage = "rw-lab-v1";
export default function Lab() {
  const [run, setRun] = useState({ scenario: "clear", phase: "idle" }),
    [loaded, setLoaded] = useState(false);
  const { scenario, phase } = run;
  useEffect(() => {
    try {
      const r = JSON.parse(sessionStorage.getItem(storage));
      if (
        r &&
        Object.hasOwn(scenarios, r.scenario) &&
        Object.hasOwn(states, r.phase)
      )
        setRun(r);
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded)
      try {
        sessionStorage.setItem(storage, JSON.stringify(run));
      } catch {}
  }, [run, loaded]);
  function step(phase) {
    setRun({ ...run, phase });
  }
  const position = {
    idle: -1,
    read: 0,
    review: 2,
    blocked: 1,
    approved: 2,
    declined: 2,
  }[phase];
  return (
    <div className="lab">
      <div className="labhead">
        <span className="labtitle">
          <span className="terminal" aria-hidden="true">
            ›_
          </span>{" "}
          CogniDeal sandbox
        </span>
        <span className="overline">Local simulation</span>
      </div>
      <div className="labcols">
        <div className="inputpane">
          <label htmlFor="scenario" className="overline">
            Source transcript
          </label>
          <select
            id="scenario"
            value={scenario}
            onChange={(e) =>
              setRun({ scenario: e.target.value, phase: "idle" })
            }
          >
            {Object.entries(scenarios).map(([id, s]) => (
              <option key={id} value={id}>
                {s.name}
              </option>
            ))}
          </select>
          <blockquote>“{scenarios[scenario].quote}”</blockquote>
          <p className="small">Fictional sales call excerpt</p>
        </div>
        <div className="outputpane">
          <div className="overline">Execution trace</div>
          <ol id="stages">
            {["Read source", "Check evidence", "Human review"].map((s, i) => (
              <li className={i <= position ? "done" : ""} key={s}>
                {s}
              </li>
            ))}
          </ol>
          <div aria-live="polite" aria-atomic="true">
            <h3>{states[phase][0]}</h3>
            <p>{states[phase][1]}</p>
            {phase === "review" && (
              <p className="evidence">{scenarios.clear.evidence}</p>
            )}
          </div>
          <div className="runbuttons">
            {phase === "idle" ? (
              <button className="btn primary" onClick={() => step("read")}>
                Run example
              </button>
            ) : phase === "read" ? (
              <button
                className="btn primary"
                onClick={() =>
                  step(scenario === "clear" ? "review" : "blocked")
                }
              >
                Check evidence
              </button>
            ) : phase === "review" ? (
              <>
                <button
                  className="btn primary"
                  onClick={() => step("approved")}
                >
                  Approve task
                </button>
                <button className="btn plain" onClick={() => step("declined")}>
                  Decline
                </button>
              </>
            ) : null}
            {phase !== "idle" && (
              <button className="reset" onClick={() => step("idle")}>
                Reset run
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
