import Link from "next/link";
import type { Metadata } from "next";
import { Shiki } from "@/components/Shiki";
import { CopyLine } from "@/components/CopyLine";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Diagnose a failed Nextflow run before you re-read the whole log. Install, quickstart, guides, and full API reference for tardigrade-agent.",
};

const HELLO = `from pathlib import Path
from tardigrade import diagnose_run

run_dir = Path("runs/2026-07-11")

for d in diagnose_run(run_dir):
    print(d.name, d.category, d.summary)
    if d.patch:
        print(d.patch.diff())`;

const SECTIONS: {
  label: string;
  title: string;
  blurb: string;
  links: { title: string; href: string; desc: string }[];
}[] = [
  {
    label: "start",
    title: "Getting started",
    blurb: "Install, point it at a run directory, and read your first diagnosis.",
    links: [
      { title: "Installation", href: "/docs/getting-started/installation", desc: "pip install, requirements" },
      { title: "Quickstart", href: "/docs/getting-started/quickstart", desc: "Up and running in under a minute" },
      { title: "Local setup", href: "/docs/getting-started/local-setup", desc: "No cluster or credentials needed" },
      { title: "CI integration", href: "/docs/getting-started/ci", desc: "Gate builds on diagnose_run() output" },
    ],
  },
  {
    label: "guides",
    title: "Guides",
    blurb: "How each part of the surface works, with runnable examples.",
    links: [
      { title: "Schedulers & log formats", href: "/docs/guides/schedulers", desc: "Slurm, AWS Batch, Kubernetes, LSF, SGE" },
      { title: "Diagnoses", href: "/docs/guides/diagnoses", desc: "Categories, evidence, confidence tiers" },
      { title: "Patches", href: "/docs/guides/patches", desc: "Preview, apply, and resume safely" },
      { title: "Model backends", href: "/docs/guides/models", desc: "The template explainer vs any Ollama model" },
    ],
  },
  {
    label: "reference",
    title: "API reference",
    blurb: "Every exported symbol, its signature, and what it returns.",
    links: [
      { title: "diagnose_run, Diagnosis, ConfigPatch", href: "/docs/api", desc: "The whole public surface, one page" },
    ],
  },
];

export default function DocsHome() {
  return (
    <div className="max-w-[820px] pb-8">
      <div className="eyebrow mb-3">documentation</div>
      <h1 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.0]">
        Diagnose a failed Nextflow run before you re-read the whole log.
      </h1>
      <p className="mt-6 text-[16px] text-ink-2 leading-relaxed max-w-[620px]">
        If you have a run directory with a <span className="mono text-ink">.nextflow.log</span>,
        tardigrade almost always finds the failed process on the first try. Add a{" "}
        <span className="mono text-ink">trace.txt</span> and the diagnosis goes from &quot;likely
        OOM&quot; to a confirmed number.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-4 items-start">
        <div className="min-w-0">
          <Shiki code={HELLO} lang="python" title="hello.py" />
        </div>
        <div className="flex flex-col gap-3 sm:w-[240px]">
          <CopyLine text="pip install tardigrade-agent" />
          <CopyLine text="tardigrade diagnose ." />
          <p className="text-[12.5px] text-ink-3 leading-relaxed">
            <span className="mono text-moss">tardigrade diagnose</span> defaults to the current
            directory and looks for <span className="mono text-ink-2">.nextflow.log</span> there.
          </p>
        </div>
      </div>

      <div className="mt-16 space-y-14">
        {SECTIONS.map((sec) => (
          <section key={sec.title}>
            <div className="flex items-baseline gap-3 mb-1">
              <div className="eyebrow">{sec.label}</div>
            </div>
            <h2 className="font-display text-[1.7rem] leading-tight">{sec.title}</h2>
            <p className="text-[14px] text-ink-3 mt-1 mb-5">{sec.blurb}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-px">
              {sec.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group flex items-baseline justify-between gap-4 py-3 rule-t hover:pl-2 transition-all"
                >
                  <span>
                    <span className="text-[14.5px] font-medium text-ink group-hover:text-rust transition-colors">
                      {l.title}
                    </span>
                    <span className="block text-[12.5px] text-ink-3">{l.desc}</span>
                  </span>
                  <span className="mono text-ink-3 group-hover:text-rust transition-colors">→</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
