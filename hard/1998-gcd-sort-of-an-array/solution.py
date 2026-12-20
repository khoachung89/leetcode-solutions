from typing import List


class Solution:
    def gcdSort(self, nums: List[int]) -> bool:
        limit = max(nums)
        # smallest prime factor sieve
        spf = list(range(limit + 1))
        i = 2
        while i * i <= limit:
            if spf[i] == i:
                for j in range(i * i, limit + 1, i):
                    if spf[j] == j:
                        spf[j] = i
            i += 1

        # union-find over values; each number joins the sets of its prime factors
        parent = list(range(limit + 1))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for x in nums:
            v = x
            while v > 1:
                p = spf[v]
                parent[find(p)] = find(x)
                while v % p == 0:
                    v //= p

        # every value must be able to reach the slot it occupies in sorted order
        for a, b in zip(nums, sorted(nums)):
            if a != b and find(a) != find(b):
                return False
        return True
