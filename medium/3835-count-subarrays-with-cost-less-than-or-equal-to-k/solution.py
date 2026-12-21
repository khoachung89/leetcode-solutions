from collections import deque
from typing import List


class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        maxq, minq = deque(), deque()  # indices; values decreasing / increasing
        left = 0
        total = 0
        for right, x in enumerate(nums):
            while maxq and nums[maxq[-1]] <= x:
                maxq.pop()
            maxq.append(right)
            while minq and nums[minq[-1]] >= x:
                minq.pop()
            minq.append(right)
            # cost only grows when the window widens, so shrink until it fits
            while (nums[maxq[0]] - nums[minq[0]]) * (right - left + 1) > k:
                left += 1
                if maxq[0] < left:
                    maxq.popleft()
                if minq[0] < left:
                    minq.popleft()
            total += right - left + 1  # every start in [left, right] works
        return total
