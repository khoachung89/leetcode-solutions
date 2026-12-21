class Solution:
    def longestPalindrome(self, s: str, t: str) -> int:
        n, m = len(s), len(t)

        def pal_bounds(w: str):
            # start[i]: longest palindrome starting at i; end[i]: longest ending at i
            L = len(w)
            start = [0] * (L + 1)
            end = [0] * L
            for c in range(2 * L - 1):
                lo, hi = c // 2, c // 2 + c % 2
                while lo >= 0 and hi < L and w[lo] == w[hi]:
                    length = hi - lo + 1
                    if length > start[lo]:
                        start[lo] = length
                    if length > end[hi]:
                        end[hi] = length
                    lo -= 1
                    hi += 1
            return start, end

        start_s, _ = pal_bounds(s)
        _, end_t = pal_bounds(t)
        best = max(max(start_s), max(end_t))

        # d[i][j]: largest k with s[i - p] == t[j + p] for p < k
        # (a piece of s ending at i mirrors a piece of t starting at j)
        nxt = [0] * (m + 1)  # row i - 1, indexed by j
        for i in range(n):
            cur = [0] * (m + 1)
            si = s[i]
            for j in range(m - 1, -1, -1):
                if si == t[j]:
                    k = nxt[j + 1] + 1
                    cur[j] = k
                    extra = start_s[i + 1]
                    if j > 0 and end_t[j - 1] > extra:
                        extra = end_t[j - 1]
                    if 2 * k + extra > best:
                        best = 2 * k + extra
            nxt = cur
        return best
