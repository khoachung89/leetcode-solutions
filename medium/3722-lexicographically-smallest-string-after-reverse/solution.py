class Solution:
    def lexSmallest(self, s: str) -> str:
        n = len(s)
        best = s
        for k in range(1, n + 1):
            # reverse the first k characters
            cand = s[:k][::-1] + s[k:]
            if cand < best:
                best = cand
            # reverse the last k characters
            cand = s[: n - k] + s[n - k:][::-1]
            if cand < best:
                best = cand
        return best
