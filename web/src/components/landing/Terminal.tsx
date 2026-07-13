const TARDIGRADE_ART = `   ___
 <(o o)>
  (   )~
 ~~( )~~`;

export function Terminal() {
  return (
    <div
      className="mono text-[12.5px] sm:text-[13px] leading-[1.7] rounded-xl overflow-hidden shadow-[0_24px_60px_-30px_rgba(27,24,19,0.5)]"
      style={{ background: "var(--color-code)" }}
    >
      {/* titlebar */}
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ background: "var(--color-code-2)" }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#3a352b" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#3a352b" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#3a352b" }} />
        <span className="ml-2 text-[11.5px]" style={{ color: "#8b8577" }}>
          tardigrade — runs/2026-07-11
        </span>
      </div>

      <div className="px-4 sm:px-5 py-4 overflow-x-auto code-scroll">
        {/* banner */}
        <div className="flex gap-5">
          <pre className="whitespace-pre" style={{ color: "var(--color-moss-soft)" }}>
            {TARDIGRADE_ART}
          </pre>
          <div className="hidden sm:block pt-1 space-y-0.5" style={{ color: "#8b8577" }}>
            <div style={{ color: "#e8e2d4" }}>tardigrade v0.4.0</div>
            <div>
              backend: <span style={{ color: "var(--color-moss-soft)" }}>slurm (partition=compute)</span>
            </div>
            <div>runs/2026-07-11</div>
          </div>
        </div>

        {/* prompt */}
        <div className="mt-4 flex gap-2">
          <span style={{ color: "var(--color-moss-soft)" }}>$</span>
          <span style={{ color: "#e8e2d4" }}>tardigrade diagnose runs/2026-07-11</span>
        </div>

        {/* diagnosis */}
        <div className="mt-3" style={{ color: "#c86a4a" }}>
          ✗ ALIGN_STAR (sample_07){"  "}
          <span style={{ color: "#e8e2d4" }}>[exit 137]</span>{" "}
          <span style={{ color: "#c8895f" }}>OUT OF MEMORY</span>
        </div>
        <div className="mt-1" style={{ color: "#8b8577" }}>
          used 15.8 GB against a 16 GB request (99% of the ceiling)
        </div>

        <div className="mt-3 pl-3" style={{ color: "#8b8577" }}>
          <div>withName: &apos;ALIGN_STAR&apos; {"{"}</div>
          <div style={{ color: "#c86a4a" }}>-{"  "}memory = &apos;16 GB&apos;</div>
          <div style={{ color: "var(--color-moss-soft)" }}>+{"  "}memory = &apos;32 GB&apos;</div>
          <div>{"}"}</div>
        </div>

        {/* live spinner line */}
        <div className="mt-4 flex items-center gap-2" style={{ color: "#8b8577" }}>
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "var(--color-moss-soft)" }}
          />
          <span>run with --apply to write this to nextflow.config</span>
          <span className="caret" />
        </div>
      </div>
    </div>
  );
}
