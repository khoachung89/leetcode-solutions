class Solution:
    def repeatedSubstringPattern(self, s: str) -> bool:
        n = len(s)
        # KMP prefix function: pi[i] = length of the longest proper prefix of s[:i + 1]
        # that is also a suffix of it.
        pi = [0] * n
        for i in range(1, n):
            k = pi[i - 1]
            while k > 0 and s[i] != s[k]:
                k = pi[k - 1]
            if s[i] == s[k]:
                k += 1
            pi[i] = k
        # The smallest period of s is n - pi[n - 1]; s is a repetition iff that period divides n.
        border = pi[-1]
        return border > 0 and n % (n - border) == 0
