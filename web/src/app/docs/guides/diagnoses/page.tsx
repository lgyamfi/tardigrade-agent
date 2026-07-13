import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";

export const metadata: Metadata = { title: "Diagnoses" };

export default function Diagnoses() {
  return (
    <DocArticle slug="guides/diagnoses" label="guides" title="Diagnoses">
      <p>
        Every failed process becomes a <code>Diagnosis</code> with a <code>category</code>, a
        plain-language <code>summary</code>, and the <code>evidence</code> list it was built
        from. tardigrade never invents a root cause — it reports how confident it is, based on
        what your run actually left behind.
      </p>
      <h2>Categories</h2>
      <ul>
        <li>
          <code>oom</code> — exit 137 (SIGKILL). Confirmed when <code>trace.txt</code> shows{" "}
          <code>peak_rss</code> at or above 85% of the process&apos;s configured memory request.
        </li>
        <li>
          <code>walltime</code> — exit 143 (SIGTERM), consistent with the scheduler cancelling the
          job for exceeding its time limit.
        </li>
        <li>
          <code>missing_input</code> — the command error contains &quot;No such file or
          directory&quot;: a referenced path doesn&apos;t exist on the worker node.
        </li>
        <li>
          <code>container</code> — the command error mentions a failed image pull or unknown
          manifest.
        </li>
        <li>
          <code>unknown</code> — the exit code doesn&apos;t match a known pattern. tardigrade
          surfaces the raw command error instead of guessing.
        </li>
      </ul>
      <h2>Evidence tiers</h2>
      <p>
        <strong>Structured</strong> — <code>trace.txt</code> is present, so <code>peak_rss</code>{" "}
        and duration are measured against the process&apos;s actual configured request. A
        confirmed diagnosis, not a heuristic.
      </p>
      <p>
        <strong>Log-only</strong> — no <code>trace.txt</code>. Exit-code heuristics from{" "}
        <code>.nextflow.log</code> alone — a strong hint, clearly flagged as unconfirmed in the
        summary text.
      </p>
      <p>
        <strong>Unrecognized</strong> — doesn&apos;t match a known pattern. You get the raw
        command error to triage by hand.
      </p>
    </DocArticle>
  );
}
