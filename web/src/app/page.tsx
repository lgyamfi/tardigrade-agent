import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { DiffHero } from "@/components/landing/DiffHero";
import { SchedulerPills } from "@/components/landing/SchedulerPills";
import { CrawlScene } from "@/components/landing/CrawlScene";
import { Terminal } from "@/components/landing/Terminal";
import { Shiki } from "@/components/Shiki";
import { CopyLine } from "@/components/CopyLine";

const QUICKSTART = `from pathlib import Path
from tardigrade import diagnose_run

run_dir = Path("runs/2026-07-11")
failures = diagnose_run(run_dir)

for d in failures:
    print(d.name, d.category, d.summary)
    if d.patch:
        d.patch.apply(run_dir)

if failures:
    raise SystemExit(f"{len(failures)} process(es) failed")`;

const EXPLAINERS = `# same diagnosis, three explainers — change one argument
explain(diagnosis)                                   # deterministic template, zero config
explain(diagnosis, model="qwen2.5:7b")                # local Ollama
explain(diagnosis, model="llama-3.3-70b-versatile")   # any Ollama-served model`;

const PATCH_CODE = `from tardigrade import diagnose_run

for d in diagnose_run(run_dir):
    if not d.patch:
        continue
    print(d.patch.diff())        # preview before touching anything
    d.patch.apply(run_dir)       # writes only this process's block

# nextflow.config keeps every untouched process byte-for-byte,
# so Nextflow's own -resume still finds every completed task`;

const FEATURES = [
  {
    k: "any scheduler",
    t: "Point it at any run",
    d: "Slurm, AWS Batch, Kubernetes, SGE, LSF — tardigrade reads whichever log and trace format your scheduler actually produced. Nothing to configure per-cluster.",
  },
  {
    k: "root causes",
    t: "Not just an exit code",
    d: "Exit 137 means something different depending on cgroup vs scheduler. tardigrade cross-references trace.txt memory usage against your config to confirm it, not guess.",
  },
  {
    k: "patches",
    t: "A diff, not a lecture",
    d: "Every diagnosis with a clear fix comes with the exact nextflow.config change, ready to review or apply — never a paragraph telling you to “add more memory.”",
  },
  {
    k: "resume-aware",
    t: "Doesn't waste your -resume cache",
    d: "Patches touch only the process block that failed, so Nextflow's own resume can still pick up every already-completed task untouched.",
  },
  {
    k: "ci-ready",
    t: "Fails builds with a reason",
    d: "Import it as a library and gate your pipeline CI on diagnose_run() output instead of a raw non-zero exit code nobody wants to read at 8am.",
  },
  {
    k: "any model",
    t: "Bring your own explainer",
    d: "The deterministic diagnosis works with zero config. Point --model at a local Ollama model for a plain-English writeup of the same evidence.",
  },
];

const TIERS = [
  {
    n: "A",
    t: "Structured",
    d: "trace.txt is present. peak_rss and duration are measured against the process's actual configured request — a confirmed diagnosis, not a heuristic.",
  },
  {
    n: "B",
    t: "Log-only",
    d: "No trace.txt. Exit-code heuristics from .nextflow.log alone (137 → OOM, 143 → walltime) — a strong hint, clearly flagged as unconfirmed.",
  },
  {
    n: "C",
    t: "Unrecognized",
    d: "Doesn't match a known pattern. tardigrade surfaces the raw command error so you can triage by hand instead of getting a wrong guess.",
  },
];

const SCHEDULERS = [
  ["Slurm", "HPC", ".nextflow.log + trace.txt", "most common academic HPC scheduler"],
  ["AWS Batch", "cloud", "CloudWatch + trace.txt", "nf-core's default cloud target"],
  ["Kubernetes", "cloud / on-prem", "pod logs + trace.txt", "portable, works anywhere a cluster does"],
  ["Google Life Sciences", "cloud", "operation logs", "used by Terra and some nf-core profiles"],
  ["LSF", "HPC", ".nextflow.log + trace.txt", "common in pharma/genomics compute"],
  ["SGE", "HPC", ".nextflow.log + trace.txt", "legacy academic clusters"],
  ["Local", "laptop", ".nextflow.log only", "zero setup, single-machine debugging"],
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow mb-4">{children}</div>;
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* ============ HERO ============ */}
        <section className="wrap pt-16 sm:pt-24 pb-20">
          <div className="max-w-[760px]">
            <h1
              className="rise font-display text-[clamp(1.7rem,3.6vw,2.8rem)]"
              style={{ animationDelay: "0.05s" }}
            >
              Your run failed at 3am.
              <br />
              Tardigrade already knows why.
            </h1>
            <p
              className="rise mt-6 text-[17px] sm:text-[18px] text-ink-2 leading-relaxed max-w-[620px]"
              style={{ animationDelay: "0.1s" }}
            >
              An agent that reads your Nextflow run&apos;s{" "}
              <span className="mono text-ink">.nextflow.log</span> and{" "}
              <span className="mono text-ink">trace.txt</span>, tells you exactly which process
              died and why, and patches <span className="mono text-ink">nextflow.config</span> for
              you. Any scheduler. Any model for the writeup.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-8 items-start">
            <DiffHero />
            <div className="rise flex flex-col gap-3" style={{ animationDelay: "0.25s" }}>
              <CopyLine text="pip install tardigrade-agent" />
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/docs/getting-started/quickstart"
                  className="mono text-[13px] px-4 py-2.5 rounded-lg bg-ink text-paper hover:bg-rust transition-colors"
                >
                  Quickstart →
                </Link>
                <Link
                  href="/docs"
                  className="mono text-[13px] px-4 py-2.5 rounded-lg bg-paper-2 hover:bg-paper-3 text-ink transition-colors"
                >
                  Read the docs
                </Link>
              </div>
              <p className="mt-1 text-[13px] text-ink-3 leading-relaxed">
                The <span className="mono text-ink-2">tardigrade</span> CLI ships in the same
                install — point it at any run directory, no cluster credentials required.
              </p>
            </div>
          </div>
        </section>

        {/* ============ SCHEDULERS ============ */}
        <section className="band py-10">
          <div className="wrap">
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <p className="mono text-[12px] text-ink-3 shrink-0 md:w-[160px] uppercase tracking-wider">
                One flag between
              </p>
              <SchedulerPills />
            </div>
          </div>
        </section>

        {/* ============ TWO WAYS IN ============ */}
        <section className="wrap py-24">
          <SectionLabel>two ways in · one pip install</SectionLabel>
          <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] max-w-[720px]">
            A CLI to triage in, and a library to gate CI with.
          </h2>
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="min-w-0">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="mono text-[13px] text-rust">01</span>
                <h3 className="text-[18px] font-medium">The tardigrade CLI</h3>
              </div>
              <p className="text-[14.5px] text-ink-2 leading-relaxed mb-6">
                Point it at any run directory. It parses whichever log and trace format your
                scheduler produced, cross-references the process&apos;s resource request in{" "}
                <span className="mono text-ink">nextflow.config</span>, and tells you the
                confirmed root cause — not a guess from the exit code alone.
              </p>
              <Terminal />
              <div className="mt-4">
                <CopyLine text="tardigrade diagnose runs/2026-07-11" />
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="mono text-[13px] text-moss">02</span>
                <h3 className="text-[18px] font-medium">The Python library</h3>
              </div>
              <p className="text-[14.5px] text-ink-2 leading-relaxed mb-6">
                The same engine, importable. Call <span className="mono text-ink">diagnose_run()</span> in
                a CI step and gate the build on a human-readable reason instead of a bare
                non-zero exit code.
              </p>
              <Shiki code={QUICKSTART} lang="python" title="ci_gate.py" />
              <div className="mt-4">
                <Shiki code={EXPLAINERS} lang="python" />
              </div>
            </div>
          </div>
        </section>

        {/* ============ FEATURES ============ */}
        <section className="band">
          <div className="wrap py-24">
            <SectionLabel>the whole surface</SectionLabel>
            <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] max-w-[760px]">
              Everything a core facility postmortem needs — read automatically.
            </h2>
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {FEATURES.map((f) => (
                <div key={f.k} className="group">
                  <div className="eyebrow text-rust mb-2.5">{f.k}</div>
                  <h3 className="text-[17px] font-medium mb-2 leading-snug">{f.t}</h3>
                  <p className="text-[13.5px] text-ink-2 leading-relaxed">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ EVIDENCE TIERS ============ */}
        <section className="wrap py-24">
          <SectionLabel>evidence quality</SectionLabel>
          <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] max-w-[680px]">
            Every failure gets read with the strongest signal available.
          </h2>
          <p className="mt-5 text-[15px] text-ink-2 max-w-[560px] leading-relaxed">
            tardigrade never invents a root cause. It reports how confident it is, based on what
            your run actually left behind — you write the tool once, and it reads whatever
            evidence is in front of it.
          </p>
          <div
            className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-px"
            style={{ background: "var(--color-hair)" }}
          >
            {TIERS.map((p) => (
              <div key={p.n} className="bg-paper p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="mono text-[13px] w-8 h-8 grid place-items-center rounded-full text-paper"
                    style={{ background: "var(--color-ink)" }}
                  >
                    {p.n}
                  </span>
                  <span className="text-[17px] font-medium">{p.t}</span>
                </div>
                <p className="text-[13.5px] text-ink-2 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ SCHEDULERS TABLE ============ */}
        <section className="band">
          <div className="wrap py-24">
            <SectionLabel>ranked · by where your run actually lives</SectionLabel>
            <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] max-w-[640px]">
              Every scheduler your core facility has ever migrated you to.
            </h2>
            <div className="mt-12 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="eyebrow">
                    <th className="pb-3 pr-4 font-normal">Scheduler</th>
                    <th className="pb-3 pr-4 font-normal">Runs</th>
                    <th className="pb-3 pr-4 font-normal">Log format</th>
                    <th className="pb-3 font-normal">Notable</th>
                  </tr>
                </thead>
                <tbody className="mono text-[13px]">
                  {SCHEDULERS.map((m, i) => (
                    <tr
                      key={m[0]}
                      className="transition-colors hover:bg-paper-3/60"
                      style={{ background: i % 2 ? "transparent" : "rgba(0,0,0,0.012)" }}
                    >
                      <td className="py-2.5 pr-4 text-ink font-medium whitespace-nowrap">{m[0]}</td>
                      <td className="py-2.5 pr-4 text-ink-3 whitespace-nowrap">{m[1]}</td>
                      <td className="py-2.5 pr-4 text-moss whitespace-nowrap">{m[2]}</td>
                      <td className="py-2.5 text-ink-2" style={{ fontFamily: "var(--font-sans)" }}>
                        {m[3]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-[13px] text-ink-3">
              All seven schedulers funnel through Nextflow&apos;s own log format — full detail in{" "}
              <Link href="/docs/guides/schedulers" className="ul text-rust">
                Schedulers &amp; log formats
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ============ PATCH SAFETY ============ */}
        <section className="wrap py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-12 items-center">
            <div>
              <SectionLabel>patches, shipped</SectionLabel>
              <h2 className="font-display text-[clamp(1.45rem,2.6vw,2rem)] leading-[1.05]">
                A diff you can read before it touches anything.
              </h2>
              <p className="mt-5 text-[14.5px] text-ink-2 leading-relaxed max-w-[460px]">
                Every <span className="mono text-ink">ConfigPatch</span> knows exactly one process
                and one key — call <span className="mono text-ink">.diff()</span> to preview it in
                plain text, or <span className="mono text-ink">.apply()</span> to write it. Nothing
                else in <span className="mono text-ink">nextflow.config</span> moves, so a run
                resumed with <span className="mono text-ink">-resume</span> still finds every task
                it already finished.
              </p>
            </div>
            <Shiki code={PATCH_CODE} lang="python" title="apply_fix.py" />
          </div>
        </section>

        {/* ============ PROOF / CTA ============ */}
        <section className="band-3">
          <div className="wrap py-24 text-center">
            <SectionLabel>does it actually work?</SectionLabel>
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.3rem)] max-w-[720px] mx-auto">
              No cluster, no credentials. Just the files Nextflow already wrote.
            </h2>
            <div className="mt-10 max-w-[560px] mx-auto text-left">
              <Shiki
                code={`pip install tardigrade-agent
tardigrade diagnose runs/2026-07-11    # reads .nextflow.log + trace.txt
tardigrade fix runs/2026-07-11 --apply  # writes the patch, prints the resume command`}
                lang="bash"
              />
            </div>
            <p className="mt-8 text-[15px] text-ink-2 max-w-[540px] mx-auto leading-relaxed">
              Every diagnosis is built from files your scheduler already produced — no agent
              installed on the cluster, no credentials, nothing running while your job runs.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 justify-center">
              <Link
                href="/docs/getting-started/quickstart"
                className="mono text-[13.5px] px-5 py-3 rounded-lg bg-ink text-paper hover:bg-rust transition-colors"
              >
                Get started →
              </Link>
              <Link
                href="https://github.com/tardigrade-agent/tardigrade"
                target="_blank"
                className="mono text-[13.5px] px-5 py-3 rounded-lg bg-paper hover:bg-paper-2 text-ink transition-colors"
              >
                Star on GitHub
              </Link>
            </div>
          </div>
        </section>

        {/* ============ THE CRAWL ============ */}
        <CrawlScene />
      </main>
      <Footer />
    </>
  );
}
