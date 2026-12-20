from typing import List


class Solution:
    def numOfSubarrays(self, arr: List[int]) -> int:
        MOD = 10**9 + 7
        even, odd = 1, 0  # prefix sums seen so far by parity (the empty prefix is even)
        parity = 0
        total = 0
        for x in arr:
            parity ^= x & 1
            if parity:  # odd prefix pairs with every earlier even prefix
                total += even
                odd += 1
            else:
                total += odd
                even += 1
        return total % MOD
