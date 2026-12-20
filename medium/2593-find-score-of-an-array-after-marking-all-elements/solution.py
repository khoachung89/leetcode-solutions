from typing import List


class Solution:
    def findScore(self, nums: List[int]) -> int:
        n = len(nums)
        order = sorted(range(n), key=lambda i: (nums[i], i))
        marked = [False] * (n + 1)
        score = 0
        for i in order:
            if marked[i]:
                continue
            score += nums[i]
            marked[i] = True
            marked[i + 1] = True
            if i > 0:
                marked[i - 1] = True
        return score
