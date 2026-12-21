from typing import List


class Solution:
    def sumOfGoodSubsequences(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        # cnt[v] = number of good subsequences ending with value v
        # sm[v]  = total of the elements of those subsequences
        cnt, sm = {}, {}
        for x in nums:
            c = (1 + cnt.get(x - 1, 0) + cnt.get(x + 1, 0)) % MOD
            s = (sm.get(x - 1, 0) + sm.get(x + 1, 0) + x * c) % MOD
            cnt[x] = (cnt.get(x, 0) + c) % MOD
            sm[x] = (sm.get(x, 0) + s) % MOD
        return sum(sm.values()) % MOD
