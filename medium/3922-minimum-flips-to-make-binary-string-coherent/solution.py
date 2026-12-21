class Solution:
    def minFlips(self, s: str) -> int:
        n = len(s)
        ones = s.count("1")
        zeros = n - ones
        # coherent strings: all ones, at most one '1', or '1' + zeros + '1'
        best = min(zeros, max(ones - 1, 0))
        if n >= 2:
            middle_ones = ones - (s[0] == "1") - (s[-1] == "1")
            ends = (s[0] != "1") + (s[-1] != "1")
            best = min(best, ends + middle_ones)
        return best
