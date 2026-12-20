from typing import List


class Solution:
    def canTraverseAllPairs(self, nums: List[int]) -> bool:
        n = len(nums)
        if n == 1:
            return True
        if 1 in nums:
            return False  # 1 shares no factor with anything
        limit = max(nums)
        spf = list(range(limit + 1))  # smallest prime factor
        i = 2
        while i * i <= limit:
            if spf[i] == i:
                for j in range(i * i, limit + 1, i):
                    if spf[j] == j:
                        spf[j] = i
            i += 1

        # nodes 0..n-1 are indices, n + p is the prime p
        parent = list(range(n + limit + 1))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for idx, x in enumerate(nums):
            while x > 1:
                p = spf[x]
                a, b = find(idx), find(n + p)
                if a != b:
                    parent[b] = a
                while x % p == 0:
                    x //= p
        root = find(0)
        return all(find(i) == root for i in range(n))
