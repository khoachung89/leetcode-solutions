from collections import Counter
from typing import List


class Solution:
    def countPairs(self, nums: List[int]) -> int:
        # in sorted order the earlier number never has more digits, so it is enough
        # to swap digits of the later (larger) one; leading zeros may appear
        seen = Counter()
        total = 0
        for x in sorted(nums):
            d = list(str(x))
            variants = {x}
            for i in range(len(d)):
                for j in range(i + 1, len(d)):
                    if d[i] != d[j]:
                        d[i], d[j] = d[j], d[i]
                        variants.add(int("".join(d)))
                        d[i], d[j] = d[j], d[i]
            total += sum(seen[v] for v in variants)
            seen[x] += 1
        return total
