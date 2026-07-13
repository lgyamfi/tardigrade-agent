from pathlib import Path

from tardigrade.diagnose import diagnose_run

FIXTURE = Path(__file__).resolve().parents[2] / "examples" / "rnaseq-failed-run"


def test_diagnose_finds_both_failures():
    diagnoses = {d.process: d for d in diagnose_run(FIXTURE)}
    assert set(diagnoses) == {"ALIGN_STAR", "CALL_VARIANTS"}


def test_oom_diagnosis_suggests_next_memory_tier():
    diagnosis = next(d for d in diagnose_run(FIXTURE) if d.process == "ALIGN_STAR")
    assert diagnosis.category == "oom"
    assert diagnosis.patch is not None
    assert diagnosis.patch.old_value == "16 GB"
    assert diagnosis.patch.new_value == "32 GB"


def test_walltime_diagnosis_bumps_time_limit():
    diagnosis = next(d for d in diagnose_run(FIXTURE) if d.process == "CALL_VARIANTS")
    assert diagnosis.category == "walltime"
    assert diagnosis.patch is not None
    assert diagnosis.patch.old_value == "4h"
    assert diagnosis.patch.new_value == "6h"
