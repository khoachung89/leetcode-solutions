from typing import List


class Solution:
    def uniqueXorTriplets(self, nums: List[int]) -> int:
        vals = sorted(set(nums))
        size = 1
        while size <= max(vals):
            size <<= 1  # every XOR of the values fits below this power of two
        pair = [False] * size
        for i, a in enumerate(vals):
            for b in vals[i:]:
                pair[a ^ b] = True
        triple = [False] * size
        for p in range(size):
            if pair[p]:
                for c in vals:
                    triple[p ^ c] = True
        return sum(triple)
