"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServerSnapshot() {
  return false;
}

/* The closing scene, pushed to the edge: a moss-film microcosmos at
   night. Failed runs drift as distress-blinking motes (this week's
   crashes). The tardigrade breathes, its legs paddle, its snout
   turns toward your cursor — and when a failing run drifts close it
   reaches, diagnoses it, and the mote resolves green in the log. The
   log speaks the CLI: category, process, and how long it took. */

const FAILED_RUNS: { name: string; category: string }[] = [
  { name: "ALIGN_STAR (sample_07)", category: "OOM" },
  { name: "CALL_VARIANTS (sample_12)", category: "walltime" },
  { name: "BWA_MEM (sample_08)", category: "OOM" },
  { name: "MARK_DUPLICATES (sample_03)", category: "container" },
  { name: "QUANT_SALMON (sample_11)", category: "OOM" },
  { name: "HAPLOTYPE_CALLER (sample_22)", category: "walltime" },
  { name: "FEATURECOUNTS (sample_14)", category: "missing input" },
  { name: "STAR_INDEX (sample_15)", category: "OOM" },
  { name: "SORT_BAM (sample_17)", category: "walltime" },
  { name: "TRIM_READS (sample_19)", category: "container" },
  { name: "MULTIQC (sample_01)", category: "missing input" },
  { name: "FASTQC (sample_06)", category: "OOM" },
];

type Run = {
  id: number;
  name: string;
  category: string;
  baseX: number;
  baseY: number;
  ampX: number;
  ampY: number;
  speed: number;
  phase: number;
  depth: number;
  blinkDur: number;
  caught: boolean;
};

/* Integer-only hash (no Math.sin): the spec guarantees bit-identical
   results for +, *, ^, >>> across every JS engine, so SSR and the
   client always agree on these "random" positions — Math.sin isn't
   guaranteed bit-identical cross-engine and produced hydration
   mismatches here. */
function rnd(id: number, n: number) {
  let h = (Math.imul(id, 374761393) + Math.imul(n, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = (h ^ (h >>> 16)) >>> 0;
  return h / 4294967295;
}

function makeRun(id: number, item: { name: string; category: string }, lane: number): Run {
  return {
    id,
    name: item.name,
    category: item.category,
    baseX: 5 + rnd(id, 1) * 44,
    baseY: 14 + lane * 10.5 + rnd(id, 2) * 4,
    ampX: 2.5 + rnd(id, 3) * 4,
    ampY: 1.5 + rnd(id, 4) * 2.5,
    speed: 0.22 + rnd(id, 5) * 0.35,
    phase: rnd(id, 6) * Math.PI * 2,
    depth: 0.35 + rnd(id, 7) * 0.65,
    blinkDur: 3.2 + rnd(id, 8) * 2.6,
    caught: false,
  };
}

const SPECKS = Array.from({ length: 26 }, (_, i) => ({
  left: rnd(i + 40, 1) * 96 + 1,
  top: rnd(i + 40, 2) * 46 + 2,
  size: rnd(i + 40, 3) > 0.75 ? 2 : 1,
  delay: rnd(i + 40, 4) * 5,
  dur: 2.5 + rnd(i + 40, 5) * 4,
}));

const SPORES = Array.from({ length: 9 }, (_, i) => ({
  left: rnd(i + 80, 1) * 92 + 2,
  top: 30 + rnd(i + 80, 2) * 60,
  delay: rnd(i + 80, 3) * 12,
  dur: 13 + rnd(i + 80, 4) * 11,
}));

type Arc = { x1: number; y1: number; x2: number; y2: number } | null;
type Phase = "idle" | "cock" | "lunge";

export function CrawlScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<SVGSVGElement>(null);
  const snoutRef = useRef<SVGGElement>(null);
  const runRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [initialRuns] = useState<Run[]>(() =>
    FAILED_RUNS.slice(0, 6).map((n, i) => makeRun(i, n, i))
  );
  const runsRef = useRef<Run[]>(initialRuns);
  const nextName = useRef(6);
  const [log, setLog] = useState<string[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [arc, setArc] = useState<Arc>(null);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  /* the snout turns toward the cursor — a slow probing tilt, not a locked stare */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onMove = (e: MouseEvent) => {
      const snout = snoutRef.current;
      const body = bodyRef.current;
      if (!snout || !body) return;
      const br = body.getBoundingClientRect();
      const headX = br.left + br.width * 0.22;
      const headY = br.top + br.height * 0.58;
      const dx = e.clientX - headX;
      const dy = e.clientY - headY;
      const angle = Math.max(-14, Math.min(14, (Math.atan2(dy, dx) * 180) / Math.PI / 4));
      snout.style.transform = `rotate(${angle}deg)`;
    };
    stage.addEventListener("mousemove", onMove);
    return () => stage.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    if (reduced) return;

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      runsRef.current.forEach((f, i) => {
        const el = runRefs.current[i];
        if (!el || f.caught) return;
        const x =
          f.baseX +
          Math.sin(t * f.speed * 2 + f.phase) * f.ampX +
          Math.sin(t * f.speed * 5.3 + f.phase * 2) * 0.8;
        const y =
          f.baseY +
          Math.cos(t * f.speed * 1.6 + f.phase * 1.3) * f.ampY +
          Math.cos(t * f.speed * 4.1 + f.phase) * 0.6;
        el.style.left = `${x}%`;
        el.style.top = `${y}%`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const doDiagnose = () => {
      const alive = runsRef.current.filter((f) => !f.caught);
      const stage = stageRef.current;
      const body = bodyRef.current;
      if (!alive.length || !stage || !body) return;
      const victim = alive.reduce((a, b) => (a.baseX > b.baseX ? a : b));
      const idx = runsRef.current.indexOf(victim);
      const runEl = runRefs.current[idx];
      if (!runEl) return;

      /* 1 — telegraph: the legs brace and the snout cocks toward it */
      setPhase("cock");

      setTimeout(() => {
        /* 2 — the reach */
        const sr = stage.getBoundingClientRect();
        const br = body.getBoundingClientRect();
        const fr = runEl.getBoundingClientRect();
        const mouth = {
          x: br.left - sr.left + br.width * 0.15,
          y: br.top - sr.top + br.height * 0.56,
        };
        const target = { x: fr.left - sr.left + 6, y: fr.top - sr.top + 6 };
        setPhase("lunge");
        setArc({ x1: mouth.x, y1: mouth.y, x2: target.x, y2: target.y });

        setTimeout(() => {
          /* 3 — contact: diagnosed */
          victim.caught = true;
          runEl.classList.add("run-caught");
          const seconds = (0.2 + Math.random() * 0.6).toFixed(1);
          setLog((l) =>
            [`✓ diagnosed ${victim.category} · ${victim.name} · ${seconds}s`, ...l].slice(0, 3)
          );
        }, 230);
        setTimeout(() => {
          setArc(null);
          setPhase("idle");
        }, 520);
        setTimeout(() => {
          const item = FAILED_RUNS[nextName.current % FAILED_RUNS.length];
          nextName.current += 1;
          runsRef.current[idx] = makeRun(victim.id + 100 + idx, item, idx);
          const el2 = runRefs.current[idx];
          if (el2) {
            el2.classList.remove("run-caught");
            const label = el2.querySelector(".run-label");
            if (label) label.textContent = item.name;
          }
        }, 2600);
      }, 320); // cock duration — the wind-up
    };

    const first = setTimeout(doDiagnose, 2200);
    const interval = setInterval(doDiagnose, 4800);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(first);
      clearInterval(interval);
    };
  }, [reduced]);

  const bodyClass =
    reduced ? "" : phase === "cock" ? "td-cock" : phase === "lunge" ? "td-strike" : "td-idle";

  return (
    <section
      aria-label="A new cluster quirk every semester; tardigrade diagnoses it"
      style={{ background: "var(--color-code)" }}
    >
      <div className="wrap py-20">
        <div className="eyebrow" style={{ color: "#8b8577" }}>
          why &ldquo;tardigrade&rdquo;
        </div>
        <h2
          className="font-display mt-3 text-[clamp(1.5rem,2.8vw,2.1rem)] max-w-[640px]"
          style={{ color: "#e8e2d4" }}
        >
          A new cluster quirk every semester. Your postmortem shouldn&apos;t start from zero.
        </h2>

        <div
          ref={stageRef}
          className="relative mt-10 h-[300px] sm:h-[360px] overflow-hidden rounded-xl"
          style={{ background: "linear-gradient(180deg, #14181f 0%, #171f1c 55%, #1b241d 100%)" }}
        >
          {/* water caustics shimmer */}
          <div className="shimmer" />

          {/* micro-specks suspended in the film */}
          {!reduced &&
            SPECKS.map((s, i) => (
              <span
                key={i}
                className="speck"
                style={{
                  left: `${s.left}%`,
                  top: `${s.top}%`,
                  width: s.size,
                  height: s.size,
                  animationDelay: `${s.delay}s`,
                  animationDuration: `${s.dur}s`,
                }}
              />
            ))}

          {/* drifting spores */}
          {!reduced &&
            SPORES.map((m, i) => (
              <span
                key={i}
                className="spore"
                style={{
                  left: `${m.left}%`,
                  top: `${m.top}%`,
                  animationDelay: `${m.delay}s`,
                  animationDuration: `${m.dur}s`,
                }}
              />
            ))}

          {/* failed runs, drifting and blinking distress */}
          {initialRuns.map((f, i) => (
            <div
              key={f.id}
              ref={(el) => {
                runRefs.current[i] = el;
              }}
              className="run absolute"
              style={{
                left: `${f.baseX}%`,
                top: `${f.baseY}%`,
                opacity: 0.45 + f.depth * 0.55,
                transform: `scale(${0.75 + f.depth * 0.35})`,
                filter: f.depth < 0.55 ? "blur(0.4px)" : "none",
              }}
            >
              <span
                className="run-dot"
                style={{ animationDuration: `${f.blinkDur}s`, animationDelay: `${(i * 0.9) % 3}s` }}
              />
              <span className="run-label mono">{f.name}</span>
            </div>
          ))}

          {/* the diagnostic reach */}
          {arc && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path
                className="probe-arc"
                d={`M ${arc.x1} ${arc.y1} Q ${(arc.x1 + arc.x2) / 2} ${
                  Math.min(arc.y1, arc.y2) - 46
                } ${arc.x2} ${arc.y2}`}
                fill="none"
                stroke="var(--color-moss-soft)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle className="probe-tip" cx={arc.x2} cy={arc.y2} r="4.5" fill="var(--color-moss-soft)" />
            </svg>
          )}

          {/* far moss fronds */}
          <svg
            className="absolute bottom-0 left-0 w-full pointer-events-none moss-sway-b"
            height="34"
            preserveAspectRatio="none"
            viewBox="0 0 1200 34"
            aria-hidden="true"
          >
            <g fill="none" stroke="#1c2820" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
              <path d="M20 34 C22 24 18 18 24 8" />
              <path d="M170 34 C174 24 168 16 174 8" />
              <path d="M470 34 C474 24 468 18 474 6" />
              <path d="M760 34 C764 24 758 16 764 8" />
              <path d="M1050 34 C1054 24 1048 16 1054 6" />
            </g>
          </svg>

          {/* near moss fronds */}
          <svg
            className="absolute bottom-0 left-0 w-full pointer-events-none moss-sway-a"
            height="58"
            preserveAspectRatio="none"
            viewBox="0 0 1200 58"
            aria-hidden="true"
          >
            <g fill="none" stroke="#22331f" strokeWidth="3" strokeLinecap="round" opacity="0.95">
              <path d="M120 58 C118 42 126 32 122 20" />
              <path d="M400 58 C398 44 406 34 402 26" />
              <path d="M700 58 C698 44 706 36 702 24" />
              <path d="M1000 58 C998 42 1006 32 1002 22" />
            </g>
          </svg>

          {/* the tardigrade */}
          <svg
            ref={bodyRef}
            viewBox="0 0 128 128"
            className={`td-svg absolute right-[4%] bottom-[6%] w-[200px] sm:w-[250px] select-none pointer-events-none ${bodyClass}`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="tds-body" x1="0.2" y1="0" x2="0.7" y2="1">
                <stop offset="0" stopColor="#6fb069" />
                <stop offset="0.5" stopColor="#4a8a54" />
                <stop offset="1" stopColor="#2f6139" />
              </linearGradient>
              <linearGradient id="tds-head" x1="0.2" y1="0" x2="0.8" y2="1">
                <stop offset="0" stopColor="#7cbb74" />
                <stop offset="1" stopColor="#3c7746" />
              </linearGradient>
              <linearGradient id="tds-leg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#579a5b" />
                <stop offset="1" stopColor="#2b5433" />
              </linearGradient>
              <linearGradient id="tds-sheen" x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
                <stop offset="0.6" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="tds-gshadow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#060a07" stopOpacity="0.5" />
                <stop offset="1" stopColor="#060a07" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="76" cy="120" rx="46" ry="6" fill="url(#tds-gshadow)" />

              {/* four paddling leg pairs */}
              <g fill="none" stroke="url(#tds-leg)">
                <g className="td-leg td-leg-1" strokeWidth="6.5">
                  <path d="M44 88 L38 106" />
                  <path d="M38 106 l-3 5 M38 106 l4 4" strokeWidth="2" />
                </g>
                <g className="td-leg td-leg-2" strokeWidth="7">
                  <path d="M62 94 L58 112" />
                  <path d="M58 112 l-3 5 M58 112 l4 4" strokeWidth="2" />
                </g>
                <g className="td-leg td-leg-3" strokeWidth="7">
                  <path d="M84 95 L88 113" />
                  <path d="M88 113 l-4 4 M88 113 l3 5" strokeWidth="2" />
                </g>
                <g className="td-leg td-leg-4" strokeWidth="6.5">
                  <path d="M104 89 L110 105" />
                  <path d="M110 105 l-4 4 M110 105 l3 5" strokeWidth="2" />
                </g>
              </g>

              {/* plump segmented body, breathing */}
              <g className="td-breathe">
                <path
                  fill="url(#tds-body)"
                  stroke="#244d2f"
                  strokeWidth="1"
                  d="M40 74 C40 54 56 42 78 42 C104 42 118 56 118 76 C118 96 102 108 78 108 C56 108 40 94 40 74 Z"
                />
                <g fill="none" stroke="#244d2f" strokeWidth="1.1" opacity="0.5">
                  <path d="M62 44 C58 60 58 88 65 106" />
                  <path d="M80 43 C77 60 77 90 83 107" />
                  <path d="M98 47 C96 62 96 88 100 104" />
                </g>
                <path
                  fill="url(#tds-sheen)"
                  d="M46 68 C48 54 62 46 76 46 C90 46 100 52 105 62 C94 54 80 52 67 55 C57 57.5 50 62 46 68 Z"
                />
              </g>

              {/* head + probing snout, tracks the cursor */}
              <g ref={snoutRef} className="td-snout" style={{ transformOrigin: "44px 74px" }}>
                <path
                  fill="url(#tds-head)"
                  stroke="#244d2f"
                  strokeWidth="1"
                  d="M40 74 C30 74 24 67 25 59 C26 51 34 47 42 49 C50 51.5 53 60 51 68 C50 72.5 45.5 74 40 74 Z"
                />
                <circle cx="29" cy="62" r="4.6" fill="#2b5a35" stroke="#1f4128" strokeWidth="1" />
                <circle cx="29" cy="62" r="1.7" fill="#173020" />
                <circle cx="44" cy="59" r="2.4" fill="#1f3a22" />
                <circle cx="43" cy="58" r="0.8" fill="#eaf2d0" opacity="0.9" />
              </g>

              {/* reaching claws, cock + extend toward a diagnosis */}
              <g className="td-claw">
                <path
                  fill="none"
                  stroke="#3a7047"
                  strokeWidth="4"
                  d="M46 82 L34 90 L24 86"
                />
                <path d="M24 86 l-4 -2 M24 86 l-2 4" fill="none" stroke="#234b2c" strokeWidth="2" />
              </g>
            </g>
          </svg>

          {/* the diagnosis log */}
          <div className="absolute left-4 bottom-3 space-y-1">
            {log.map((line, i) => (
              <div
                key={`${line}-${i}`}
                className="mono text-[11.5px]"
                style={{
                  color: i === 0 ? "var(--color-moss-soft)" : "#8b8577",
                  opacity: 1 - i * 0.35,
                }}
              >
                {line}
              </div>
            ))}
            {log.length === 0 && (
              <div className="mono text-[11.5px]" style={{ color: "#8b8577" }}>
                {reduced ? "✓ any scheduler, same diagnosis" : "waiting…"}
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 text-[13.5px] max-w-[560px] leading-relaxed" style={{ color: "#8b8577" }}>
          The cluster keeps changing; the diagnosis keeps landing. Same agent, same evidence
          rules, same patches — whatever your core facility migrates you to next.{" "}
          <span className="mono" style={{ color: "#e8e2d4" }}>
            pip install tardigrade-agent
          </span>
        </p>
      </div>
    </section>
  );
}
