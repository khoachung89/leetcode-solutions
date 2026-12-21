from typing import List


class Solution:
    def countGoodSubarrays(self, nums: List[int]) -> int:
        BITS = 31
        n = len(nums)
        # A subarray is good when one of its elements, call it the owner, contains every
        # other element as a submask (then the OR equals the owner). When several equal
        # elements could own it, the leftmost one does, so each subarray counts once.
        left = [0] * n
        last_bit = [-1] * BITS  # latest index whose value has this bit
        last_same = {}  # latest index of each value
        for i, v in enumerate(nums):
            # nearest index on the left that must stay outside: a value with a bit that
            # v lacks, or another copy of v (that copy would be the owner instead)
            b = last_same.get(v, -1)
            for k in range(BITS):
                if not (v >> k) & 1 and last_bit[k] > b:
                    b = last_bit[k]
            left[i] = b
            last_same[v] = i
            for k in range(BITS):
                if (v >> k) & 1:
                    last_bit[k] = i

        total = 0
        next_bit = [n] * BITS  # earliest index to the right with this bit
        for i in range(n - 1, -1, -1):
            v = nums[i]
            # on the right only values with a bit that v lacks stop the subarray
            r = n
            for k in range(BITS):
                if not (v >> k) & 1 and next_bit[k] < r:
                    r = next_bit[k]
            total += (i - left[i]) * (r - i)
            for k in range(BITS):
                if (v >> k) & 1:
                    next_bit[k] = i
        return total
