class Solution:
    def minMaxDifference(self, num: int) -> int:
        s = str(num)
        # Largest: turn the first digit that is not 9 into 9 (every copy of it).
        hi = s
        for c in s:
            if c != "9":
                hi = s.replace(c, "9")
                break
        # Smallest: turn the leading digit into 0 (every copy of it).
        lo = s.replace(s[0], "0")
        return int(hi) - int(lo)
