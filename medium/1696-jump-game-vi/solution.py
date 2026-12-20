from collections import deque
from typing import List


class Solution:
    def maxResult(self, nums: List[int], k: int) -> int:
        n = len(nums)
        dp = [0] * n  # dp[i] = best score of a path from 0 that ends at i
        dp[0] = nums[0]
        dq = deque([0])  # indices with strictly decreasing dp values
        for i in range(1, n):
            if dq[0] < i - k:
                dq.popleft()  # front index is out of jump range
            dp[i] = nums[i] + dp[dq[0]]
            while dq and dp[dq[-1]] <= dp[i]:
                dq.pop()  # dominated: older and not better
            dq.append(i)
        return dp[-1]
