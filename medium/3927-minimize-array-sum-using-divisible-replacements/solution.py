from typing import List


class Solution:
    def minArraySum(self, nums: List[int]) -> int:
        top = max(nums)
        present = [False] * (top + 1)
        for x in nums:
            present[x] = True
        best = [0] * (top + 1)  # smallest value of nums that divides m
        for d in range(1, top + 1):
            if present[d]:
                for m in range(d, top + 1, d):
                    if best[m] == 0:
                        best[m] = d
        return sum(best[x] for x in nums)
