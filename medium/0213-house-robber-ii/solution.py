from typing import List


class Solution:
    def rob(self, nums: List[int]) -> int:
        n = len(nums)
        if n == 1:
            return nums[0]

        def rob_line(lo: int, hi: int) -> int:
            # best loot on nums[lo..hi] laid out in a straight line
            take, skip = 0, 0  # best ending with / without robbing the previous house
            for i in range(lo, hi + 1):
                take, skip = skip + nums[i], max(take, skip)
            return max(take, skip)

        # the first and last houses are neighbours, so at most one of them is robbed
        return max(rob_line(0, n - 2), rob_line(1, n - 1))
