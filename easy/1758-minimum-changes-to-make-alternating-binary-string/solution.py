class Solution:
    def minOperations(self, s: str) -> int:
        # mismatches against the pattern "0101..."
        diff = sum(1 for i, ch in enumerate(s) if int(ch) != i % 2)
        return min(diff, len(s) - diff)
