"""Parses a Nextflow trace.txt report into per-process records."""
from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Optional

from .units import to_gb as _to_gb


@dataclass
class TraceRecord:
    process: str
    tag: str
    status: str
    exit_code: int
    duration: str
    peak_rss_gb: Optional[float]
    peak_vmem_gb: Optional[float]

    @property
    def name(self) -> str:
        return f"{self.process} ({self.tag})" if self.tag else self.process


def parse_trace(trace_text: str) -> list[TraceRecord]:
    lines = [line for line in trace_text.splitlines() if line.strip()]
    if not lines:
        return []
    header = lines[0].split("\t")
    records = []
    for line in lines[1:]:
        cells = line.split("\t")
        row = dict(zip(header, cells))
        full_name = row.get("name", "")
        if "(" in full_name and full_name.endswith(")"):
            process, tag = full_name.split("(", 1)
            process, tag = process.strip(), tag[:-1].strip()
        else:
            process, tag = full_name.strip(), ""
        exit_raw = row.get("exit", "-")
        records.append(
            TraceRecord(
                process=process,
                tag=tag,
                status=row.get("status", ""),
                exit_code=int(exit_raw) if exit_raw.lstrip("-").isdigit() and exit_raw != "-" else -1,
                duration=row.get("duration", ""),
                peak_rss_gb=_to_gb(row["peak_rss"]) if row.get("peak_rss") else None,
                peak_vmem_gb=_to_gb(row["peak_vmem"]) if row.get("peak_vmem") else None,
            )
        )
    return records


def load_trace(project_dir: Path) -> list[TraceRecord]:
    for candidate in ("trace.txt", "pipeline_trace.txt", ".nextflow/trace.txt"):
        path = project_dir / candidate
        if path.exists():
            return parse_trace(path.read_text())
    return []
