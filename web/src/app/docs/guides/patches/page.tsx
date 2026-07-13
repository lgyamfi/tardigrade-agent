import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";
import { Shiki } from "@/components/Shiki";

export const metadata: Metadata = { title: "Patches" };

const CODE = `from tardigrade import diagnose_run

for d in diagnose_run(run_dir):
    if not d.patch:
        continue
    print(d.patch.diff())   # preview before touching anything
    d.patch.apply(run_dir)  # writes only this process's block`;

export default function Patches() {
  return (
    <DocArticle slug="guides/patches" label="guides" title="Patches">
      <p>
        When a diagnosis has a clear, mechanical fix, it comes with a <code>ConfigPatch</code> —
        one process, one key, an old value and a new one. Memory patches move to the next common
        tier (2, 4, 8, 16, 32, 64, 128, 256, 512 GB); walltime patches multiply the current limit
        by 1.5.
      </p>
      <Shiki code={CODE} lang="python" title="apply_fix.py" />
      <h2>Why resume still works</h2>
      <p>
        <code>ConfigPatch.apply()</code> uses a targeted regex replacement scoped to the specific{" "}
        <code>withName</code> block and key — it doesn&apos;t rewrite the file. Every other
        process&apos;s configuration is untouched, byte-for-byte, so Nextflow&apos;s own{" "}
        <code>-resume</code> still finds every task that already completed successfully.
      </p>
      <p>
        From the CLI, the same flow is <code>tardigrade fix &lt;run_dir&gt; --apply</code>, which
        prints each diff, applies it, and prints the resume command to run next.
      </p>
    </DocArticle>
  );
}
