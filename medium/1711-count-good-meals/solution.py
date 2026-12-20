from typing import List


class Solution:
    def countPairs(self, deliciousness: List[int]) -> int:
        MOD = 10**9 + 7
        powers = [1 << p for p in range(22)]  # two items sum to at most 2^21
        seen = {}
        pairs = 0
        for x in deliciousness:
            # Pair x with every earlier item that completes it to a power of two.
            for target in powers:
                pairs += seen.get(target - x, 0)
            seen[x] = seen.get(x, 0) + 1
        return pairs % MOD
