class Solution:
    def minimumFlips(self, n: int) -> int:
        s = bin(n)[2:]
        L = len(s)
        # position i must end up equal to the original s[L-1-i]
        return sum(1 for i in range(L) if s[i] != s[L - 1 - i])
