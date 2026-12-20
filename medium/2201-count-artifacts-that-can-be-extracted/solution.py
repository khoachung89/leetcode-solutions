from typing import List


class Solution:
    def digArtifacts(self, n: int, artifacts: List[List[int]], dig: List[List[int]]) -> int:
        dug = {r * n + c for r, c in dig}
        count = 0
        for r1, c1, r2, c2 in artifacts:
            if all(r * n + c in dug for r in range(r1, r2 + 1) for c in range(c1, c2 + 1)):
                count += 1
        return count
