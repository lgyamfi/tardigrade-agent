"use client";

import { useEffect, useState } from "react";

/* The signature object: the whole product in one diff. tardigrade
   found the OOM, and the corrected memory value types itself in over
   the old ceiling — the fix, written for you, in one gesture. */

const TARGET = "'32 GB'";

export function DiffHero() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(TARGET);
      setDone(true);
      return;
    }
    let i = 0;
    const start = setTimeout(function tick() {
      i += 1;
      setTyped(TARGET.slice(0, i));
      if (i < TARGET.length) {
        setTimeout(tick, 70);
      } else {
        setDone(true);
      }
    }, 900);
    return () => clearTimeout(start);
  }, []);

  return (
    <div className="rise min-w-0" style={{ animationDelay: "0.15s" }}>
      <div
        className="mono text-[13px] sm:text-[14px] leading-[1.9] rounded-xl overflow-hidden"
        style={{ background: "var(--color-code)" }}
      >
        <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "var(--color-code-2)" }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#3a352b" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#3a352b" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#3a352b" }} />
          <span className="ml-2 text-[11.5px]" style={{ color: "#8b8577" }}>
            nextflow.config
          </span>
        </div>
        <div className="px-4 sm:px-5 py-4">
          <div className="flex items-start gap-3" style={{ color: "#b8ac97" }}>
            <span className="opacity-40 select-none w-4 text-right">28</span>
            <span>
              withName: <span style={{ color: "#c8895f" }}>&apos;ALIGN_STAR&apos;</span> {"{"}
            </span>
          </div>
          {/* removed line */}
          <div
            className="flex items-start gap-3 transition-opacity duration-700"
            style={{ opacity: done ? 0.42 : 0.7 }}
          >
            <span style={{ color: "#c86a4a" }} className="w-4 text-right select-none">
              -
            </span>
            <span style={{ color: "#b8ac97" }}>
              {"  "}memory ={" "}
              <span style={{ color: "#c86a4a" }}>&apos;16 GB&apos;</span>
            </span>
          </div>
          {/* added line */}
          <div className="flex items-start gap-3">
            <span style={{ color: "var(--color-moss-soft)" }} className="w-4 text-right select-none">
              +
            </span>
            <span style={{ color: "#e8e2d4" }}>
              {"  "}memory ={" "}
              <span
                style={{
                  color: "var(--color-moss-soft)",
                  background: done ? "transparent" : "rgba(103,165,107,0.16)",
                  transition: "background 0.5s",
                  borderRadius: 3,
                  padding: "0 1px",
                }}
              >
                {typed}
              </span>
              {!done && <span className="caret" style={{ marginLeft: 1 }} />}
            </span>
          </div>
          <div className="flex items-start gap-3" style={{ color: "#b8ac97" }}>
            <span className="opacity-40 select-none w-4 text-right">31</span>
            <span>{"}"}</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[13px] text-ink-3">
        <span className="mono text-moss">↑</span> peak_rss hit 15.8 GB against a 16 GB ceiling —
        tardigrade read the trace, found the OOM, and wrote the next tier in. Review it, or{" "}
        <span className="mono text-ink-2">--apply</span> it.
      </p>
    </div>
  );
}
