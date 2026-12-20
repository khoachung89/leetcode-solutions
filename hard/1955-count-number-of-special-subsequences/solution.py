from typing import List


class Solution:
    def countSpecialSubsequences(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        # end0 / end01 / end012: subsequences of the form 0+, 0+1+, 0+1+2+
        end0 = end01 = end012 = 0
        for x in nums:
            if x == 0:
                # skip it, append it to an end0 sequence, or start a new one
                end0 = (2 * end0 + 1) % MOD
            elif x == 1:
                end01 = (2 * end01 + end0) % MOD
            else:
                end012 = (2 * end012 + end01) % MOD
        return end012
