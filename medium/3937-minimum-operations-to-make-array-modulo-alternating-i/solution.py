from typing import List


class Solution:
    def minOperations(self, nums: List[int], k: int) -> int:
        # cost[p][r]: steps to give every index of parity p the remainder r
        cost = [[0] * k for _ in range(2)]
        for i, v in enumerate(nums):
            rem = v % k
            row = cost[i % 2]
            for r in range(k):
                d = abs(rem - r)
                row[r] += min(d, k - d)  # move up or down around the residue circle
        # the two remainders must differ: try every pair x != y
        return min(cost[0][x] + cost[1][y] for x in range(k) for y in range(k) if x != y)
