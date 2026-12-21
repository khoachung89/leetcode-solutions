from typing import List


class Solution:
    def minIncrementOperations(self, nums: List[int], k: int) -> int:
        # a, b, c = minimum cost so far when the last raised element
        # (to at least k) is at index i-3, i-2, i-1 respectively.
        a = b = c = 0
        for x in nums:
            cur = max(0, k - x) + min(a, b, c)  # raise nums[i]
            a, b, c = b, c, cur
        # The last raised element must be one of the final three.
        return min(a, b, c)
