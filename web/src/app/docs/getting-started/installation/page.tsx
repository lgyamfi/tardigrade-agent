import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";
import { CopyLine } from "@/components/CopyLine";

export const metadata: Metadata = { title: "Installation" };

export default function Installation() {
  return (
    <DocArticle slug="getting-started/installation" label="start" title="Installation">
      <p>
        tardigrade is a pure-Python package with no dependency on a scheduler client, a running
        cluster, or any credentials. It only reads files your Nextflow run already wrote.
      </p>
      <CopyLine text="pip install tardigrade-agent" />
      <p>
        This installs the <code>tardigrade</code> library and the <code>tardigrade</code> CLI
        command. Python 3.10 or later is required.
      </p>
      <h2>Optional: a local model for the plain-English explainer</h2>
      <p>
        The diagnosis itself never needs a model — it&apos;s deterministic, built from your run&apos;s
        log and trace files. If you want the same evidence rewritten as a natural-language
        explanation, install{" "}
        <a href="https://ollama.com" target="_blank" rel="noreferrer">
          Ollama
        </a>{" "}
        and pull any tool-capable model:
      </p>
      <CopyLine text="ollama pull qwen2.5:7b" />
      <p>
        Nothing else changes. tardigrade checks for a reachable Ollama server at{" "}
        <code>localhost:11434</code> and falls back to the built-in template if one isn&apos;t
        running.
      </p>
    </DocArticle>
  );
}
