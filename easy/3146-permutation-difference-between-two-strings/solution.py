class Solution:
    def findPermutationDifference(self, s: str, t: str) -> int:
        pos = {ch: i for i, ch in enumerate(s)}
        return sum(abs(pos[ch] - j) for j, ch in enumerate(t))
