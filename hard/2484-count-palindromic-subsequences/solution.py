class Solution:
    def countPalindromes(self, s: str) -> int:
        # A length-5 palindrome is a b ? b a: pick a middle index, then a pair
        # (a, b) on its left and the mirrored pair (b, a) on its right.
        MOD = 10**9 + 7
        digits = [ord(c) - 48 for c in s]

        # Pair counts of the suffix: suf_pair[x][y] = #(j < k) with s[j] = x, s[k] = y.
        suf_cnt = [0] * 10
        suf_pair = [[0] * 10 for _ in range(10)]
        for c in reversed(digits):
            row = suf_pair[c]
            for y in range(10):
                row[y] += suf_cnt[y]
            suf_cnt[c] += 1

        pre_cnt = [0] * 10
        pre_pair = [[0] * 10 for _ in range(10)]
        total = 0
        for c in digits:
            # drop the middle from the suffix: first the single, then pairs starting at it
            suf_cnt[c] -= 1
            row = suf_pair[c]
            for y in range(10):
                row[y] -= suf_cnt[y]
            # left pair (a, b) must match right pair (b, a)
            for a in range(10):
                pa = pre_pair[a]
                for b in range(10):
                    if pa[b]:
                        total += pa[b] * suf_pair[b][a]
            total %= MOD
            # add the middle to the prefix: pairs ending at it, then the single
            for x in range(10):
                pre_pair[x][c] += pre_cnt[x]
            pre_cnt[c] += 1
        return total % MOD
