from typing import List


class Solution:
    def largestPerimeter(self, nums: List[int]) -> int:
        a = sorted(nums, reverse=True)
        # For the largest side a[i], the best partners are the next two largest.
        for i in range(len(a) - 2):
            if a[i + 1] + a[i + 2] > a[i]:
                return a[i] + a[i + 1] + a[i + 2]
        return 0
