from __future__ import annotations

import argparse
import sys
from pathlib import Path

from .diagnose import diagnose_run
from .explain import explain

CATEGORY_LABEL = {
    "oom": "OUT OF MEMORY",
    "walltime": "WALLTIME EXCEEDED",
    "missing_input": "MISSING INPUT",
    "container": "CONTAINER PULL FAILURE",
    "unknown": "UNRECOGNIZED FAILURE",
}


def _print_diagnosis(diagnosis, model: str) -> None:
    label = CATEGORY_LABEL.get(diagnosis.category, diagnosis.category.upper())
    print(f"✗ {diagnosis.name}  [exit {diagnosis.exit_code}]  {label}")
    print(explain(diagnosis, model=model))
    print()


def cmd_diagnose(args: argparse.Namespace) -> int:
    project_dir = Path(args.project_dir).resolve()
    log_path = project_dir / ".nextflow.log"
    if not log_path.exists():
        print(f"error: no .nextflow.log found in {project_dir}", file=sys.stderr)
        return 1

    diagnoses = diagnose_run(project_dir)
    if not diagnoses:
        print("no failed processes found — the run looks clean.")
        return 0

    print(f"tardigrade found {len(diagnoses)} failed process(es) in {project_dir.name}\n")
    for diagnosis in diagnoses:
        _print_diagnosis(diagnosis, model=args.model)
    return 0


def cmd_fix(args: argparse.Namespace) -> int:
    project_dir = Path(args.project_dir).resolve()
    diagnoses = [d for d in diagnose_run(project_dir) if d.patch]
    if not diagnoses:
        print("no diagnoses with an automatic fix available.")
        return 0

    for diagnosis in diagnoses:
        print(f"{diagnosis.name}:")
        print(diagnosis.patch.diff())
        if args.apply:
            applied = diagnosis.patch.apply(project_dir)
            status = "applied" if applied else "could not apply (pattern not found)"
            print(f"  -> {status}")
        print()

    if args.apply:
        print(f"resume with: nextflow run . -resume")
    else:
        print("run with --apply to write these changes to nextflow.config")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="tardigrade")
    sub = parser.add_subparsers(dest="command", required=True)

    diagnose_parser = sub.add_parser("diagnose", help="Diagnose failed processes in a Nextflow run")
    diagnose_parser.add_argument("project_dir", nargs="?", default=".")
    diagnose_parser.add_argument(
        "--model", default="template", help="template (default) or an Ollama model name, e.g. qwen2.5:7b"
    )
    diagnose_parser.set_defaults(func=cmd_diagnose)

    fix_parser = sub.add_parser("fix", help="Show or apply suggested nextflow.config patches")
    fix_parser.add_argument("project_dir", nargs="?", default=".")
    fix_parser.add_argument("--apply", action="store_true", help="Write the patch to nextflow.config")
    fix_parser.set_defaults(func=cmd_fix)

    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
