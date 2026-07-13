"""Generates and applies nextflow.config resource patches."""
from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path


@dataclass
class ConfigPatch:
    process: str
    key: str
    old_value: str
    new_value: str

    def diff(self) -> str:
        return (
            f"  withName: '{self.process}' {{\n"
            f"-   {self.key} = '{self.old_value}'\n"
            f"+   {self.key} = '{self.new_value}'\n"
            f"  }}"
        )

    def apply(self, project_dir: Path) -> bool:
        config_path = project_dir / "nextflow.config"
        if not config_path.exists():
            return False
        text = config_path.read_text()
        pattern = re.compile(
            r"(withName:\s*['\"]?" + re.escape(self.process) + r"['\"]?\s*\{[^}]*?"
            + re.escape(self.key) + r"\s*=\s*['\"]?)"
            + re.escape(self.old_value)
            + r"(['\"]?)",
            re.DOTALL,
        )
        new_text, count = pattern.subn(rf"\g<1>{self.new_value}\g<2>", text, count=1)
        if count == 0:
            return False
        config_path.write_text(new_text)
        return True
