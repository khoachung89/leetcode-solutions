from typing import List


class Solution:
    def rotateElements(self, nums: List[int], k: int) -> List[int]:
        vals = [x for x in nums if x >= 0]
        if not vals:
            return list(nums)
        s = k % len(vals)
        vals = vals[s:] + vals[:s]
        res, j = list(nums), 0
        for i, x in enumerate(nums):
            if x >= 0:
                res[i] = vals[j]
                j += 1
        return res
