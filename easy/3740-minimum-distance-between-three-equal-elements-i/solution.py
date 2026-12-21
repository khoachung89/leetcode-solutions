from typing import List


class Solution:
    def minimumDistance(self, nums: List[int]) -> int:
        # for sorted indices i < j < k the distance is 2 * (k - i),
        # so only three consecutive occurrences of a value matter
        positions = {}
        for i, x in enumerate(nums):
            positions.setdefault(x, []).append(i)
        best = -1
        for idx in positions.values():
            for t in range(2, len(idx)):
                d = 2 * (idx[t] - idx[t - 2])
                if best < 0 or d < best:
                    best = d
        return best
