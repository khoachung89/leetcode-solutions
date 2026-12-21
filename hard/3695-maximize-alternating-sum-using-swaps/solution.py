from typing import List


class Solution:
    def maxAlternatingSum(self, nums: List[int], swaps: List[List[int]]) -> int:
        n = len(nums)
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for a, b in swaps:
            ra, rb = find(a), find(b)
            if ra != rb:
                parent[ra] = rb

        # Inside a component the values can be arranged in any order,
        # so its even positions take its largest values.
        values = {}
        evens = {}
        for i in range(n):
            r = find(i)
            values.setdefault(r, []).append(nums[i])
            if i % 2 == 0:
                evens[r] = evens.get(r, 0) + 1

        total = 0
        for r, vals in values.items():
            vals.sort(reverse=True)
            e = evens.get(r, 0)
            total += sum(vals[:e]) - sum(vals[e:])
        return total
