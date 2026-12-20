from typing import List


class Solution:
    def countWays(self, ranges: List[List[int]]) -> int:
        MOD = 10**9 + 7
        ranges = sorted(ranges)
        ways = 1
        reach = -1  # largest end seen in the current connected block
        for start, end in ranges:
            if start > reach:  # a new block that overlaps nothing before it
                ways = ways * 2 % MOD
            reach = max(reach, end)
        return ways
