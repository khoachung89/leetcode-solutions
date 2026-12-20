class Solution:
    def numberOfSubstrings(self, s: str) -> int:
        # For each end index i, every start <= min(last a, last b, last c)
        # gives a substring that holds all three letters.
        last = [-1, -1, -1]
        total = 0
        for i, ch in enumerate(s):
            last[ord(ch) - ord("a")] = i
            total += min(last) + 1  # 0 while some letter has not appeared yet
        return total
