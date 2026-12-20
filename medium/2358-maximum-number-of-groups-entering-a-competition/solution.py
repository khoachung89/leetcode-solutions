from typing import List


class Solution:
    def maximumGroups(self, grades: List[int]) -> int:
        # Sorted groups of sizes 1, 2, ..., k always work; the values never matter.
        n = len(grades)
        k = 0
        while (k + 1) * (k + 2) // 2 <= n:
            k += 1
        return k
