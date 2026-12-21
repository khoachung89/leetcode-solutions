from collections import defaultdict
from typing import List


class Solution:
    def maxTotal(self, value: List[int], limit: List[int]) -> int:
        groups = defaultdict(list)
        for v, lim in zip(value, limit):
            groups[lim].append(v)
        total = 0
        for lim, vs in groups.items():
            vs.sort(reverse=True)
            total += sum(vs[:lim])
        return total
