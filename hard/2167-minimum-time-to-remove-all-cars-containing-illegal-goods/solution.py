class Solution:
    def minimumTime(self, s: str) -> int:
        n = len(s)
        best = n  # remove everything from the right end
        left = 0  # cheapest cost to clear every '1' in s[0..i]
        for i, c in enumerate(s):
            # Either remove the prefix s[0..i] from the left (i + 1),
            # or keep the previous plan and pay 2 if this car must go from the middle.
            left = min(left + (2 if c == "1" else 0), i + 1)
            # Everything after i is removed from the right end.
            best = min(best, left + n - 1 - i)
        return best
