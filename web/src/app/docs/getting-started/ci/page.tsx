import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";
import { Shiki } from "@/components/Shiki";

export const metadata: Metadata = { title: "CI integration" };

const CODE = `from pathlib import Path
from tardigrade import diagnose_run

run_dir = Path("runs/2026-07-11")
failures = diagnose_run(run_dir)

for d in failures:
    print(d.name, d.category, d.summary)

if failures:
    raise SystemExit(f"{len(failures)} process(es) failed")`;

export default function CI() {
  return (
    <DocArticle slug="getting-started/ci" label="start" title="CI integration">
      <p>
        Import <code>diagnose_run()</code> directly in a post-run CI step to turn a bare non-zero
        exit code into a readable failure reason:
      </p>
      <Shiki code={CODE} lang="python" title="ci_gate.py" />
      <p>
        This runs entirely from files already on disk after the Nextflow run exits — no cluster
        access needed inside the CI job. Combine it with <code>ConfigPatch.apply()</code> to
        auto-patch before a retry; see{" "}
        <a href="/docs/guides/patches">Patches</a> for the safety guarantees around that.
      </p>
    </DocArticle>
  );
}
