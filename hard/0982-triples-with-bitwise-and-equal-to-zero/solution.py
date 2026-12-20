from typing import List


class Solution:
    def countTriplets(self, nums: List[int]) -> int:
        BITS = 16
        FULL = (1 << BITS) - 1

        # pair[m] = number of ordered pairs (i, j) with nums[i] & nums[j] == m.
        pair = [0] * (1 << BITS)
        for a in nums:
            for b in nums:
                pair[a & b] += 1

        # sub[s] = number of k with nums[k] a submask of s (sum over subsets, one bit at a time).
        sub = [0] * (1 << BITS)
        for x in nums:
            sub[x] += 1
        for bit in range(BITS):
            step = 1 << bit
            for mask in range(1 << BITS):
                if mask & step:
                    sub[mask] += sub[mask ^ step]

        # nums[k] & m == 0  <=>  nums[k] is a submask of the complement of m.
        return sum(c * sub[FULL ^ m] for m, c in enumerate(pair) if c)
