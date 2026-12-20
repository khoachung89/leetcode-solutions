from typing import List


class Solution:
    def maximumTop(self, nums: List[int], k: int) -> int:
        n = len(nums)
        if n == 1 and k % 2 == 1:
            return -1  # the pile is empty after an odd number of moves
        best = -1
        # Remove k - 1 elements, then put back the largest of them.
        for i in range(min(k - 1, n)):
            best = max(best, nums[i])
        # Or remove exactly k elements so nums[k] becomes the top.
        if k < n:
            best = max(best, nums[k])
        return best
