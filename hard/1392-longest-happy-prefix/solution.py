class Solution:
    def longestPrefix(self, s: str) -> str:
        n = len(s)
        # pi[i]: length of the longest proper prefix of s[:i+1] that is also its suffix.
        pi = [0] * n
        k = 0
        for i in range(1, n):
            while k > 0 and s[i] != s[k]:
                k = pi[k - 1]  # fall back to the next shorter border
            if s[i] == s[k]:
                k += 1
            pi[i] = k
        return s[: pi[n - 1]]
