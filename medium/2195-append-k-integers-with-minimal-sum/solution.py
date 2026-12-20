from typing import List


class Solution:
    def minimalKSum(self, nums: List[int], k: int) -> int:
        # Start from 1..k. Each taken value inside the current window [1, top]
        # must be swapped out for the next free number, top + 1.
        total = k * (k + 1) // 2
        top = k
        for x in sorted(set(nums)):
            if x > top:
                break
            total += (top + 1) - x
            top += 1
        return total
