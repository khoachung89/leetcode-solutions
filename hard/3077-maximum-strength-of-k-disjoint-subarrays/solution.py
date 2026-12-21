from typing import List


class Solution:
    def maximumStrength(self, nums: List[int], k: int) -> int:
        NEG = float("-inf")
        # done[j]: best value with j subarrays chosen among the elements seen so far
        # open_[j]: best value where subarray j ends exactly at the current element
        done = [0] + [NEG] * k
        open_ = [NEG] * (k + 1)
        for x in nums:
            for j in range(k, 0, -1):  # downwards, so done[j - 1] is still the previous one
                weight = (k - j + 1) * (1 if j % 2 == 1 else -1)
                # extend subarray j by x, or start subarray j at x
                open_[j] = max(open_[j], done[j - 1]) + x * weight
                done[j] = max(done[j], open_[j])
        return done[k]
