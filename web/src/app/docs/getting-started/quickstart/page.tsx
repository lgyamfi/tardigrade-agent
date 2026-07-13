import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";
import { Shiki } from "@/components/Shiki";

export const metadata: Metadata = { title: "Quickstart" };

const DIAGNOSE_OUT = `tardigrade found 2 failed process(es) in 2026-07-11

✗ ALIGN_STAR (sample_07)  [exit 137]  OUT OF MEMORY
ALIGN_STAR (sample_07) failed: killed by the scheduler's OOM handler —
used 15.8 GB against a 16 GB request (99% of the ceiling).
  - peak_rss 15.8 GB vs requested 16 GB

Suggested fix:
  withName: 'ALIGN_STAR' {
-   memory = '16 GB'
+   memory = '32 GB'
  }

✗ CALL_VARIANTS (sample_12)  [exit 143]  WALLTIME EXCEEDED
CALL_VARIANTS (sample_12) failed: exit 143 (SIGTERM) — consistent with
the scheduler killing the job for exceeding its time limit.
  - ran 4h 0m 3s against a 4h limit

Suggested fix:
  withName: 'CALL_VARIANTS' {
-   time = '4h'
+   time = '6h'
  }`;

export default function Quickstart() {
  return (
    <DocArticle slug="getting-started/quickstart" label="start" title="Quickstart">
      <p>
        Point <code>tardigrade diagnose</code> at any directory that has a Nextflow run&apos;s{" "}
        <code>.nextflow.log</code> in it:
      </p>
      <Shiki
        code={"pip install tardigrade-agent\ntardigrade diagnose runs/2026-07-11"}
        lang="bash"
      />
      <p>That&apos;s a real diagnosis of a real failed run — output looks like this:</p>
      <Shiki code={DIAGNOSE_OUT} lang="text" />
      <h2>Apply the fix</h2>
      <p>
        Once you&apos;re happy with a suggested patch, write it straight into{" "}
        <code>nextflow.config</code>:
      </p>
      <Shiki code={"tardigrade fix runs/2026-07-11 --apply"} lang="bash" />
      <p>
        This edits only the process block that failed. Resume the run the normal way —{" "}
        <code>nextflow run . -resume</code> — and every already-completed task is untouched.
      </p>
    </DocArticle>
  );
}
