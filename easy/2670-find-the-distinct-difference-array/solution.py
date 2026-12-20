from typing import List


class Solution:
    def distinctDifferenceArray(self, nums: List[int]) -> List[int]:
        n = len(nums)
        suffix = [0] * (n + 1)  # suffix[i] = distinct values in nums[i:]
        seen = set()
        for i in range(n - 1, -1, -1):
            seen.add(nums[i])
            suffix[i] = len(seen)
        seen = set()
        ans = []
        for i, x in enumerate(nums):
            seen.add(x)
            ans.append(len(seen) - suffix[i + 1])
        return ans
