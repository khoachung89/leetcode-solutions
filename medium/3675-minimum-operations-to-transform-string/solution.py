class Solution:
    def minOperations(self, s: str) -> int:
        # the smallest letter other than 'a' has the longest way round to 'a';
        # on that way it sweeps up every larger letter, so its distance is the answer
        best = 0
        for ch in s:
            if ch != "a":
                best = max(best, 26 - (ord(ch) - ord("a")))
        return best
