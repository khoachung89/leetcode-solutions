from typing import List


class Solution:
    def maxSumTrionic(self, nums: List[int]) -> int:
        NEG = float("-inf")
        # inc1: best sum of a subarray ending here that is a rising run of >= 2 elements
        # dec: ... rising run then a falling run (each >= 1 step)
        # inc2: ... rising, falling, rising again: a full trionic subarray
        inc1 = dec = inc2 = NEG
        best = NEG
        for i in range(1, len(nums)):
            prev, x = nums[i - 1], nums[i]
            if prev < x:
                inc2 = max(inc2, dec) + x
                inc1 = max(inc1, prev) + x
                dec = NEG
            elif prev > x:
                dec = max(dec, inc1) + x
                inc1 = inc2 = NEG
            else:
                inc1 = dec = inc2 = NEG
            best = max(best, inc2)
        return best
