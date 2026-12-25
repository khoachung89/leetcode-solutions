#!/usr/bin/env python3
"""Regenerate README.md and the per-difficulty indexes from each problem's meta.json.

Run from anywhere:  python3 tools/gen_readme.py
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIFFS = ("Easy", "Medium", "Hard")


def load_solved():
    solved = []
    for diff in DIFFS:
        base = os.path.join(ROOT, diff.lower())
        if not os.path.isdir(base):
            continue
        for d in sorted(os.listdir(base)):
            meta = os.path.join(base, d, "meta.json")
            if re.match(r"^\d{4}-", d) and os.path.isfile(meta):
                m = json.load(open(meta, encoding="utf-8"))
                m["path"] = f"{diff.lower()}/{d}"
                m["animated"] = os.path.isfile(os.path.join(base, d, "animation.html"))
                solved.append(m)
    return sorted(solved, key=lambda m: m["id"])


def load_catalog():
    path = os.path.join(ROOT, "data", "problems.json")
    if not os.path.isfile(path):
        return []
    return json.load(open(path, encoding="utf-8"))["problems"]


def esc(text):
    return str(text).replace("|", "\\|")


def table(rows, link_prefix=""):
    out = ["| # | Title | Difficulty | Tags | Technique |", "|---:|---|---|---|---|"]
    for m in rows:
        title = f"[{esc(m['title'])}]({link_prefix}{m['path']}/solution.md)"
        if m["animated"]:
            title += f" · [▶ animation]({link_prefix}{m['path']}/animation.html)"
        out.append(f"| {m['id']} | {title} | {m['difficulty']} | {esc(', '.join(m['tags']))} | {esc(m['technique'])} |")
    return "\n".join(out)


def skip_reason(p):
    """Why a catalog problem is not solved here, or None if it should be."""
    if p.get("paidOnly"):
        return "Premium only"
    if p.get("only") == "pandas":
        return "pandas only (DataFrame exercise, no JS/TS/C# version)"
    if p.get("only") == "JavaScript":
        return "JavaScript only (JS language exercise, no Python/C# version)"
    if p.get("only") == "SQL":
        return "SQL only (no Python/JS/TS/C# version)"
    tags = set(p.get("tags", []))
    if tags and tags <= {"Database"}:
        return "SQL only (no Python/JS/TS/C# version)"
    if tags and tags <= {"Shell"}:
        return "Shell only (no Python/JS/TS/C# version)"
    if tags and tags <= {"Concurrency"}:
        return "Concurrency only (thread puzzle, no JS/TS version)"
    return None


def main():
    solved = load_solved()
    catalog = load_catalog()
    solved_ids = {m["id"] for m in solved}
    max_done = max(solved_ids, default=0)
    skipped = [dict(p, reason=skip_reason(p)) for p in catalog
               if skip_reason(p) and p["id"] <= max_done and p["id"] not in solved_ids]
    counts = {d: sum(1 for m in solved if m["difficulty"] == d) for d in DIFFS}
    totals = {d: sum(1 for p in catalog if p["difficulty"] == d and not skip_reason(p)) for d in DIFFS}

    lines = [
        "# LeetCode Solutions",
        "",
        "Solutions to LeetCode problems in **Python, JavaScript, TypeScript and C#**, each with a write-up of the approach.",
        "Problems are grouped by difficulty: [easy/](easy/README.md), [medium/](medium/README.md), [hard/](hard/README.md).",
        "",
        "Each problem folder holds:",
        "",
        "- `solution.py`, `solution.js`, `solution.ts`, `Solution.cs`: the same approach in four languages",
        "- `solution.md`: the idea, the steps and the time and space complexity",
        "- `tests.json`: sample and edge cases that every language is run against",
        "- `animation.html` (problems marked ▶): the problem and its solution step by step, in Vietnamese and English (VI/EN switch); download it and open it in a browser, because GitHub only shows its source",
        "- `meta.json`: number, title, difficulty, tags and technique (used to build this index)",
        "",
        "Problem statements belong to LeetCode, so each write-up links to the problem instead of copying it. This project is not affiliated with or endorsed by LeetCode.",
        "",
        "License: the code is under the [MIT License](LICENSE). The book and the animations (`book/`, `tools/anim/`, every `animation.html`) are © 2026 Chung Nguyen, all rights reserved.",
        "",
        "## Progress",
        "",
        "| Difficulty | Solved |",
        "|---|---:|",
    ]
    for d in DIFFS:
        lines.append(f"| {d} | {counts[d]} |")
    lines += [f"| **Total** | **{len(solved)}** |", ""]
    lines.append(f"Covered so far: problems 1 to {max_done}. Premium-only problems, and SQL or shell problems that have no Python/JS/TS/C# version, are skipped and listed at the end.")
    lines += [
        "",
        "## Running the tests",
        "",
        "Needs Python 3.10+, Node 18+, TypeScript (`npm i -g typescript`) and the .NET 8 SDK.",
        "",
        "```bash",
        "python3 tools/run_tests.py                       # everything",
        "python3 tools/run_tests.py easy/0001-two-sum     # one problem",
        "python3 tools/run_tests.py medium --lang py,ts   # one difficulty, some languages",
        "python3 tools/gen_readme.py                      # rebuild this index",
        "```",
        "",
        "See [CONTRIBUTING.md](CONTRIBUTING.md) for the folder conventions and the `tests.json` format.",
        "",
        "## All problems",
        "",
        table(solved),
        "",
    ]
    if skipped:
        lines += ["## Skipped", "", "| # | Title | Difficulty | Reason |", "|---:|---|---|---|"]
        for p in skipped:
            lines.append(f"| {p['id']} | [{esc(p['title'])}](https://leetcode.com/problems/{p['slug']}/) | {p['difficulty']} | {p['reason']} |")
        lines.append("")
    open(os.path.join(ROOT, "README.md"), "w", encoding="utf-8").write("\n".join(lines))

    for d in DIFFS:
        rows = [m for m in solved if m["difficulty"] == d]
        sub = [f"# {d} problems", "", f"{len(rows)} solved. Back to the [main index](../README.md).", ""]
        sub.append(table([dict(m, path=m["path"].split("/", 1)[1]) for m in rows]))
        sub.append("")
        os.makedirs(os.path.join(ROOT, d.lower()), exist_ok=True)
        open(os.path.join(ROOT, d.lower(), "README.md"), "w", encoding="utf-8").write("\n".join(sub))
    print(f"README.md: {len(solved)} solved, {len(skipped)} skipped")


if __name__ == "__main__":
    main()
