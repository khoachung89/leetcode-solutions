from typing import List


class Solution:
    def bowlSubarrays(self, nums: List[int]) -> int:
        stack = []  # indexes with decreasing values
        ans = 0
        for r, x in enumerate(nums):
            # every popped l < r has only smaller values strictly between l and r
            while stack and nums[stack[-1]] < x:
                l = stack.pop()
                if r - l >= 2:
                    ans += 1
            # the nearest larger value on the left also sees only smaller values in between
            if stack and r - stack[-1] >= 2:
                ans += 1
            stack.append(r)
        return ans
