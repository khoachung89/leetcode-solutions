class Solution:
    def minimumScore(self, s: str, t: str) -> int:
        n, m = len(s), len(t)
        # suf[j] = largest start in s such that t[j:] is a subsequence of s[suf[j]:]
        # (greedy matching from the right); -1 when t[j:] cannot be matched; suf[m] = n.
        suf = [-1] * (m + 1)
        suf[m] = n
        j = m - 1
        for i in range(n - 1, -1, -1):
            if j >= 0 and s[i] == t[j]:
                suf[j] = i
                j -= 1
        k = j + 1  # smallest j with t[j:] matchable
        if k == 0:
            return 0  # t is already a subsequence of s
        best = k  # remove t[0..k-1]
        r, pos = k, 0
        for i in range(m):  # keep prefix t[0..i], matched greedily from the left
            while pos < n and s[pos] != t[i]:
                pos += 1
            if pos == n:
                break
            r = max(r, i + 1)
            while suf[r] <= pos:  # suffix must start after the prefix's last match
                r += 1
            best = min(best, r - i - 1)  # remove t[i+1 .. r-1]
            pos += 1
        return best
