from collections import defaultdict
from typing import List


class Solution:
    def pyramidTransition(self, bottom: str, allowed: List[str]) -> bool:
        tops = defaultdict(list)  # "AB" -> blocks that may sit on A and B
        for pattern in allowed:
            tops[pattern[:2]].append(pattern[2])
        failed = set()  # rows already known to be dead ends

        def solve(row: str) -> bool:
            if len(row) == 1:
                return True
            if row in failed:
                return False

            # Build every possible next row, one block at a time.
            def build(i: int, nxt: list) -> bool:
                if i == len(row) - 1:
                    return solve("".join(nxt))
                for c in tops.get(row[i:i + 2], ()):
                    nxt.append(c)
                    if build(i + 1, nxt):
                        return True
                    nxt.pop()
                return False

            if build(0, []):
                return True
            failed.add(row)
            return False

        return solve(bottom)
