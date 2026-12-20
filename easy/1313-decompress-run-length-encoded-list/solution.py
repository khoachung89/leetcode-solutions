from typing import List


class Solution:
    def decompressRLElist(self, nums: List[int]) -> List[int]:
        # Pairs (freq, val): write val freq times.
        out = []
        for k in range(0, len(nums), 2):
            out.extend([nums[k + 1]] * nums[k])
        return out
