from bisect import bisect_left
from typing import List


class Solution:
    def minimumDifference(self, nums: List[int]) -> int:
        n = len(nums) // 2
        total = sum(nums)

        def subset_sums(half: List[int]) -> List[List[int]]:
            # by_count[k] = sums of all subsets of `half` with exactly k elements
            by_count = [[] for _ in range(n + 1)]
            for mask in range(1 << n):
                s = 0
                for i in range(n):
                    if mask >> i & 1:
                        s += half[i]
                by_count[bin(mask).count("1")].append(s)
            return by_count

        left = subset_sums(nums[:n])
        right = subset_sums(nums[n:])
        for lst in right:
            lst.sort()

        best = float("inf")
        for k in range(n + 1):
            candidates = right[n - k]  # the first array takes k from the left, n - k from the right
            for a in left[k]:
                # We want a + b as close as possible to total / 2, i.e. 2(a + b) close to total.
                target = (total - 2 * a) // 2
                j = bisect_left(candidates, target)
                for idx in (j - 1, j):
                    if 0 <= idx < len(candidates):
                        part = a + candidates[idx]
                        best = min(best, abs(total - 2 * part))
                if best == 0:
                    return 0
        return best
