from collections import Counter
from typing import List


class Solution:
    def countPairs(self, nums: List[int]) -> int:
        # one swap in each number equals two swaps in the larger one, so after sorting
        # we look up every value reachable from x with at most two swaps
        seen = Counter()
        total = 0
        for x in sorted(nums):
            d = list(str(x))
            L = len(d)
            variants = {x}
            for i in range(L):
                for j in range(i + 1, L):
                    if d[i] == d[j]:
                        continue
                    d[i], d[j] = d[j], d[i]
                    variants.add(int("".join(d)))
                    for p in range(L):
                        for q in range(p + 1, L):
                            if d[p] != d[q]:
                                d[p], d[q] = d[q], d[p]
                                variants.add(int("".join(d)))
                                d[p], d[q] = d[q], d[p]
                    d[i], d[j] = d[j], d[i]
            total += sum(seen[v] for v in variants)
            seen[x] += 1
        return total
