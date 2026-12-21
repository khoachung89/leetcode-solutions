from typing import List


class Solution:
    def countSpecialIntegers(self, nums: List[int]) -> int:
        pos = {}  # value -> list of indices
        for i, x in enumerate(nums):
            pos.setdefault(x, []).append(i)
        count = 0
        for idx in pos.values():
            if len(idx) == 3 and idx[1] - idx[0] == idx[2] - idx[1]:
                count += 1
        return count
