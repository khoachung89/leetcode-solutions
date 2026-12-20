from typing import List


class Solution:
    def semiOrderedPermutation(self, nums: List[int]) -> int:
        n = len(nums)
        i = nums.index(1)  # 1 moves left i times
        j = nums.index(n)  # n moves right n - 1 - j times
        moves = i + (n - 1 - j)
        if i > j:
            moves -= 1  # they pass each other with a single shared swap
        return moves
