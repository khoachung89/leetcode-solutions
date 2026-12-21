from typing import List


class Solution:
    def minimumOperations(self, nums: List[int]) -> int:
        # f[v]: fewest removals so the kept prefix is non-decreasing and ends
        # in group v (or keeps nothing above v), for v = 1, 2, 3.
        f1 = f2 = f3 = 0
        for x in nums:
            n1 = f1 + (x != 1)
            n2 = min(f1, f2) + (x != 2)
            n3 = min(f1, f2, f3) + (x != 3)
            f1, f2, f3 = n1, n2, n3
        return min(f1, f2, f3)
