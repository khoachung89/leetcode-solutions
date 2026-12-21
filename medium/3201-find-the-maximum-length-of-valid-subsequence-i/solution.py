from typing import List


class Solution:
    def maximumLength(self, nums: List[int]) -> int:
        # A valid subsequence has every neighbour sum of the same parity:
        # all even sums -> all values share one parity; all odd sums -> parities alternate.
        even = odd = 0
        alt = 0  # longest alternating-parity subsequence, built greedily
        last = -1  # parity of the last value taken into alt
        for x in nums:
            p = x & 1
            if p == 0:
                even += 1
            else:
                odd += 1
            if p != last:
                alt += 1
                last = p
        return max(even, odd, alt)
