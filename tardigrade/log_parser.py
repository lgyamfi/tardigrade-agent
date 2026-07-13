"""Parses .nextflow.log for failed-process entries."""
from __future__ import annotations

import re
from dataclasses import dataclass

_ENTRY_START = re.compile(r"^\w+-\d+ \d+:\d+:\d+\.\d+ \[.*?\] \w+\s")
_PROCESS_NAME = re.compile(r"Error executing process > '([^']+)'")
_EXIT_STATUS = re.compile(r"error exit status \((\d+)\)")
_WORK_DIR = re.compile(r"Work dir:\s*\n\s*(\S+)")
_COMMAND_ERROR = re.compile(r"Command error:\s*\n((?:.+\n?)+?)\n\s*(?:Work dir:|Tip:|$)")


@dataclass
class FailedProcess:
    process: str
    tag: str
    exit_code: int
    work_dir: str
    command_error: str

    @property
    def name(self) -> str:
        return f"{self.process} ({self.tag})" if self.tag else self.process


def _split_entries(log_text: str) -> list[str]:
    lines = log_text.splitlines()
    entries: list[str] = []
    current: list[str] = []
    for line in lines:
        if _ENTRY_START.match(line) and current:
            entries.append("\n".join(current))
            current = [line]
        else:
            current.append(line)
    if current:
        entries.append("\n".join(current))
    return entries


def parse_failures(log_text: str) -> list[FailedProcess]:
    failures = []
    for entry in _split_entries(log_text):
        if "ERROR" not in entry.splitlines()[0]:
            continue
        name_match = _PROCESS_NAME.search(entry)
        if not name_match:
            continue
        full_name = name_match.group(1)
        if "(" in full_name and full_name.endswith(")"):
            process, tag = full_name.split("(", 1)
            process = process.strip()
            tag = tag[:-1].strip()
        else:
            process, tag = full_name.strip(), ""

        exit_match = _EXIT_STATUS.search(entry)
        exit_code = int(exit_match.group(1)) if exit_match else -1

        work_dir_match = _WORK_DIR.search(entry)
        work_dir = work_dir_match.group(1) if work_dir_match else ""

        error_match = _COMMAND_ERROR.search(entry)
        command_error = error_match.group(1).strip() if error_match else ""

        failures.append(
            FailedProcess(
                process=process,
                tag=tag,
                exit_code=exit_code,
                work_dir=work_dir,
                command_error=command_error,
            )
        )
    return failures
