from typing import List


class Solution:
    def maxSubarraySum(self, nums: List[int], k: int) -> int:
        INF = float("inf")
        min_pre = [INF] * k  # smallest prefix sum seen at each index mod k
        min_pre[0] = 0  # empty prefix at index 0
        pre = 0
        best = -INF
        for i, x in enumerate(nums, 1):
            pre += x
            r = i % k
            if min_pre[r] != INF:
                best = max(best, pre - min_pre[r])
            min_pre[r] = min(min_pre[r], pre)
        return best
