from typing import List


class Solution:
    def minMirrorPairDistance(self, nums: List[int]) -> int:
        last = {}  # reverse(nums[i]) -> latest index i
        best = -1
        for j, x in enumerate(nums):
            if x in last:
                d = j - last[x]
                if best == -1 or d < best:
                    best = d
            last[int(str(x)[::-1])] = j
        return best
