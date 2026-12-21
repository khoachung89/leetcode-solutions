from typing import List


class Solution:
    def countStableSubsequences(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        # one[p]: stable subsequences ending in parity p with a run of exactly 1 such element
        # two[p]: same, but the last two elements both have parity p
        one = [0, 0]
        two = [0, 0]
        for x in nums:
            p = x & 1
            q = 1 - p
            add_one = (one[q] + two[q] + 1) % MOD  # switch parity, or start a new subsequence
            add_two = one[p]                        # extend a run of length 1 to length 2
            one[p] = (one[p] + add_one) % MOD
            two[p] = (two[p] + add_two) % MOD
        return (one[0] + one[1] + two[0] + two[1]) % MOD
