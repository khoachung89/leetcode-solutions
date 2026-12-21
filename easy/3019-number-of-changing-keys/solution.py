class Solution:
    def countKeyChanges(self, s: str) -> int:
        # Case does not change the key, so compare lowercase neighbours.
        return sum(1 for i in range(1, len(s)) if s[i].lower() != s[i - 1].lower())
