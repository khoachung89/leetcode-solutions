from typing import List


class Solution:
    def countValidSelections(self, nums: List[int]) -> int:
        total = sum(nums)
        left = 0
        ans = 0
        for x in nums:
            if x == 0:
                right = total - left
                if left == right:
                    ans += 2  # either direction works
                elif abs(left - right) == 1:
                    ans += 1  # only toward the larger side
            left += x
        return ans
