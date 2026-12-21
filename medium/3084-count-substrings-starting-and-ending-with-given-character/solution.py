class Solution:
    def countSubstrings(self, s: str, c: str) -> int:
        m = s.count(c)
        # choose a start and an end among the m positions (possibly the same one)
        return m * (m + 1) // 2
