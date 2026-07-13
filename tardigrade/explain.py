"""Turns a Diagnosis into readable text — a local template by default, or any
Ollama-served model when one is reachable, so the explanation layer is model-agnostic."""
from __future__ import annotations

import json
import urllib.error
import urllib.request

from .diagnose import Diagnosis

OLLAMA_URL = "http://localhost:11434/api/generate"


def _template_explanation(diagnosis: Diagnosis) -> str:
    evidence = "\n".join(f"  - {e}" for e in diagnosis.evidence)
    text = f"{diagnosis.name} failed: {diagnosis.summary}.\n{evidence}"
    if diagnosis.patch:
        text += f"\n\nSuggested fix:\n{diagnosis.patch.diff()}"
    return text


def _ollama_explanation(diagnosis: Diagnosis, model: str) -> str | None:
    prompt = (
        "You are a bioinformatics HPC assistant. In 2-3 sentences, explain this "
        "pipeline failure to a researcher and confirm whether the suggested fix makes sense.\n\n"
        f"Process: {diagnosis.name}\n"
        f"Exit code: {diagnosis.exit_code}\n"
        f"Category: {diagnosis.category}\n"
        f"Summary: {diagnosis.summary}\n"
        f"Evidence: {'; '.join(diagnosis.evidence)}\n"
    )
    payload = json.dumps({"model": model, "prompt": prompt, "stream": False}).encode()
    request = urllib.request.Request(
        OLLAMA_URL, data=payload, headers={"Content-Type": "application/json"}
    )
    try:
        with urllib.request.urlopen(request, timeout=5) as response:
            data = json.loads(response.read())
            return data.get("response", "").strip() or None
    except (urllib.error.URLError, TimeoutError, OSError, ValueError):
        return None


def explain(diagnosis: Diagnosis, model: str = "template") -> str:
    if model != "template":
        result = _ollama_explanation(diagnosis, model)
        if result:
            return result
    return _template_explanation(diagnosis)
