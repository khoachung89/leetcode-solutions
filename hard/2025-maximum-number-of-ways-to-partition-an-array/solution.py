from collections import Counter
from typing import List


class Solution:
    def waysToPartition(self, nums: List[int], k: int) -> int:
        n = len(nums)
        total = sum(nums)
        # gap[p] = left sum - right sum for the pivot before index p (p = 1..n-1)
        gaps = []
        run = 0
        for p in range(1, n):
            run += nums[p - 1]
            gaps.append(2 * run - total)

        best = gaps.count(0)  # change nothing
        before = Counter()     # pivots p <= j: the changed index is on the right side
        after = Counter(gaps)  # pivots p > j: the changed index is on the left side
        for j in range(n):
            d = k - nums[j]
            best = max(best, before[d] + after[-d])
            if j + 1 < n:  # pivot j + 1 moves from "after" to "before"
                g = gaps[j]
                after[g] -= 1
                before[g] += 1
        return best
