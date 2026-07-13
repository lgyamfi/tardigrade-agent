import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";
import { Shiki } from "@/components/Shiki";

export const metadata: Metadata = { title: "API reference" };

export default function ApiReference() {
  return (
    <DocArticle slug="api" label="reference" title="API reference">
      <h2 id="diagnose_run">diagnose_run</h2>
      <Shiki code={"diagnose_run(project_dir: Path) -> list[Diagnosis]"} lang="python" />
      <p>
        Reads <code>.nextflow.log</code> (required), <code>trace.txt</code> and{" "}
        <code>nextflow.config</code> (both optional, both improve confidence) from{" "}
        <code>project_dir</code>, and returns one <code>Diagnosis</code> per failed process found
        in the log.
      </p>

      <h2 id="diagnosis">Diagnosis</h2>
      <Shiki
        code={`class Diagnosis:
    process: str
    tag: str
    exit_code: int
    category: str        # oom | walltime | missing_input | container | unknown
    summary: str
    evidence: list[str]
    patch: ConfigPatch | None

    @property
    def name(self) -> str: ...  # "PROCESS (tag)"`}
        lang="python"
      />

      <h2 id="configpatch">ConfigPatch</h2>
      <Shiki
        code={`class ConfigPatch:
    process: str
    key: str              # "memory" | "time"
    old_value: str
    new_value: str

    def diff(self) -> str: ...
    def apply(self, project_dir: Path) -> bool: ...`}
        lang="python"
      />
      <p>
        <code>apply()</code> rewrites only the matching <code>withName</code> block&apos;s key in{" "}
        <code>nextflow.config</code> and returns <code>False</code> without touching the file if
        the expected pattern isn&apos;t found — it never falls back to a full-file rewrite.
      </p>

      <h2 id="explain">explain</h2>
      <Shiki code={'explain(diagnosis: Diagnosis, model: str = "template") -> str'} lang="python" />
      <p>
        See <a href="/docs/guides/models">Model backends</a> for the fallback behavior when a
        model isn&apos;t reachable.
      </p>

      <h2 id="errors">Errors</h2>
      <p>
        tardigrade doesn&apos;t raise a custom exception hierarchy for missing optional files —{" "}
        <code>trace.txt</code> and <code>nextflow.config</code> are simply absent from the
        evidence when they don&apos;t exist. A missing <code>.nextflow.log</code> is the one
        required input; the CLI reports this as a plain error message rather than a traceback.
      </p>
    </DocArticle>
  );
}
