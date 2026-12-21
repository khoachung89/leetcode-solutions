from bisect import bisect_left
from typing import List


class Solution:
    def countRatioSubarrays(self, nums: List[int], a: int, b: int) -> int:
        # x / y <= a / b with y > 0  <=>  b * x - a * y <= 0 (an all-even subarray gives b * x > 0,
        # so the y > 0 condition is automatic). Give an even element weight +b and an odd one -a;
        # a subarray is valid exactly when its weight sum is <= 0, i.e. P[j] <= P[i] for prefix
        # sums with i < j. Count those pairs with a Fenwick tree over the sorted prefix values.
        n = len(nums)
        prefix = [0] * (n + 1)
        for i, v in enumerate(nums):
            prefix[i + 1] = prefix[i] + (b if v % 2 == 0 else -a)
        sorted_vals = sorted(set(prefix))
        m = len(sorted_vals)
        tree = [0] * (m + 1)
        total = 0
        inserted = 0
        for p in prefix:
            r = bisect_left(sorted_vals, p)  # number of distinct values < p, also p's 0-based rank
            # earlier prefixes strictly below p
            less = 0
            k = r
            while k > 0:
                less += tree[k]
                k -= k & -k
            total += inserted - less
            k = r + 1
            while k <= m:
                tree[k] += 1
                k += k & -k
            inserted += 1
        return total
