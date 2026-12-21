class Solution:
    def almostPalindromic(self, s: str) -> int:
        n = len(s)

        def expand(l: int, r: int):
            while l >= 0 and r < n and s[l] == s[r]:
                l -= 1
                r += 1
            return l, r

        best = 0
        for c in range(2 * n - 1):
            l, r = expand(c // 2, (c + 1) // 2)
            if l < 0 and r >= n:
                best = max(best, n)  # whole string is a palindrome
                continue
            if l >= 0:  # remove s[l], keep matching
                l2, r2 = expand(l - 1, r)
                best = max(best, r2 - l2 - 1)
            if r < n:  # remove s[r], keep matching
                l2, r2 = expand(l, r + 1)
                best = max(best, r2 - l2 - 1)
        return best
