class Solution:
    def maxProduct(self, s: str) -> int:
        n = len(s)
        full = (1 << n) - 1
        pal_len = [0] * (1 << n)  # length of the subsequence if it is a palindrome, else 0
        for mask in range(1, 1 << n):
            idx = [i for i in range(n) if mask >> i & 1]
            lo, hi = 0, len(idx) - 1
            while lo < hi and s[idx[lo]] == s[idx[hi]]:
                lo += 1
                hi -= 1
            if lo >= hi:
                pal_len[mask] = len(idx)
        # best[mask] = longest palindromic subsequence using only positions inside mask
        best = pal_len[:]
        for mask in range(1, 1 << n):
            for i in range(n):
                if mask >> i & 1:
                    sub = best[mask ^ (1 << i)]
                    if sub > best[mask]:
                        best[mask] = sub
        ans = 0
        for mask in range(1, 1 << n):
            if pal_len[mask]:
                ans = max(ans, pal_len[mask] * best[full ^ mask])
        return ans
