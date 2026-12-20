from typing import List


class Solution:
    def waysToSplit(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        pre = [0] * (n + 1)
        for i, v in enumerate(nums):
            pre[i + 1] = pre[i] + v
        total = pre[n]
        ways = 0
        lo = hi = 0  # range [lo, hi) of valid cut points j for the current i
        # left = pre[i], mid = pre[j] - pre[i], right = total - pre[j], 1 <= i < j < n
        for i in range(1, n - 1):
            if 3 * pre[i] > total:
                break  # left part already exceeds a third: no later i can work
            lo = max(lo, i + 1)
            while lo < n and pre[lo] < 2 * pre[i]:  # need mid >= left
                lo += 1
            hi = max(hi, lo)
            while hi < n and 2 * pre[hi] <= total + pre[i]:  # need mid <= right
                hi += 1
            ways += hi - lo
        return ways % MOD
