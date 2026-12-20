class Solution:
    def longestPalindrome(self, s: str) -> str:
        start, length = 0, 0

        def expand(lo: int, hi: int) -> None:
            nonlocal start, length
            # Grow outwards while both ends match.
            while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
                lo -= 1
                hi += 1
            if hi - lo - 1 > length:
                start, length = lo + 1, hi - lo - 1

        for c in range(len(s)):
            expand(c, c)      # odd length, centre on a character
            expand(c, c + 1)  # even length, centre between two characters
        return s[start:start + length]
