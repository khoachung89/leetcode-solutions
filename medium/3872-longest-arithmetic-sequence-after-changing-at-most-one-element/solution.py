from typing import List


class Solution:
    def longestArithmetic(self, nums: List[int]) -> int:
        n = len(nums)
        # left[i]: longest arithmetic run ending at i; right[i]: starting at i
        left = [1] * n
        right = [1] * n
        for i in range(1, n):
            if i >= 2 and nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                left[i] = left[i - 1] + 1
            else:
                left[i] = 2
        for i in range(n - 2, -1, -1):
            if i + 2 < n and nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1]:
                right[i] = right[i + 1] + 1
            else:
                right[i] = 2

        best = 0
        for i in range(n):
            # change the neighbour just after (or before) a run to extend it by one
            best = max(best, left[i] + (1 if i + 1 < n else 0), right[i] + (1 if i > 0 else 0))
        for i in range(1, n - 1):
            # change nums[i] itself so that it bridges the runs on both sides
            gap = nums[i + 1] - nums[i - 1]
            if gap % 2 != 0:
                continue
            d = gap // 2
            l = left[i - 1] if i >= 2 and nums[i - 1] - nums[i - 2] == d else 1
            r = right[i + 1] if i + 2 < n and nums[i + 2] - nums[i + 1] == d else 1
            best = max(best, l + 1 + r)
        return min(best, n)
