import Link from "next/link";
import { TardigradeMark } from "./Logo";

const COLS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Start",
    links: [
      { label: "Installation", href: "/docs/getting-started/installation" },
      { label: "Quickstart", href: "/docs/getting-started/quickstart" },
      { label: "Local setup", href: "/docs/getting-started/local-setup" },
      { label: "CI integration", href: "/docs/getting-started/ci" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Schedulers & logs", href: "/docs/guides/schedulers" },
      { label: "Diagnoses", href: "/docs/guides/diagnoses" },
      { label: "Patches", href: "/docs/guides/patches" },
      { label: "Model backends", href: "/docs/guides/models" },
    ],
  },
  {
    title: "Reference",
    links: [
      { label: "diagnose_run", href: "/docs/api#diagnose_run" },
      { label: "Diagnosis", href: "/docs/api#diagnosis" },
      { label: "ConfigPatch", href: "/docs/api#configpatch" },
      { label: "Errors", href: "/docs/api#errors" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: "https://github.com/tardigrade-agent/tardigrade", external: true },
      { label: "PyPI", href: "https://pypi.org/project/tardigrade-agent/", external: true },
      { label: "Changelog", href: "https://github.com/tardigrade-agent/tardigrade/blob/main/CHANGELOG.md", external: true },
      { label: "License — Apache 2.0", href: "https://github.com/tardigrade-agent/tardigrade/blob/main/LICENSE", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="band mt-24">
      <div className="wrap py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-x-6 gap-y-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <TardigradeMark size={20} />
              <span className="mono text-[14px]">tardigrade-agent</span>
            </div>
            <p className="mt-3 text-[13px] text-ink-3 leading-relaxed max-w-[220px]">
              Reads your pipeline&apos;s crash logs so you don&apos;t have to. Any scheduler, any model.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 mono text-[11.5px] text-moss">
                <span className="w-1.5 h-1.5 rounded-full bg-moss" /> Apache-2.0
              </span>
            </div>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <div className="eyebrow mb-3">{col.title}</div>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      target={l.external ? "_blank" : undefined}
                      className="text-[13px] text-ink-2 hover:text-rust transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="mono text-[11.5px] text-ink-3">
            © 2026 tardigrade-agent · not affiliated with Seqera Labs or Snakemake
          </p>
          <p className="mono text-[11.5px] text-ink-3">
            built for the <span className="text-ink-2">Nextflow</span> ecosystem
          </p>
        </div>
      </div>
    </footer>
  );
}
