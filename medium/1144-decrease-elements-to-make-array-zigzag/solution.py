from typing import List


class Solution:
    def movesToMakeZigzag(self, nums: List[int]) -> int:
        n = len(nums)
        cost = [0, 0]  # cost[p]: lower every index with parity p below its neighbours
        for i in range(n):
            left = nums[i - 1] if i > 0 else float("inf")
            right = nums[i + 1] if i + 1 < n else float("inf")
            need = nums[i] - min(left, right) + 1
            if need > 0:
                cost[i % 2] += need
        return min(cost)
