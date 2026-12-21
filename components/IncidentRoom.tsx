"use client";

import { useEffect, useRef, useState } from "react";
import {
  abTest,
  changeLog,
  DROP_FROM,
  dimensions,
  hypotheses,
  incidentCopy,
  recovery,
  total,
  type Slice,
} from "@/content/incident";
import { prefersReducedMotion } from "@/lib/motion";

type Stage = 0 | 1 | 2 | 3 | 4; // check, segment, explain, test & fix, solved
type Line = { id: number; text: string; kind: "cmd" | "ok" | "bad" | "alert" | "info" };

const SERIES_COLORS = ["var(--text)", "var(--accent)", "var(--muted)"];

const fmtTime = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

/* ───────── Console: newest line types itself out ───────── */
function TypedLine({ line, animate }: { line: Line; animate: boolean }) {
  const [n, setN] = useState(animate ? 0 : line.text.length);
  useEffect(() => {
    if (!animate) return;
    let i = 0;
    const t = window.setInterval(() => {
      i += 3;
      setN(Math.min(i, line.text.length));
      if (i >= line.text.length) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [animate, line.text]);
  // Once a newer line arrives this one stops animating: show it in full.
  const shown = animate ? n : line.text.length;
  return (
    <li className={`ir-line is-${line.kind}`}>
      {line.text.slice(0, shown)}
      {shown < line.text.length ? <span className="ir-caret" aria-hidden="true" /> : null}
    </li>
  );
}

/* ───────── Line chart ───────── */
type ChartSeries = { id: string; label: string; values: number[]; color: string; state?: "found" | "dim" | "flat" };

function Chart({
  series,
  days,
  marker,
  fixAt,
  onPick,
  drawKey,
}: {
  series: ChartSeries[];
  days: number;
  marker?: number;
  fixAt?: number;
  onPick?: (id: string) => void;
  drawKey: string;
}) {
  const max = Math.max(...series.flatMap((s) => s.values)) * 1.18;
  const x = (i: number) => (i / (days - 1)) * 100;
  const y = (v: number) => 48 - (v / max) * 44;
  return (
    // Keyed so a new view remounts and replays the wipe-in.
    <div className="ir-chart" key={drawKey}>
      <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
        {[12, 24, 36].map((g) => (
          <line key={g} x1="0" x2="100" y1={g} y2={g} className="ir-grid" />
        ))}
        {marker !== undefined ? (
          <line x1={x(marker)} x2={x(marker)} y1="2" y2="48" className="ir-marker" />
        ) : null}
        {fixAt !== undefined ? <line x1={x(fixAt)} x2={x(fixAt)} y1="2" y2="48" className="ir-marker is-fix" /> : null}
        {series.map((s) => {
          const d = s.values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join(" ");
          return (
            <g key={`${drawKey}-${s.id}`} className={`ir-series${s.state ? ` is-${s.state}` : ""}`}>
              <path d={d} className="ir-path" style={{ stroke: s.color }} />
              {onPick ? <path d={d} className="ir-hit" onClick={() => onPick(s.id)} /> : null}
            </g>
          );
        })}
      </svg>
      {marker !== undefined ? (
        <span className="ir-tag" style={{ left: `${x(marker)}%` }}>
          day {marker + 1}
        </span>
      ) : null}
      {fixAt !== undefined ? (
        <span className="ir-tag is-fix" style={{ left: `${x(fixAt)}%` }}>
          fix live
        </span>
      ) : null}
    </div>
  );
}

export default function IncidentRoom() {
  const [stage, setStage] = useState<Stage>(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [checks, setChecks] = useState({ fresh: false, dupes: false });
  const [dimId, setDimId] = useState(dimensions[0].id);
  const [found, setFound] = useState<string[]>([]);
  const [evenSeen, setEvenSeen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [wrong, setWrong] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const [ab, setAb] = useState(0); // 0..1 test progress
  const [rolledOut, setRolledOut] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { id: 0, text: "ALERT  daily_signups  −23% vs 7-day average", kind: "alert" },
  ]);
  const lineId = useRef(1);
  const consoleRef = useRef<HTMLOListElement>(null);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = prefersReducedMotion();
  }, []);

  // Stopwatch
  useEffect(() => {
    if (startedAt === null || stage === 4) return;
    const t = window.setInterval(() => setElapsed(Date.now() - startedAt), 250);
    return () => clearInterval(t);
  }, [startedAt, stage]);

  // Keep the console scrolled to the newest line
  useEffect(() => {
    const el = consoleRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  function log(...entries: [string, Line["kind"]][]) {
    setLines((prev) => [...prev, ...entries.map(([text, kind]) => ({ id: lineId.current++, text, kind }))]);
  }
  function touch() {
    if (startedAt === null) setStartedAt(Date.now());
  }

  /* Stage 0: check the data */
  function runCheck(which: "fresh" | "dupes") {
    touch();
    if (checks[which]) return;
    const next = { ...checks, [which]: true };
    setChecks(next);
    if (which === "fresh") log(["> select max(loaded_at) from signups;", "cmd"], ["  loaded 6 min ago ✓ data is fresh", "ok"]);
    else
      log(
        ["> select count(*), count(distinct signup_id) from signups;", "cmd"],
        ["  48,210 = 48,210 ✓ nothing double-counted", "ok"]
      );
    if (next.fresh && next.dupes) {
      setFeedback("The data is real, so the drop is real. Time to slice it.");
      window.setTimeout(() => setStage(1), reduce.current ? 0 : 700);
    }
  }

  /* Stage 1: segment */
  const dim = dimensions.find((d) => d.id === dimId)!;
  function switchDim(id: string) {
    touch();
    setDimId(id);
    setFeedback("");
    log([`> select day, ${id}, count(*) from signups group by 1, 2;`, "cmd"]);
  }
  function pick(slice: Slice) {
    touch();
    if (stage !== 1) return;
    if (dim.even) {
      setFeedback("Every source fell by the same share. Where traffic comes from isn’t the cause.");
      if (!evenSeen) {
        setEvenSeen(true);
        log([`  ${dim.clue}`, "info"]);
      }
      return;
    }
    if (!slice.broken) {
      setFeedback(`${slice.label} is flat. Not this one.`);
      return;
    }
    if (found.includes(slice.id)) return;
    const next = [...found, slice.id];
    setFound(next);
    log([`  ${dim.clue}`, "bad"]);
    if (next.length < 2) {
      setFeedback(`${slice.label} broke (${slice.delta}). One more slice to find: try another dimension.`);
    } else {
      setFeedback("Two broken slices: mobile and Safari. Now explain why.");
      window.setTimeout(() => setStage(2), reduce.current ? 0 : 900);
    }
  }

  /* Stage 2: explain */
  function openLog() {
    touch();
    if (logOpen) return;
    setLogOpen(true);
    log(["> select * from change_log where day between 20 and 23;", "cmd"], ["  day 22: sign-up form v2 released", "info"]);
  }
  function guess(id: string) {
    touch();
    const h = hypotheses.find((x) => x.id === id)!;
    if (!h.correct) {
      if (!wrong.includes(id)) setWrong([...wrong, id]);
      setFeedback(h.why);
      log([`  ✗ rejected: ${h.text.toLowerCase()}`, "bad"]);
      return;
    }
    setFeedback(h.why);
    log(["  ✓ cause: form v2 breaks submit on Safari mobile", "ok"]);
    window.setTimeout(() => setStage(3), reduce.current ? 0 : 700);
  }

  /* Stage 3: test, then fix */
  function runTest() {
    touch();
    if (ab > 0) return;
    log(["> run test: 50% of Safari mobile get the fixed form, 7 days", "cmd"]);
    if (reduce.current) {
      setAb(1);
      log([`  fixed ${abTest.variant.rate}% vs old ${abTest.control.rate}% · quality unchanged ✓`, "ok"]);
      return;
    }
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 2600);
      setAb(k);
      if (k < 1) requestAnimationFrame(tick);
      else log([`  fixed ${abTest.variant.rate}% vs old ${abTest.control.rate}% · quality unchanged ✓`, "ok"]);
    };
    requestAnimationFrame(tick);
  }
  function rollOut() {
    setRolledOut(true);
    log(["> rollout fixed form to 100%", "cmd"], ["  sign-ups back to baseline ✓ incident closed", "ok"]);
    window.setTimeout(() => setStage(4), reduce.current ? 0 : 1600);
  }

  function reset() {
    setStage(0);
    setStartedAt(null);
    setElapsed(0);
    setChecks({ fresh: false, dupes: false });
    setDimId(dimensions[0].id);
    setFound([]);
    setEvenSeen(false);
    setLogOpen(false);
    setWrong([]);
    setFeedback("");
    setAb(0);
    setRolledOut(false);
    setLines([{ id: lineId.current++, text: "ALERT  daily_signups  −23% vs 7-day average", kind: "alert" }]);
  }

  /* Chart for the current stage */
  const totalSeries: ChartSeries[] = [
    { id: "total", label: "All sign-ups", values: rolledOut ? [...total, ...recovery] : total, color: "var(--accent)" },
  ];
  const chart =
    stage === 1 ? (
      <Chart
        drawKey={dimId}
        days={total.length}
        marker={DROP_FROM}
        onPick={(id) => pick(dim.slices.find((s) => s.id === id)!)}
        series={dim.slices.map((s, i) => ({
          id: s.id,
          label: s.label,
          values: s.values,
          color: found.includes(s.id) ? "var(--red)" : SERIES_COLORS[i],
          state: found.includes(s.id) ? "found" : undefined,
        }))}
      />
    ) : (
      <Chart
        drawKey={rolledOut ? "recovered" : "total"}
        days={rolledOut ? total.length + recovery.length : total.length}
        marker={DROP_FROM}
        fixAt={rolledOut ? total.length : undefined}
        series={totalSeries}
      />
    );

  const abDay = Math.round(ab * abTest.days);
  const ctrlRate = (abTest.control.rate * Math.min(1, ab * 1.4)).toFixed(1);
  const fixRate = (abTest.variant.rate * Math.min(1, ab * 1.4)).toFixed(1);

  return (
    <div className="ir" id="incident" data-reveal>
      <div className="ir-head">
        <p className="eyebrow">{incidentCopy.eyebrow}</p>
        <div className="ir-alert">
          <span className="ir-siren" aria-hidden="true" />
          <h3 className="chapter-title">{incidentCopy.alert}</h3>
        </div>
        <p className="muted">{incidentCopy.task}</p>
      </div>

      <div className="card ir-room">
        <div className="ir-bar">
          <ol className="ir-steps" aria-label="Investigation steps">
            {incidentCopy.steps.map((s, i) => (
              <li key={s} className={stage > i ? "is-done" : stage === i ? "is-now" : ""} aria-current={stage === i ? "step" : undefined}>
                <span className="ir-step-n">{stage > i ? "✓" : i + 1}</span>
                <span className="ir-step-label">{s}</span>
              </li>
            ))}
          </ol>
          <span className={`ir-clock${startedAt !== null && stage < 4 ? " is-running" : ""}`} aria-label={`Time ${fmtTime(elapsed)}`}>
            {fmtTime(elapsed)}
          </span>
        </div>

        <div className="ir-grid-main">
          <div className="ir-main">
            {stage < 4 ? chart : null}

            {stage === 1 ? (
              <>
                <div className="ir-tabs" role="tablist" aria-label="Slice the data by">
                  {dimensions.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      role="tab"
                      aria-selected={d.id === dimId}
                      className="pill pill-btn"
                      onClick={() => switchDim(d.id)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                <p className="ir-prompt">Find the slice that broke. Click its line, or its name:</p>
                <div className="ir-legend">
                  {dim.slices.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`ir-key${found.includes(s.id) ? " is-found" : ""}`}
                      onClick={() => pick(s)}
                    >
                      <span className="ir-swatch" style={{ background: found.includes(s.id) ? "var(--red)" : SERIES_COLORS[i] }} />
                      {s.label}
                      {found.includes(s.id) || (dim.even && evenSeen) ? <span className="ir-delta">{s.delta}</span> : null}
                    </button>
                  ))}
                </div>
              </>
            ) : null}

            {stage === 0 ? (
              <div className="ir-actions">
                <p className="ir-prompt">Before trusting a drop, make sure the number itself is real:</p>
                <button type="button" className="btn btn-ghost ir-btn" aria-pressed={checks.fresh} onClick={() => runCheck("fresh")}>
                  {checks.fresh ? "✓ " : ""}Is the data fresh?
                </button>
                <button type="button" className="btn btn-ghost ir-btn" aria-pressed={checks.dupes} onClick={() => runCheck("dupes")}>
                  {checks.dupes ? "✓ " : ""}Is a join double-counting?
                </button>
              </div>
            ) : null}

            {stage === 2 ? (
              <div className="ir-actions">
                <ul className="ir-evidence" aria-label="Evidence so far">
                  <li>Data fresh ✓</li>
                  <li>No double counting ✓</li>
                  <li className="is-bad">Mobile −58%</li>
                  <li className="is-bad">Safari −77%</li>
                  <li>Sources fell evenly</li>
                  <li>Started day 22</li>
                </ul>
                <button type="button" className="btn btn-ghost ir-btn" onClick={openLog} aria-expanded={logOpen}>
                  {logOpen ? "Change log" : "Check the change log"}
                </button>
                {logOpen ? (
                  <ol className="ir-changelog">
                    {changeLog.map((c) => (
                      <li key={c.day} className={c.day === DROP_FROM + 1 ? "is-hit" : ""}>
                        <span>day {c.day}</span> {c.text}
                      </li>
                    ))}
                  </ol>
                ) : null}
                <p className="ir-prompt">What caused it?</p>
                <div className="ir-options">
                  {hypotheses.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      className={`ir-option${wrong.includes(h.id) ? " is-wrong" : ""}`}
                      disabled={wrong.includes(h.id)}
                      onClick={() => guess(h.id)}
                    >
                      {h.text}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {stage === 3 ? (
              <div className="ir-actions">
                <p className="ir-prompt">Don’t ship on a hunch. Test the fix on half of Safari mobile first:</p>
                <div className="ir-ab">
                  {[
                    { l: abTest.control.label, r: ctrlRate, w: (Number(ctrlRate) / abTest.variant.rate) * 100, cls: "" },
                    { l: abTest.variant.label, r: fixRate, w: (Number(fixRate) / abTest.variant.rate) * 100, cls: " is-win" },
                  ].map((row) => (
                    <div key={row.l} className="ir-ab-row">
                      <span>{row.l}</span>
                      <span className="ir-ab-track">
                        <span className={`ir-ab-bar${row.cls}`} style={{ width: `${row.w}%` }} />
                      </span>
                      <span className="ir-ab-val">{row.r}%</span>
                    </div>
                  ))}
                  <p className="ir-ab-meta">
                    {ab === 0 ? "Not started" : ab < 1 ? `Running… day ${abDay} of ${abTest.days}` : `Day ${abTest.days} of ${abTest.days} · ${abTest.guardrail}`}
                  </p>
                </div>
                {ab === 0 ? (
                  <button type="button" className="btn btn-primary ir-btn" onClick={runTest}>
                    Run the test
                  </button>
                ) : null}
                {ab >= 1 && !rolledOut ? (
                  <button type="button" className="btn btn-primary ir-btn" onClick={rollOut}>
                    Roll out to everyone
                  </button>
                ) : null}
              </div>
            ) : null}

            {stage === 4 ? (
              <div className="ir-solved">
                <p className="eyebrow">INCIDENT CLOSED</p>
                <p className="ir-solved-time">{fmtTime(elapsed)}</p>
                <p className="ir-solved-meta">
                  {wrong.length === 0 ? "No wrong guesses. Clean investigation." : `${wrong.length} wrong guess${wrong.length > 1 ? "es" : ""} ruled out along the way.`}
                </p>
                <Chart drawKey="final" days={total.length + recovery.length} marker={DROP_FROM} fixAt={total.length} series={totalSeries} />
                <p className="ir-closing">{incidentCopy.closing}</p>
                <button type="button" className="btn btn-ghost ir-btn" onClick={reset}>
                  Run it again
                </button>
              </div>
            ) : null}

            <p className="ir-feedback" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="ir-console" aria-label="Query log">
            <div className="ir-console-head">
              <span className="ir-dot" />
              <span className="ir-dot" />
              <span className="ir-dot" />
              <span className="ir-console-title">investigation.sql</span>
            </div>
            <ol ref={consoleRef}>
              {lines.map((l, i) => (
                <TypedLine key={l.id} line={l} animate={i === lines.length - 1 && !reduce.current && l.id !== 0} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
