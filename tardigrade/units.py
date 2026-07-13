"""Shared unit parsing/formatting for memory and duration strings."""
from __future__ import annotations

import re

_MEM_UNITS = {"B": 1 / (1024 ** 3), "KB": 1 / (1024 ** 2), "MB": 1 / 1024, "GB": 1, "TB": 1024}
_MEM_PATTERN = re.compile(r"([\d.]+)\s*(B|KB|MB|GB|TB)", re.IGNORECASE)
_TIME_PART = re.compile(r"(\d+)\s*([dhms])")

MEMORY_TIERS_GB = [2, 4, 8, 16, 32, 64, 128, 256, 512]


def to_gb(value: str) -> float | None:
    match = _MEM_PATTERN.match(value.strip())
    if not match:
        return None
    amount, unit = match.groups()
    return float(amount) * _MEM_UNITS[unit.upper()]


def format_gb(value: float) -> str:
    if value == int(value):
        return f"{int(value)} GB"
    return f"{value:.1f} GB"


def next_memory_tier(current_gb: float) -> float:
    for tier in MEMORY_TIERS_GB:
        if tier > current_gb:
            return tier
    return current_gb * 2


def to_minutes(value: str) -> int | None:
    matches = _TIME_PART.findall(value.strip())
    if not matches:
        return None
    total_seconds = 0
    unit_seconds = {"d": 86400, "h": 3600, "m": 60, "s": 1}
    for amount, unit in matches:
        total_seconds += int(amount) * unit_seconds[unit]
    return total_seconds // 60


def format_minutes(minutes: int) -> str:
    if minutes % 60 == 0 and minutes >= 60:
        return f"{minutes // 60}h"
    if minutes >= 60:
        return f"{minutes // 60}h{minutes % 60}m"
    return f"{minutes}m"


def bump_time(current: str, factor: float = 1.5) -> str:
    minutes = to_minutes(current)
    if minutes is None:
        return current
    return format_minutes(int(minutes * factor))
