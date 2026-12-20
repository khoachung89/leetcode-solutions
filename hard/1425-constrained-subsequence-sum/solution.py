from collections import deque
from typing import List


class Solution:
    def constrainedSubsetSum(self, nums: List[int], k: int) -> int:
        n = len(nums)
        dp = [0] * n  # dp[i] = best sum of a valid subsequence ending at i
        dq = deque()  # indices with decreasing dp values, all within the last k
        best = nums[0]
        for i in range(n):
            if dq and dq[0] < i - k:
                dq.popleft()  # too far back to be the previous pick
            dp[i] = nums[i] + max(0, dp[dq[0]] if dq else 0)
            best = max(best, dp[i])
            while dq and dp[dq[-1]] <= dp[i]:
                dq.pop()  # never better than i for any later index
            dq.append(i)
        return best
