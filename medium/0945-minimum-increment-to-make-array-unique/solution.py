from typing import List


class Solution:
    def minIncrementForUnique(self, nums: List[int]) -> int:
        moves = 0
        need = 0  # smallest value still free for the next number
        for x in sorted(nums):
            if need < x:
                need = x
            moves += need - x  # raise x up to the first free value
            need += 1
        return moves
