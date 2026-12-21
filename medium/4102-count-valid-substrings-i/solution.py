class Solution:
    def countValidSubstrings(self, s: str) -> int:
        last = -1  # start of the latest "abc" that ends at or before r
        total = 0
        for r in range(len(s)):
            if r >= 2 and s[r - 2] == "a" and s[r - 1] == "b" and s[r] == "c":
                last = r - 2
            total += r - last  # valid starts are last+1 .. r
        return total
