"""Merge per-slice agent results into one CSV and run QA checks.

Usage: python3 -I cold-call-scripts/merge.py
Writes cold-call-scripts/call-scripts.csv and cold-call-scripts/qa-report.md.
"""

import csv
import glob
import json
import os
import re
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
BATCH_DIR = os.path.join(HERE, "batches")
CSV_PATH = os.path.join(HERE, "call-scripts.csv")
QA_PATH = os.path.join(HERE, "qa-report.md")

REQUIRED = ["CALL SCRIPT", "OPENER:", "HOOK:", "ASK:", "NOTES:"]
RANK = {"written": 3, "error": 2, "skipped_test": 1, "skipped_existing": 0}


def load_rows():
    rows, bad_files = {}, []
    for path in sorted(glob.glob(os.path.join(BATCH_DIR, "*.json"))):
        try:
            with open(path, encoding="utf-8") as fh:
                data = json.load(fh)
        except Exception as exc:  # noqa: BLE001
            bad_files.append(f"{os.path.basename(path)}: {exc}")
            continue
        if isinstance(data, dict):
            data = [data]
        for row in data:
            lid = row.get("lead_id")
            if not lid:
                continue
            row["_file"] = os.path.basename(path)
            prev = rows.get(lid)
            if prev is None or RANK.get(row.get("result"), -1) > RANK.get(prev.get("result"), -1):
                rows[lid] = row
    return rows, bad_files


def qa(rows):
    issues = []
    hooks = Counter()
    for lid, row in rows.items():
        if row.get("result") != "written":
            continue
        s = row.get("script") or ""
        if "—" in s or "–" in s:
            issues.append((lid, row.get("lead_name"), "contains em/en dash"))
        missing = [label for label in REQUIRED if label not in s]
        if not ("IF NOT" in s or "IF GATEKEEPER" in s):
            missing.append("IF NOT/IF GATEKEEPER")
        if missing:
            issues.append((lid, row.get("lead_name"), "missing " + ", ".join(missing)))
        if len(s) > 1100:
            issues.append((lid, row.get("lead_name"), f"long ({len(s)} chars)"))
        m = re.search(r"HOOK:(.*)", s)
        if m:
            hooks[m.group(1).strip()] += 1
    dup_hooks = {h: n for h, n in hooks.items() if n > 1}
    return issues, dup_hooks


def main():
    rows, bad_files = load_rows()
    fields = ["lead_id", "close_url", "lead_name", "city", "region", "niche",
              "owner_or_contact_name", "name_basis", "website", "status",
              "result", "error", "script"]
    ordered = sorted(rows.values(), key=lambda r: (r.get("region") or "", r.get("lead_name") or ""))
    with open(CSV_PATH, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        for r in ordered:
            r = dict(r)
            r["close_url"] = f"https://app.close.com/lead/{r['lead_id']}/"
            w.writerow(r)

    results = Counter(r.get("result") for r in rows.values())
    bases = Counter((r.get("name_basis") or "none") for r in rows.values() if r.get("result") == "written")
    issues, dup_hooks = qa(rows)
    slices = sorted({r["_file"].split("-part")[0] for r in rows.values()})

    lines = ["# Cold-call scripts: merge and QA report", ""]
    lines.append(f"- Unique leads recorded: {len(rows)}")
    for k, v in sorted(results.items(), key=lambda kv: -kv[1]):
        lines.append(f"- {k}: {v}")
    lines.append(f"- Slice files seen: {len(slices)}")
    lines.append("")
    lines.append("## Name used in the script (written scripts)")
    for k, v in bases.most_common():
        lines.append(f"- {k}: {v}")
    lines.append("")
    lines.append(f"## QA issues ({len(issues)})")
    for lid, name, msg in issues[:300]:
        lines.append(f"- {name} ({lid}): {msg}")
    lines.append("")
    lines.append(f"## Repeated HOOK lines ({len(dup_hooks)})")
    for h, n in sorted(dup_hooks.items(), key=lambda kv: -kv[1])[:50]:
        lines.append(f"- x{n}: {h[:160]}")
    errors = [(lid, r.get("lead_name"), r.get("error")) for lid, r in rows.items() if r.get("result") == "error"]
    lines.append("")
    lines.append(f"## Errors ({len(errors)})")
    for lid, name, err in errors:
        lines.append(f"- {name} ({lid}): {err}")
    if bad_files:
        lines.append("")
        lines.append("## Unreadable batch files")
        lines.extend(f"- {b}" for b in bad_files)
    with open(QA_PATH, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    print("\n".join(lines[:20]))


if __name__ == "__main__":
    main()
