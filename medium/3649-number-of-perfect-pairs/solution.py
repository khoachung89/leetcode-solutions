from typing import List


class Solution:
    def perfectPairs(self, nums: List[int]) -> int:
        a = sorted(abs(x) for x in nums)
        count = 0
        left = 0
        for right, big in enumerate(a):
            # the pair (small, big) works exactly when big <= 2 * small
            while 2 * a[left] < big:
                left += 1
            count += right - left
        return count
