from typing import List


class Solution:
    def findValidSplit(self, nums: List[int]) -> int:
        def prime_factors(x: int) -> List[int]:
            ps = []
            p = 2
            while p * p <= x:
                if x % p == 0:
                    ps.append(p)
                    while x % p == 0:
                        x //= p
                p += 1
            if x > 1:
                ps.append(x)
            return ps

        factors = [prime_factors(x) for x in nums]
        last = {}  # prime -> last index whose value it divides
        for i, ps in enumerate(factors):
            for p in ps:
                last[p] = i

        reach = 0  # every prime seen so far stops appearing at or before this index
        for i in range(len(nums) - 1):
            for p in factors[i]:
                reach = max(reach, last[p])
            if reach == i:
                return i
        return -1
