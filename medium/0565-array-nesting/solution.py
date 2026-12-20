from typing import List


class Solution:
    def arrayNesting(self, nums: List[int]) -> int:
        # nums is a permutation, so i -> nums[i] splits the indices into disjoint cycles.
        visited = [False] * len(nums)
        best = 0
        for start in range(len(nums)):
            length = 0
            i = start
            while not visited[i]:
                visited[i] = True
                i = nums[i]
                length += 1
            best = max(best, length)
        return best
