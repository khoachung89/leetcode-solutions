from typing import List


class Solution:
    def minKBitFlips(self, nums: List[int], k: int) -> int:
        n = len(nums)
        ends = [0] * (n + 1)  # ends[i] = number of flips whose window stops just before i
        active = 0  # flips that currently cover index i
        flips = 0
        for i in range(n):
            active -= ends[i]
            # The bit's current value is nums[i] toggled once per active flip.
            if (nums[i] + active) % 2 == 0:  # it reads 0: the leftmost 0 must be flipped here
                if i + k > n:
                    return -1
                active += 1
                ends[i + k] += 1
                flips += 1
        return flips
