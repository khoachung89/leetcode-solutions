from typing import List


class Solution:
    def longestBalanced(self, nums: List[int]) -> int:
        n = len(nums)
        best = 0
        for i in range(n):
            seen = set()
            diff = 0  # distinct evens minus distinct odds in nums[i..j]
            for j in range(i, n):
                x = nums[j]
                if x not in seen:
                    seen.add(x)
                    diff += 1 if x % 2 == 0 else -1
                if diff == 0:
                    best = max(best, j - i + 1)
        return best
