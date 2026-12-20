from collections import Counter, defaultdict
from typing import List


class Solution:
    def beautifulSubsets(self, nums: List[int], k: int) -> int:
        groups = defaultdict(list)
        for v, c in Counter(nums).items():
            groups[v % k].append((v, c))
        total = 1
        for items in groups.values():
            items.sort()
            skip, take = 1, 0
            prev = None
            for v, c in items:
                ways = (1 << c) - 1
                if prev is not None and v - prev == k:
                    skip, take = skip + take, skip * ways
                else:
                    skip, take = skip + take, (skip + take) * ways
                prev = v
            total *= skip + take
        return total - 1
