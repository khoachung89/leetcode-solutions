from math import gcd
from typing import List


class Solution:
    def makeSubKSumEqual(self, arr: List[int], k: int) -> int:
        n = len(arr)
        g = gcd(n, k)
        total = 0
        for start in range(g):
            group = sorted(arr[start::g])
            median = group[len(group) // 2]
            total += sum(abs(x - median) for x in group)
        return total
