from typing import List


class Solution:
    def maxBalancedSubarray(self, nums: List[int]) -> int:
        # A subarray (i, j] is balanced when the prefix states at i and j are equal:
        # same prefix XOR and same (evens - odds) balance.
        first = {(0, 0): 0}
        xor = bal = 0
        best = 0
        for j, x in enumerate(nums, 1):
            xor ^= x
            bal += 1 if x % 2 == 0 else -1
            key = (xor, bal)
            if key in first:
                best = max(best, j - first[key])
            else:
                first[key] = j
        return best
