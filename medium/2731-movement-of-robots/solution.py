from typing import List


class Solution:
    def sumDistance(self, nums: List[int], s: str, d: int) -> int:
        MOD = 10**9 + 7
        # Collisions only swap labels, so each robot can be treated as passing through the others.
        pos = sorted(x + d if c == "R" else x - d for x, c in zip(nums, s))
        total = 0
        prefix = 0
        for i, p in enumerate(pos):
            total = (total + i * p - prefix) % MOD
            prefix += p
        return total
