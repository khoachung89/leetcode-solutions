from collections import Counter
from typing import List


class Solution:
    def subsequencesWithMiddleMode(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        n = len(nums)

        def c2(x: int) -> int:
            return x * (x - 1) // 2

        def comb(x: int, r: int) -> int:
            if r == 0:
                return 1
            if r == 1:
                return x
            return c2(x)

        left = Counter()
        right = Counter(nums)
        ans = 0
        for i, v in enumerate(nums):
            right[v] -= 1
            L, R = i, n - 1 - i
            lv, rv = left[v], right[v]
            # v appears at least 3 times in total: always the unique mode
            for a in range(3):
                for b in range(3):
                    if a + b >= 2:
                        ans += comb(lv, a) * comb(L - lv, 2 - a) * comb(rv, b) * comb(R - rv, 2 - b)
            # v appears exactly twice: the other three picks must all have different values
            ml, mr = L - lv, R - rv  # non-v elements on each side
            pairs_left = c2(ml) - sum(c2(c) for u, c in left.items() if u != v)
            pairs_right = c2(mr) - sum(c2(c) for u, c in right.items() if u != v)
            if lv:
                # one v and one x on the left, two distinct non-v values on the right, none equal to x
                s = ml * pairs_right
                for u, p in left.items():
                    if u != v and p:
                        q = right[u]
                        s -= p * q * (mr - q)
                ans += lv * s
            if rv:
                s = mr * pairs_left
                for u, q in right.items():
                    if u != v and q:
                        p = left[u]
                        s -= q * p * (ml - p)
                ans += rv * s
            left[v] += 1
        return ans % MOD
