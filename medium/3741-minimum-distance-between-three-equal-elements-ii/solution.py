from typing import List


class Solution:
    def minimumDistance(self, nums: List[int]) -> int:
        # distance of sorted indices i < j < k is 2 * (k - i);
        # keep only the last two indices of each value
        last = {}
        best = -1
        for i, x in enumerate(nums):
            prev = last.get(x)
            if prev is None:
                last[x] = (-1, i)
                continue
            older, newer = prev
            if older >= 0:
                d = 2 * (i - older)
                if best < 0 or d < best:
                    best = d
            last[x] = (newer, i)
        return best
