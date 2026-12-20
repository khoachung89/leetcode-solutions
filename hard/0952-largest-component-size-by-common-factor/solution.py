from typing import List


class Solution:
    def largestComponentSize(self, nums: List[int]) -> int:
        # Union-find over the values 0..max: each number is joined with each of
        # its prime factors, so numbers sharing a prime end up in one set.
        size = max(nums) + 1
        parent = list(range(size))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        def union(a: int, b: int) -> None:
            ra, rb = find(a), find(b)
            if ra != rb:
                parent[ra] = rb

        for x in nums:
            n, p = x, 2
            while p * p <= n:  # trial division up to sqrt
                if n % p == 0:
                    union(x, p)
                    while n % p == 0:
                        n //= p
                p += 1
            if n > 1:  # a prime factor larger than sqrt(x) is left over
                union(x, n)

        count = {}
        best = 0
        for x in nums:
            r = find(x)
            count[r] = count.get(r, 0) + 1
            best = max(best, count[r])
        return best
