"""Parses process resource blocks out of a nextflow.config file."""
from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path
from typing import Optional

_WITH_NAME_BLOCK = re.compile(r"withName:\s*['\"]?([\w]+)['\"]?\s*\{([^}]*)\}", re.DOTALL)
_KEY_VALUE = re.compile(r"(\w+)\s*=\s*(?:'([^']*)'|\"([^\"]*)\"|(\S+))")


def _first_non_none(*values: Optional[str]) -> Optional[str]:
    return next((v for v in values if v is not None), None)


@dataclass
class ProcessConfig:
    process: str
    cpus: Optional[int]
    memory: Optional[str]
    time: Optional[str]
    executor: Optional[str]
    queue: Optional[str]
    line_start: int
    line_end: int


def parse_config(config_text: str) -> dict[str, ProcessConfig]:
    configs: dict[str, ProcessConfig] = {}
    for match in _WITH_NAME_BLOCK.finditer(config_text):
        process = match.group(1)
        body = match.group(2)
        fields = {
            kv.group(1): _first_non_none(kv.group(2), kv.group(3), kv.group(4))
            for kv in _KEY_VALUE.finditer(body)
        }
        line_start = config_text.count("\n", 0, match.start())
        line_end = config_text.count("\n", 0, match.end())
        configs[process] = ProcessConfig(
            process=process,
            cpus=int(fields["cpus"]) if "cpus" in fields else None,
            memory=fields.get("memory"),
            time=fields.get("time"),
            executor=fields.get("executor"),
            queue=fields.get("queue"),
            line_start=line_start,
            line_end=line_end,
        )
    return configs


def load_config(project_dir: Path) -> dict[str, ProcessConfig]:
    path = project_dir / "nextflow.config"
    if not path.exists():
        return {}
    return parse_config(path.read_text())
