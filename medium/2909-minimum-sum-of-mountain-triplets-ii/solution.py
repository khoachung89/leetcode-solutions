from typing import List


class Solution:
    def minimumSum(self, nums: List[int]) -> int:
        n = len(nums)
        INF = float("inf")
        suffix_min = [INF] * (n + 1)  # suffix_min[i] = min(nums[i:])
        for i in range(n - 1, -1, -1):
            suffix_min[i] = min(nums[i], suffix_min[i + 1])
        best = INF
        prefix_min = nums[0]  # min(nums[:j])
        for j in range(1, n - 1):
            right = suffix_min[j + 1]
            if prefix_min < nums[j] and right < nums[j]:
                best = min(best, prefix_min + nums[j] + right)
            prefix_min = min(prefix_min, nums[j])
        return -1 if best == INF else best
