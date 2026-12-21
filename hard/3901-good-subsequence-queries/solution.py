from math import gcd
from typing import List


class Solution:
    def countGoodSubseq(self, nums: List[int], p: int, queries: List[List[int]]) -> int:
        n = len(nums)
        nums = nums[:]
        size = 1
        while size < n:
            size *= 2
        # gcd segment tree over the multiples of p (other values count as 0, the gcd identity)
        tree = [0] * (2 * size)
        for i, x in enumerate(nums):
            tree[size + i] = x if x % p == 0 else 0
        for i in range(size - 1, 0, -1):
            tree[i] = gcd(tree[2 * i], tree[2 * i + 1])
        multiples = sum(1 for x in nums if x % p == 0)

        def good():
            if multiples == 0 or tree[1] != p:
                return False
            if multiples < n:
                return True  # take every multiple of p
            if n >= 8:
                # all n values are multiples with gcd p; leaving one out keeps gcd p
                # (otherwise n - 1 pairwise coprime factors > 1 would divide one value <= 5 * 10^4)
                return True
            for skip in range(n):
                g = 0
                for j in range(n):
                    if j != skip:
                        g = gcd(g, nums[j])
                if g == p:
                    return True
            return False

        answer = 0
        for ind, val in queries:
            if nums[ind] % p == 0:
                multiples -= 1
            nums[ind] = val
            if val % p == 0:
                multiples += 1
            i = size + ind
            tree[i] = val if val % p == 0 else 0
            i //= 2
            while i:
                tree[i] = gcd(tree[2 * i], tree[2 * i + 1])
                i //= 2
            if good():
                answer += 1
        return answer
