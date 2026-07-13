import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";

export const metadata: Metadata = { title: "Schedulers & log formats" };

const ROWS: [string, string, string][] = [
  ["Slurm", ".nextflow.log + trace.txt", "most common academic HPC scheduler"],
  ["AWS Batch", "CloudWatch + trace.txt", "nf-core's default cloud target"],
  ["Kubernetes", "pod logs + trace.txt", "portable, works anywhere a cluster does"],
  ["Google Life Sciences", "operation logs", "used by Terra and some nf-core profiles"],
  ["LSF", ".nextflow.log + trace.txt", "common in pharma/genomics compute"],
  ["SGE", ".nextflow.log + trace.txt", "legacy academic clusters"],
  ["Local", ".nextflow.log only", "zero setup, single-machine debugging"],
];

export default function Schedulers() {
  return (
    <DocArticle slug="guides/schedulers" label="guides" title="Schedulers & log formats">
      <p>
        tardigrade reads whatever <code>.nextflow.log</code> and <code>trace.txt</code> your
        executor produced. Slurm, AWS Batch, Kubernetes, LSF, and SGE all funnel through
        Nextflow&apos;s own log format, so there&apos;s nothing scheduler-specific to configure —
        the same parser handles every one of them.
      </p>
      <table>
        <thead>
          <tr>
            <th>Scheduler</th>
            <th>Log format</th>
            <th>Notable</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r[0]}>
              <td>{r[0]}</td>
              <td>
                <code>{r[1]}</code>
              </td>
              <td>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Exit-code semantics are shared across these schedulers too: <code>137</code> (SIGKILL) is
        consistently used for OOM kills, and <code>143</code> (SIGTERM) for walltime cancellation
        — see <a href="/docs/guides/diagnoses">Diagnoses</a> for how tardigrade turns that into a
        confirmed root cause.
      </p>
    </DocArticle>
  );
}
