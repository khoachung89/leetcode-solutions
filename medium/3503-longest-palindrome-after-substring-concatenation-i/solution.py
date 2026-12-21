class Solution:
    def longestPalindrome(self, s: str, t: str) -> int:
        n, m = len(s), len(t)

        # start_s[i] = longest palindrome in s that starts at i
        start_s = [0] * (n + 1)
        # end_t[j] = longest palindrome in t that ends at j
        end_t = [0] * m

        def expand(text, lo, hi, on_found):
            while lo >= 0 and hi < len(text) and text[lo] == text[hi]:
                on_found(lo, hi)
                lo -= 1
                hi += 1

        def mark_s(lo, hi):
            start_s[lo] = max(start_s[lo], hi - lo + 1)

        def mark_t(lo, hi):
            end_t[hi] = max(end_t[hi], hi - lo + 1)

        for c in range(n):
            expand(s, c, c, mark_s)
            expand(s, c, c + 1, mark_s)
        for c in range(m):
            expand(t, c, c, mark_t)
            expand(t, c, c + 1, mark_t)

        best = max(max(start_s), max(end_t) if m else 0)
        # match[i][j] = longest k with s[i..i+k-1] equal to t[j-k+1..j] reversed
        match = [[0] * (m + 1) for _ in range(n + 1)]
        for i in range(n - 1, -1, -1):
            for j in range(m):
                if s[i] == t[j]:
                    k = 1 + (match[i + 1][j - 1] if j > 0 else 0)
                    match[i][j] = k
                    # the mirrored halves, plus a palindrome right after them in s or right before them in t
                    middle = max(start_s[i + k], end_t[j - k] if j - k >= 0 else 0)
                    best = max(best, 2 * k + middle)
        return best
