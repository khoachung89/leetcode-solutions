from functools import reduce
from operator import xor
from typing import List


class Solution:
    def xorGame(self, nums: List[int]) -> bool:
        # Alice wins at once if the XOR is already 0; otherwise she wins exactly when the count is even.
        return reduce(xor, nums, 0) == 0 or len(nums) % 2 == 0
