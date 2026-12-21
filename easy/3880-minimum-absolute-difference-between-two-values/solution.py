from typing import List


class Solution:
    def minAbsoluteDifference(self, nums: List[int]) -> int:
        last1 = last2 = -1  # latest index of a 1 and of a 2 seen so far
        best = -1
        for i, v in enumerate(nums):
            if v == 1:
                last1 = i
                other = last2
            elif v == 2:
                last2 = i
                other = last1
            else:
                continue
            # the closest partner to the left is the latest one; partners to the
            # right are handled when we reach them
            if other >= 0 and (best < 0 or i - other < best):
                best = i - other
        return best
