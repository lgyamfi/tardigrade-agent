"""Cross-references failed processes with trace and config data to produce diagnoses."""
from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Optional

from .config_parser import ProcessConfig, load_config
from .log_parser import FailedProcess, parse_failures
from .patch import ConfigPatch
from .trace_parser import TraceRecord, load_trace
from .units import bump_time, format_gb, next_memory_tier, to_gb

OOM_EXIT_CODES = {137}
WALLTIME_EXIT_CODES = {143}
OOM_MEMORY_RATIO_THRESHOLD = 0.85


@dataclass
class Diagnosis:
    process: str
    tag: str
    exit_code: int
    category: str
    summary: str
    evidence: list[str]
    patch: Optional[ConfigPatch] = None

    @property
    def name(self) -> str:
        return f"{self.process} ({self.tag})" if self.tag else self.process


def _diagnose_one(
    failure: FailedProcess,
    trace: Optional[TraceRecord],
    config: Optional[ProcessConfig],
) -> Diagnosis:
    evidence = [f"exit status {failure.exit_code}", f"work dir {failure.work_dir}"]

    if failure.exit_code in OOM_EXIT_CODES:
        if trace and trace.peak_rss_gb and config and config.memory:
            requested_gb = to_gb(config.memory)
            ratio = trace.peak_rss_gb / requested_gb if requested_gb else 0
            evidence.append(f"peak_rss {format_gb(trace.peak_rss_gb)} vs requested {config.memory}")
            if ratio >= OOM_MEMORY_RATIO_THRESHOLD:
                new_mem = next_memory_tier(requested_gb)
                patch = ConfigPatch(
                    process=failure.process,
                    key="memory",
                    old_value=config.memory,
                    new_value=format_gb(new_mem),
                )
                return Diagnosis(
                    process=failure.process,
                    tag=failure.tag,
                    exit_code=failure.exit_code,
                    category="oom",
                    summary=(
                        f"killed by the scheduler's OOM handler — used "
                        f"{format_gb(trace.peak_rss_gb)} against a {config.memory} request "
                        f"({ratio:.0%} of the ceiling)"
                    ),
                    evidence=evidence,
                    patch=patch,
                )
        return Diagnosis(
            process=failure.process,
            tag=failure.tag,
            exit_code=failure.exit_code,
            category="oom",
            summary="exit 137 (SIGKILL) — consistent with an OOM kill, but no trace.txt memory data to confirm",
            evidence=evidence,
        )

    if failure.exit_code in WALLTIME_EXIT_CODES:
        if trace and config and config.time:
            evidence.append(f"ran {trace.duration} against a {config.time} limit")
        summary = "exit 143 (SIGTERM) — consistent with the scheduler killing the job for exceeding its time limit"
        patch = None
        if config and config.time:
            patch = ConfigPatch(
                process=failure.process,
                key="time",
                old_value=config.time,
                new_value=bump_time(config.time),
            )
        return Diagnosis(
            process=failure.process,
            tag=failure.tag,
            exit_code=failure.exit_code,
            category="walltime",
            summary=summary,
            evidence=evidence,
            patch=patch,
        )

    lowered = failure.command_error.lower()
    if "no such file or directory" in lowered:
        evidence.append(failure.command_error.strip().splitlines()[0])
        return Diagnosis(
            process=failure.process,
            tag=failure.tag,
            exit_code=failure.exit_code,
            category="missing_input",
            summary="a referenced input path doesn't exist on the worker node — check reference/index paths and staging",
            evidence=evidence,
        )

    if "manifest unknown" in lowered or "unable to pull" in lowered or "no such image" in lowered:
        evidence.append(failure.command_error.strip().splitlines()[0])
        return Diagnosis(
            process=failure.process,
            tag=failure.tag,
            exit_code=failure.exit_code,
            category="container",
            summary="the container image couldn't be pulled on the worker node — check the image tag and registry access",
            evidence=evidence,
        )

    evidence.append(failure.command_error.strip().splitlines()[0] if failure.command_error else "no command error captured")
    return Diagnosis(
        process=failure.process,
        tag=failure.tag,
        exit_code=failure.exit_code,
        category="unknown",
        summary="exit code doesn't match a known pattern — inspect the command error below",
        evidence=evidence,
    )


def diagnose_run(project_dir: Path) -> list[Diagnosis]:
    log_path = project_dir / ".nextflow.log"
    failures = parse_failures(log_path.read_text()) if log_path.exists() else []
    trace_records = {t.name: t for t in load_trace(project_dir)}
    configs = load_config(project_dir)

    diagnoses = []
    for failure in failures:
        trace = trace_records.get(failure.name)
        config = configs.get(failure.process)
        diagnoses.append(_diagnose_one(failure, trace, config))
    return diagnoses
