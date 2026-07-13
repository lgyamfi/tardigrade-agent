import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";
import { Shiki } from "@/components/Shiki";

export const metadata: Metadata = { title: "Model backends" };

const CODE = `from tardigrade import explain

explain(diagnosis)                     # deterministic template, zero config
explain(diagnosis, model="qwen2.5:7b")  # any model your local Ollama is serving`;

export default function Models() {
  return (
    <DocArticle slug="guides/models" label="guides" title="Model backends">
      <p>
        The diagnosis itself is deterministic and never needs a model — it&apos;s built from your
        run&apos;s log and trace files. <code>explain()</code> is a separate, optional layer that
        turns that same evidence into a plain-English writeup.
      </p>
      <Shiki code={CODE} lang="python" title="explain.py" />
      <p>
        By default (<code>model=&quot;template&quot;</code>), you get a deterministic sentence
        built from the diagnosis&apos;s <code>summary</code> and <code>evidence</code> — no
        network call, no dependency. Pass any other model name and tardigrade sends the same
        evidence to a local Ollama server at <code>localhost:11434</code>.
      </p>
      <p>
        If Ollama isn&apos;t reachable, or the model name isn&apos;t being served, tardigrade falls
        back to the template automatically — the CLI never hangs waiting on a model that
        isn&apos;t there.
      </p>
    </DocArticle>
  );
}
