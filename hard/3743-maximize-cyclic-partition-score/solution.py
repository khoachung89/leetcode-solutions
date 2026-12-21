from typing import List


class Solution:
    def maximumScore(self, nums: List[int], k: int) -> int:
        # Some optimal partition has a cut right before or right after the global
        # minimum, so try both linear rotations.
        p = nums.index(min(nums))
        a = nums[p:] + nums[:p]
        b = nums[p + 1:] + nums[:p + 1]
        return max(self._linear(a, k), self._linear(b, k))

    @staticmethod
    def _linear(arr: List[int], k: int) -> int:
        # A segment's range = best |arr[j] - arr[i]| for a pair inside it, so the
        # task is: at most k index-disjoint pairs i < j maximising sum |arr[j] - arr[i]|
        # (stock trading with k transactions, long or short).
        NEG = float("-inf")
        free = [0] + [NEG] * k   # free[t]: t pairs closed, none open
        up = [NEG] * (k + 1)     # pair t+1 open, waiting to be closed higher (-a_i)
        down = [NEG] * (k + 1)   # pair t+1 open, waiting to be closed lower (+a_i)
        for x in arr:
            nf = free[:]
            for t in range(k):
                if up[t] + x > nf[t + 1]:
                    nf[t + 1] = up[t] + x
                if down[t] - x > nf[t + 1]:
                    nf[t + 1] = down[t] - x
            for t in range(k):
                f = free[t]
                if f != NEG:
                    if f - x > up[t]:
                        up[t] = f - x
                    if f + x > down[t]:
                        down[t] = f + x
            free = nf
        return int(max(free))
