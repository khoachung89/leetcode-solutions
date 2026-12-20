from bisect import bisect_left
from typing import List


class Solution:
    def minimumMountainRemovals(self, nums: List[int]) -> int:
        n = len(nums)

        def lis_ending_at(seq: List[int]) -> List[int]:
            # length[i] = longest strictly increasing subsequence of seq ending at i.
            # tails[k] = smallest possible last value of an increasing run of length k + 1.
            tails: List[int] = []
            length = [0] * len(seq)
            for i, x in enumerate(seq):
                pos = bisect_left(tails, x)
                if pos == len(tails):
                    tails.append(x)
                else:
                    tails[pos] = x
                length[i] = pos + 1
            return length

        up = lis_ending_at(nums)
        down = lis_ending_at(nums[::-1])[::-1]  # longest decreasing run starting at i

        best = 0
        for i in range(1, n - 1):
            if up[i] > 1 and down[i] > 1:  # the peak needs a slope on both sides
                best = max(best, up[i] + down[i] - 1)
        return n - best
