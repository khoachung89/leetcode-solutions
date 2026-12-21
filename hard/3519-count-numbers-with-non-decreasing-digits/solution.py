from typing import List

MOD = 10**9 + 7


class Solution:
    def countNumbers(self, l: str, r: str, b: int) -> int:
        def to_base(s: str) -> List[int]:
            # repeated long division of the decimal digit list by b
            num = [ord(c) - 48 for c in s]
            out = []
            while num:
                rest, rem = [], 0
                for d in num:
                    rem = rem * 10 + d
                    q = rem // b
                    if rest or q:
                        rest.append(q)
                    rem %= b
                out.append(rem)
                num = rest
            return out[::-1] or [0]

        def non_decreasing(ds: List[int]) -> bool:
            return all(ds[i] <= ds[i + 1] for i in range(len(ds) - 1))

        # binomials up to (digits + b) choose (b - 1)
        size = len(r) * 4 + b + 2
        comb = [[0] * b for _ in range(size)]
        for i in range(size):
            comb[i][0] = 1
            for j in range(1, min(i, b - 1) + 1):
                comb[i][j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD

        def count_up_to(ds: List[int]) -> int:
            # numbers in [0, X] whose base-b digits never decrease (leading zeros allowed)
            n = len(ds)
            total, prev = 0, 0
            for i, x in enumerate(ds):
                rem = n - i - 1
                for d in range(prev, x):
                    # non-decreasing tails of length rem over digits d..b-1
                    total += comb[rem + b - 1 - d][b - 1 - d]
                if x < prev:
                    return total % MOD
                prev = x
            return (total + 1) % MOD

        lo = to_base(l)
        ans = count_up_to(to_base(r)) - count_up_to(lo) + (1 if non_decreasing(lo) else 0)
        return ans % MOD
