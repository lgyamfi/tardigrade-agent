import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";
import { Shiki } from "@/components/Shiki";

export const metadata: Metadata = { title: "Local setup" };

export default function LocalSetup() {
  return (
    <DocArticle slug="getting-started/local-setup" label="start" title="Local setup">
      <p>
        There&apos;s nothing to provision. tardigrade reads three files that Nextflow already
        writes into your run directory — it never talks to a scheduler, a cloud API, or a
        cluster:
      </p>
      <ul>
        <li>
          <code>.nextflow.log</code> — the execution log, including the full error block for any
          failed process.
        </li>
        <li>
          <code>trace.txt</code> — optional, but this is what turns a heuristic into a confirmed
          diagnosis (peak memory, real duration, per-task resource usage).
        </li>
        <li>
          <code>nextflow.config</code> — optional, needed only if you want a patch generated
          against the process&apos;s current <code>memory</code>/<code>time</code> settings.
        </li>
      </ul>
      <p>
        If you don&apos;t have <code>trace.txt</code>, add this to your <code>nextflow.config</code>{" "}
        so your next run produces one:
      </p>
      <Shiki
        code={"trace {\n  enabled = true\n  file = 'trace.txt'\n}"}
        lang="groovy"
        title="nextflow.config"
      />
      <p>
        That&apos;s the entire setup. Try it against a run directory you already have —
        credentials, cluster access, and scheduler CLIs are never required.
      </p>
    </DocArticle>
  );
}
