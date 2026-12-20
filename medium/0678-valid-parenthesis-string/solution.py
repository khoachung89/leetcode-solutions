class Solution:
    def checkValidString(self, s: str) -> bool:
        # [lo, hi] = range of possible counts of unmatched '(' after the prefix read so far.
        lo = hi = 0
        for ch in s:
            if ch == "(":
                lo += 1
                hi += 1
            elif ch == ")":
                lo -= 1
                hi -= 1
            else:  # '*' may be ')', empty or '('
                lo -= 1
                hi += 1
            if hi < 0:
                return False  # even with every '*' as '(' there are too many ')'
            lo = max(lo, 0)  # a count below zero is never a valid choice
        return lo == 0
