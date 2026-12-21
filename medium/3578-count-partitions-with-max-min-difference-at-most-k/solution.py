from collections import deque
from typing import List


class Solution:
    def countPartitions(self, nums: List[int], k: int) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        # dp[i] = ways to split nums[0..i-1]; pre[i] = dp[0] + ... + dp[i-1]
        dp = [0] * (n + 1)
        pre = [0] * (n + 2)
        dp[0] = 1
        pre[1] = 1
        maxq, minq = deque(), deque()  # indexes, values decreasing / increasing
        left = 0
        for i, x in enumerate(nums):
            while maxq and nums[maxq[-1]] <= x:
                maxq.pop()
            maxq.append(i)
            while minq and nums[minq[-1]] >= x:
                minq.pop()
            minq.append(i)
            while nums[maxq[0]] - nums[minq[0]] > k:
                left += 1
                if maxq[0] < left:
                    maxq.popleft()
                if minq[0] < left:
                    minq.popleft()
            # the last segment is nums[j..i] for any j in [left, i]
            dp[i + 1] = (pre[i + 1] - pre[left]) % MOD
            pre[i + 2] = (pre[i + 1] + dp[i + 1]) % MOD
        return dp[n]
