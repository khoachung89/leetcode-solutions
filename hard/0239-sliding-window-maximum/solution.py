from collections import deque
from typing import List


class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        dq = deque()  # indices; their values are strictly decreasing front to back
        result = []
        for i, x in enumerate(nums):
            # Drop smaller-or-equal values from the back: they can never be a maximum again.
            while dq and nums[dq[-1]] <= x:
                dq.pop()
            dq.append(i)
            # Drop the front index once it has slid out of the window [i - k + 1, i].
            if dq[0] <= i - k:
                dq.popleft()
            if i >= k - 1:
                result.append(nums[dq[0]])
        return result
