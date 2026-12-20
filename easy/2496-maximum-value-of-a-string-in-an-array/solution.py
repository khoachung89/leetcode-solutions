from typing import List


class Solution:
    def maximumValue(self, strs: List[str]) -> int:
        best = 0
        for s in strs:
            value = int(s) if s.isdigit() else len(s)
            best = max(best, value)
        return best
