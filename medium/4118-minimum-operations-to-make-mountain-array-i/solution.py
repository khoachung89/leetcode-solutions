from itertools import accumulate
from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        n = len(nums)
        if n < 3:
            return -1
        INF = 1 << 29
        V = max(nums) + n  # some optimal mountain uses only values 1..V
        vals = range(V + 1)

        def strict_prefix_min(row):
            # out[v] = min(row[1..v-1]); value 0 is never allowed
            acc = list(accumulate(row, min))
            return [INF, INF] + acc[1:V]

        def next_row(a, best_below):
            return [INF] + [abs(a - v) + best_below[v] for v in range(1, V + 1)]

        # right[i][v]: cheapest strictly decreasing nums[i..] (all >= 1) with
        # the value at i below v.
        right = [None] * n
        below = [INF] + [0] * V  # past the end: any value >= 1 works
        for i in range(n - 1, 0, -1):
            row = next_row(nums[i], below)
            below = strict_prefix_min(row)
            right[i] = below
        best = INF
        below = [INF] + [0] * V  # before the start
        for p in range(n - 1):
            if p >= 1:
                a = nums[p]
                c = min(map(lambda v, l, r: l + abs(a - v) + r, vals, below, right[p + 1]))
                best = min(best, c)
            row = next_row(nums[p], below)
            below = strict_prefix_min(row)
        return best
