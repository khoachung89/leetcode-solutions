class Solution:
    def countSubstrings(self, s: str) -> int:
        n = len(s)
        total = 0
        for center in range(2 * n - 1):  # n odd centers and n - 1 even centers
            lo = center // 2
            hi = lo + center % 2
            while lo >= 0 and hi < n and s[lo] == s[hi]:
                total += 1  # s[lo..hi] is a palindrome; try one step wider
                lo -= 1
                hi += 1
        return total
