from collections import deque
from typing import List


class Solution:
    def continuousSubarrays(self, nums: List[int]) -> int:
        mx, mn = deque(), deque()  # indices; values decreasing in mx, increasing in mn
        left = ans = 0
        for right, x in enumerate(nums):
            while mx and nums[mx[-1]] <= x:
                mx.pop()
            mx.append(right)
            while mn and nums[mn[-1]] >= x:
                mn.pop()
            mn.append(right)
            # shrink until max - min <= 2
            while nums[mx[0]] - nums[mn[0]] > 2:
                left += 1
                if mx[0] < left:
                    mx.popleft()
                if mn[0] < left:
                    mn.popleft()
            ans += right - left + 1  # every start in [left, right] works
        return ans
