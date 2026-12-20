class Solution:
    def minSteps(self, s: str, t: str) -> int:
        count = [0] * 26
        for c in s:
            count[ord(c) - 97] += 1
        for c in t:
            count[ord(c) - 97] -= 1
        # A positive count is a letter t is short of; each shortfall costs one replacement.
        return sum(c for c in count if c > 0)
