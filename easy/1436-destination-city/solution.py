from typing import List


class Solution:
    def destCity(self, paths: List[List[str]]) -> str:
        # The destination is the only city that never appears as a starting point.
        starts = {a for a, _ in paths}
        for _, b in paths:
            if b not in starts:
                return b
        return ""
