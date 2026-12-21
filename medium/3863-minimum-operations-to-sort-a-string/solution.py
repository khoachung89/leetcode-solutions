class Solution:
    def minOperations(self, s: str) -> int:
        n = len(s)
        if all(s[i] <= s[i + 1] for i in range(n - 1)):
            return 0
        if n == 2:
            return -1  # only single characters may be sorted
        lo, hi = min(s), max(s)
        # One operation suffices iff the first character is already the minimum
        # (sort s[1:]) or the last is already the maximum (sort s[:-1]).
        if s[0] == lo or s[-1] == hi:
            return 1
        # Two operations: bring the minimum to the front by sorting s[:-1]
        # (possible if it occurs before the end), then sort s[1:]; or symmetrically.
        if lo in s[:-1] or hi in s[1:]:
            return 2
        # The maximum is only at the front and the minimum only at the end.
        return 3
