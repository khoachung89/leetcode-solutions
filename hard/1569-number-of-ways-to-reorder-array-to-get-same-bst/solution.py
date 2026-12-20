import sys
from typing import List

MOD = 10**9 + 7


class Solution:
    def numOfWays(self, nums: List[int]) -> int:
        sys.setrecursionlimit(10000)
        n = len(nums)
        # Pascal's triangle: comb[a][b] = C(a, b) mod MOD
        comb = [[0] * (n + 1) for _ in range(n + 1)]
        for a in range(n + 1):
            comb[a][0] = 1
            for b in range(1, a + 1):
                comb[a][b] = (comb[a - 1][b - 1] + comb[a - 1][b]) % MOD

        def ways(arr: List[int]) -> int:
            # orders of arr (first element fixed as root) that build the same BST
            if len(arr) <= 2:
                return 1
            root = arr[0]
            left = [x for x in arr if x < root]
            right = [x for x in arr if x > root]
            return comb[len(arr) - 1][len(left)] * ways(left) % MOD * ways(right) % MOD

        return (ways(nums) - 1) % MOD
